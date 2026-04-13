import { json, corsHeaders } from "../_shared/cors.ts";
import { sendInquiryNotification } from "../_shared/inquiry-email.ts";
import { createAdminClient } from "../_shared/supabase.ts";

const allowedInquiryTypes = new Set([
  "장례접수",
  "회원가입신청",
  "상품문의",
  "행정장지안내",
]);

function normalizeText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizePhoneDigits(value: string) {
  return value.replace(/\D/g, "");
}

function validateInquiryPayload(inquiry: {
  name: string;
  phone: string;
  type: string;
  message: string;
}) {
  if (!inquiry.name || !inquiry.phone || !inquiry.message) {
    return "필수 항목을 모두 입력해주세요.";
  }

  if (inquiry.name.length < 2 || inquiry.name.length > 50) {
    return "성함은 2자 이상 50자 이하로 입력해주세요.";
  }

  if (!allowedInquiryTypes.has(inquiry.type)) {
    return "문의 유형이 올바르지 않습니다.";
  }

  if (normalizePhoneDigits(inquiry.phone).length < 9 || normalizePhoneDigits(inquiry.phone).length > 12) {
    return "연락처 형식이 올바르지 않습니다.";
  }

  if (inquiry.message.length < 10 || inquiry.message.length > 2000) {
    return "문의 내용은 10자 이상 2000자 이하로 입력해주세요.";
  }

  return null;
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(request) });
  }

  if (request.method !== "POST") {
    return json({ error: "허용되지 않은 요청 방식입니다." }, 405, request);
  }

  try {
    const payload = await request.json();
    const honeypot = normalizeText(payload.website);
    if (honeypot) {
      return json({ error: "허용되지 않은 요청입니다." }, 400, request);
    }

    const inquiry = {
      name: normalizeText(payload.name),
      phone: normalizeText(payload.phone),
      type: normalizeText(payload.type) || "장례접수",
      message: normalizeText(payload.message),
    };

    const validationError = validateInquiryPayload(inquiry);
    if (validationError) {
      return json({ error: validationError }, 400, request);
    }

    const adminClient = createAdminClient();
    const { data, error } = await adminClient
      .from("inquiries")
      .insert([inquiry])
      .select("id, receipt_number, name, phone, type, message, created_at")
      .single();

    if (error) {
      console.error("Failed to insert inquiry:", error.message);
      return json({ error: error.message }, 500, request);
    }

    const notificationResult = await sendInquiryNotification({
      receiptNumber: data.receipt_number ?? data.id,
      name: data.name,
      phone: data.phone,
      type: data.type,
      message: data.message,
      createdAt: data.created_at,
    });

    return json({
      inquiry: data,
      notificationSent: notificationResult.sent,
      notificationSkipped: notificationResult.skipped,
      warning: notificationResult.sent
        ? undefined
        : "문의는 정상 저장되었지만 관리자 메일은 발송되지 않았습니다. 메일 설정을 확인해주세요.",
    }, 200, request);
  } catch (error) {
    console.error("Unexpected inquiry-submit error:", error);
    return json({ error: "문의 접수 처리 중 오류가 발생했습니다." }, 500, request);
  }
});
