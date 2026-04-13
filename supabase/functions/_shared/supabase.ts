import { createClient, type User } from "jsr:@supabase/supabase-js@2.49.8";

function getRequiredEnv(name: string) {
  const value = Deno.env.get(name)?.trim();
  if (!value) {
    throw new Error(`${name} 환경변수가 설정되지 않았습니다.`);
  }
  return value;
}

function splitEnvList(name: string) {
  return (Deno.env.get(name) ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

const supabaseUrl = getRequiredEnv("SUPABASE_URL");
const supabaseAnonKey = getRequiredEnv("SUPABASE_ANON_KEY");
const supabaseServiceRoleKey = getRequiredEnv("SUPABASE_SERVICE_ROLE_KEY");

export function createAdminClient() {
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function extractAccessToken(authHeader: string | null) {
  if (!authHeader) {
    return null;
  }

  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match?.[1] ?? null;
}

export async function getAuthenticatedUser(authHeader: string | null) {
  const accessToken = extractAccessToken(authHeader);
  if (!accessToken) {
    return null;
  }

  const authClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data, error } = await authClient.auth.getUser(accessToken);
  if (error) {
    console.error("Failed to validate admin session:", error.message);
    return null;
  }

  return data.user;
}

async function getProfileRole(userId: string) {
  const adminClient = createAdminClient();
  const { data, error } = await adminClient
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    console.error("Failed to fetch profile role:", error.message);
    return { role: null, lookupFailed: true };
  }

  return {
    role: typeof data?.role === "string" ? data.role : null,
    lookupFailed: false,
  };
}

export async function isAllowedAdmin(user: User) {
  const profile = await getProfileRole(user.id);

  if (profile.role === "admin") {
    return { allowed: true as const };
  }

  const allowedIds = splitEnvList("ADMIN_USER_IDS");
  const allowedEmails = splitEnvList("ADMIN_USER_EMAILS").map((email) => email.toLowerCase());

  const isAllowedById = allowedIds.includes(user.id);
  const isAllowedByEmail = Boolean(user.email && allowedEmails.includes(user.email.toLowerCase()));

  if (isAllowedById || isAllowedByEmail) {
    return { allowed: true as const };
  }

  if (profile.lookupFailed && allowedIds.length === 0 && allowedEmails.length === 0) {
    return {
      allowed: false,
      status: 500,
      reason: "관리자 권한 확인 중 오류가 발생했습니다. profiles 마이그레이션 적용 여부를 확인해주세요.",
    };
  }

  if (profile.role && profile.role !== "admin") {
    return {
      allowed: false,
      status: 403,
      reason: "이 계정은 관리자 권한이 없습니다.",
    };
  }

  return {
    allowed: false,
    status: 403,
    reason: "이 계정은 관리자 권한이 없습니다. profiles.role 값을 admin 으로 설정해주세요.",
  };
}
