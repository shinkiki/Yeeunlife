import { supabase } from "./supabase";

interface InvokeSupabaseFunctionOptions {
  body?: unknown;
  accessToken?: string;
}

type ErrorContext = {
  clone?: () => ErrorContext;
  json?: () => Promise<unknown>;
  text?: () => Promise<string>;
  error?: string;
  message?: string;
};

type ErrorWithContext = Error & {
  context?: ErrorContext | string | null;
};

function getMessageFromObject(value: unknown) {
  if (!value || typeof value !== "object") {
    return null;
  }

  if ("error" in value && typeof (value as { error: unknown }).error === "string") {
    return (value as { error: string }).error;
  }

  if ("message" in value && typeof (value as { message: unknown }).message === "string") {
    return (value as { message: string }).message;
  }

  return null;
}

function getMessageFromText(value: string) {
  if (!value) {
    return null;
  }

  try {
    return getMessageFromObject(JSON.parse(value)) ?? value;
  } catch {
    return value;
  }
}

async function getMessageFromContext(context: ErrorContext | string | null | undefined) {
  if (!context) {
    return null;
  }

  if (typeof context === "string") {
    return getMessageFromText(context);
  }

  const directMessage = getMessageFromObject(context);
  if (directMessage) {
    return directMessage;
  }

  if (typeof context.clone === "function" && typeof context.json === "function") {
    const jsonBody = await context.clone().json?.().catch(() => null);
    const jsonMessage = getMessageFromObject(jsonBody);
    if (jsonMessage) {
      return jsonMessage;
    }
  }

  if (typeof context.text === "function") {
    const textBody = await context.text().catch(() => "");
    const textMessage = getMessageFromText(textBody);
    if (textMessage) {
      return textMessage;
    }
  }

  if (typeof context.json === "function") {
    const jsonBody = await context.json().catch(() => null);
    const jsonMessage = getMessageFromObject(jsonBody);
    if (jsonMessage) {
      return jsonMessage;
    }
  }

  return null;
}

async function getFunctionErrorMessage(error: unknown, fallback: string) {
  const context = (error as ErrorWithContext | undefined)?.context;

  const contextMessage = await getMessageFromContext(context);
  if (contextMessage) {
    return contextMessage;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (typeof error === "object" && error !== null && "message" in error && typeof (error as { message: unknown }).message === "string") {
    return (error as { message: string }).message;
  }

  return fallback;
}

export async function invokeSupabaseFunction<T>(
  functionName: string,
  options: InvokeSupabaseFunctionOptions = {},
): Promise<T> {
  const headers = options.accessToken
    ? { Authorization: `Bearer ${options.accessToken}` }
    : undefined;

  const { data, error } = await supabase.functions.invoke(functionName, {
    body: options.body,
    headers,
  });

  if (error) {
    throw new Error(await getFunctionErrorMessage(error, `${functionName} 호출 중 오류가 발생했습니다.`));
  }

  return data as T;
}
