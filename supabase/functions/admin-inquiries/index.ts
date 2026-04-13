import { json, corsHeaders } from "../_shared/cors.ts";
import { createAdminClient, getAuthenticatedUser, isAllowedAdmin } from "../_shared/supabase.ts";

const MAX_LIMIT = 200;
const DEFAULT_LIMIT = 100;

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(request) });
  }

  if (request.method !== "POST") {
    return json({ error: "허용되지 않은 요청 방식입니다." }, 405, request);
  }

  try {
    const user = await getAuthenticatedUser(request.headers.get("Authorization"));

    if (!user) {
      return json({ error: "관리자 로그인이 필요합니다." }, 401, request);
    }

    const adminCheck = isAllowedAdmin(user);
    if (!adminCheck.allowed) {
      const status = adminCheck.reason?.includes("설정") ? 500 : 403;
      return json({ error: adminCheck.reason }, status, request);
    }

    const body = await request.json().catch(() => ({}));
    const requestedLimit = typeof body.limit === "number" ? body.limit : DEFAULT_LIMIT;
    const limit = Math.min(Math.max(requestedLimit, 1), MAX_LIMIT);

    const adminClient = createAdminClient();
    const { data, error } = await adminClient
      .from("inquiries")
      .select("id, name, phone, type, message, created_at")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Failed to fetch inquiries:", error.message);
      return json({ error: error.message }, 500, request);
    }

    return json({
      inquiries: data ?? [],
      currentAdmin: {
        id: user.id,
        email: user.email ?? null,
      },
    }, 200, request);
  } catch (error) {
    console.error("Unexpected admin-inquiries error:", error);
    return json({ error: "문의 목록을 불러오는 중 오류가 발생했습니다." }, 500, request);
  }
});
