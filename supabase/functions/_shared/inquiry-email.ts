import type { InquiryPayload } from "../../../src/app/types/inquiry.ts";
import { createAdminClient } from "./supabase.ts";

interface InquiryNotificationInput extends InquiryPayload {
  receiptNumber: string;
  createdAt: string;
}

function splitEmails(value: string | undefined) {
  return (value ?? "")
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);
}

function dedupeEmails(emails: string[]) {
  const uniqueEmails = new Map<string, string>();

  for (const email of emails) {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      continue;
    }

    uniqueEmails.set(trimmedEmail.toLowerCase(), trimmedEmail);
  }

  return [...uniqueEmails.values()];
}

async function getAdminRoleEmails() {
  const adminClient = createAdminClient();
  const { data, error } = await adminClient
    .from("profiles")
    .select("email")
    .eq("role", "admin")
    .not("email", "is", null)
    .limit(500);

  if (error) {
    console.error("Failed to load admin role emails:", error.message);
    return {
      emails: [],
      lookupFailed: true,
    };
  }

  return {
    emails: dedupeEmails(
      (data ?? [])
        .map((row) => (typeof row.email === "string" ? row.email : ""))
        .filter(Boolean),
    ),
    lookupFailed: false,
  };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
    .replaceAll("\n", "<br />");
}

function formatKoreanDate(dateString: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Seoul",
  }).format(new Date(dateString));
}

export async function sendInquiryNotification(input: InquiryNotificationInput) {
  const resendApiKey = Deno.env.get("RESEND_API_KEY")?.trim();
  const fromEmail = Deno.env.get("ADMIN_FROM_EMAIL")?.trim();
  const fallbackRecipients = dedupeEmails(splitEmails(Deno.env.get("ADMIN_NOTIFICATION_EMAILS")));
  const adminRoleRecipientsResult = await getAdminRoleEmails();
  const recipients = adminRoleRecipientsResult.emails.length > 0
    ? adminRoleRecipientsResult.emails
    : fallbackRecipients;

  if (!resendApiKey || !fromEmail || recipients.length === 0) {
    return {
      sent: false,
      skipped: true,
      reason: "메일 발송 환경변수 또는 관리자 이메일 설정이 아직 준비되지 않았습니다.",
    };
  }

  if (adminRoleRecipientsResult.lookupFailed && fallbackRecipients.length > 0) {
    console.warn("Falling back to ADMIN_NOTIFICATION_EMAILS because admin role emails could not be loaded.");
  }

  const createdAt = formatKoreanDate(input.createdAt);
  const subject = `[예은라이프] 새 문의 접수 - ${input.type}`;
  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 680px; margin: 0 auto;">
      <h1 style="font-size: 24px; margin-bottom: 12px;">새 문의가 접수되었습니다.</h1>
      <p style="margin-bottom: 24px; color: #475569;">예은라이프 문의 폼에서 새로운 상담 요청이 들어왔습니다.</p>
      <table style="width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <tbody>
          <tr>
            <th style="text-align: left; padding: 12px 16px; width: 140px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;">접수 번호</th>
            <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(input.receiptNumber)}</td>
          </tr>
          <tr>
            <th style="text-align: left; padding: 12px 16px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;">접수 시각</th>
            <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(createdAt)}</td>
          </tr>
          <tr>
            <th style="text-align: left; padding: 12px 16px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;">문의 유형</th>
            <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(input.type)}</td>
          </tr>
          <tr>
            <th style="text-align: left; padding: 12px 16px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;">성함</th>
            <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(input.name)}</td>
          </tr>
          <tr>
            <th style="text-align: left; padding: 12px 16px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;">연락처</th>
            <td style="padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(input.phone)}</td>
          </tr>
          <tr>
            <th style="text-align: left; padding: 12px 16px; background: #f8fafc; vertical-align: top;">문의 내용</th>
            <td style="padding: 12px 16px;">${escapeHtml(input.message)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  const text = [
    "새 문의가 접수되었습니다.",
    `접수 번호: ${input.receiptNumber}`,
    `접수 시각: ${createdAt}`,
    `문의 유형: ${input.type}`,
    `성함: ${input.name}`,
    `연락처: ${input.phone}`,
    "문의 내용:",
    input.message,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: recipients,
      subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Failed to send inquiry email:", errorText);
    return {
      sent: false,
      skipped: false,
      reason: errorText,
    };
  }

  return {
    sent: true,
    skipped: false,
  };
}
