import type { Session } from "@supabase/supabase-js";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { useData } from "../context/DataContext";
import { motion } from "motion/react";
import {
  ChevronDown,
  Trash2,
  PlusCircle,
  Save,
  Image as ImageIcon,
  UserCircle,
  LogIn,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  FileText,
  Phone,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { supabase } from "../../lib/supabase";
import { useIsMobile } from "../components/ui/use-mobile";
import type { InquiryRecord, InquiryStatus } from "../types/inquiry";

const inquiryStatusOptions: Array<{ value: InquiryStatus; label: string }> = [
  { value: "received", label: "접수됨" },
  { value: "contacted", label: "1차 상담 완료" },
  { value: "in_progress", label: "실제 진행중" },
  { value: "completed", label: "진행 완료" },
  { value: "closed", label: "미진행 종결" },
];

const inquiryStatusStyles: Record<InquiryStatus, string> = {
  received: "bg-slate-100 text-slate-700",
  contacted: "bg-sky-100 text-sky-700",
  in_progress: "bg-violet-100 text-violet-700",
  completed: "bg-emerald-100 text-emerald-700",
  closed: "bg-rose-100 text-rose-700",
};

const actualProgressStatuses = new Set<InquiryStatus>(["in_progress", "completed"]);

function normalizeInquiryStatus(status?: InquiryRecord["status"] | null): InquiryStatus {
  if (status && inquiryStatusOptions.some((option) => option.value === status)) {
    return status;
  }

  return "received";
}

function createInquiryDraft(inquiry?: Pick<InquiryRecord, "status" | "consultation_result">) {
  return {
    status: normalizeInquiryStatus(inquiry?.status),
    consultation_result: inquiry?.consultation_result ?? "",
  };
}

function createInquiryDrafts(inquiries: InquiryRecord[]) {
  return Object.fromEntries(inquiries.map((inquiry) => [inquiry.id, createInquiryDraft(inquiry)]));
}

function getInquiryStatusLabel(status: InquiryStatus) {
  return inquiryStatusOptions.find((option) => option.value === status)?.label ?? "접수됨";
}

function isActualProgressStatus(status: InquiryStatus) {
  return actualProgressStatuses.has(status);
}

function isUnhandledInquiryStatus(status: InquiryStatus) {
  return status !== "completed" && status !== "closed";
}

function getInquiryReceiptNumber(inquiry: Pick<InquiryRecord, "id" | "receipt_number">) {
  return inquiry.receipt_number?.trim() || inquiry.id;
}

type InquiryProgressFilter = "all" | "actual" | "pending";

function parseInquiryStatusFilter(value: string | null): InquiryStatus | "all" {
  if (value && inquiryStatusOptions.some((option) => option.value === value)) {
    return value as InquiryStatus;
  }

  return "all";
}

function parseInquiryProgressFilter(value: string | null): InquiryProgressFilter {
  if (value === "actual" || value === "pending") {
    return value;
  }

  return "all";
}

export default function Admin() {
  const { directors, addDirector, deleteDirector, burialSites, addBurialSite, deleteBurialSite } = useData();
  const isMobile = useIsMobile();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<"inquiries" | "directors" | "burial">("inquiries");
  const [session, setSession] = useState<Session | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isLoadingInquiries, setIsLoadingInquiries] = useState(false);
  const [authForm, setAuthForm] = useState({ email: "", password: "" });
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inquiryDrafts, setInquiryDrafts] = useState<Record<string, { status: InquiryStatus; consultation_result: string }>>({});
  const [savingInquiryId, setSavingInquiryId] = useState<string | null>(null);
  const [inquiryTypeFilter, setInquiryTypeFilter] = useState<string>(() => searchParams.get("type") ?? "all");
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<InquiryStatus | "all">(() => parseInquiryStatusFilter(searchParams.get("status")));
  const [inquiryProgressFilter, setInquiryProgressFilter] = useState<InquiryProgressFilter>(() => parseInquiryProgressFilter(searchParams.get("progress")));
  const [inquirySearchTerm, setInquirySearchTerm] = useState(() => searchParams.get("q") ?? "");
  const [inquiryResultSearchTerm, setInquiryResultSearchTerm] = useState(() => searchParams.get("result") ?? "");
  const [showOnlyUnhandledInquiries, setShowOnlyUnhandledInquiries] = useState(() => searchParams.get("unhandled") === "1");
  const [isInquiryFilterExpanded, setIsInquiryFilterExpanded] = useState(true);
  const [currentAdmin, setCurrentAdmin] = useState<{ id: string; email: string | null } | null>(null);
  const [inquiryError, setInquiryError] = useState("");

  const [directorForm, setDirectorForm] = useState({ name: "", role: "", imageUrl: "", bio: "" });
  const [burialForm, setBurialForm] = useState({ title: "", location: "", imageUrl: "" });

  const latestInquiry = useMemo(() => inquiries[0] ?? null, [inquiries]);
  const progressedInquiryCount = useMemo(
    () => inquiries.filter((inquiry) => isActualProgressStatus(normalizeInquiryStatus(inquiry.status))).length,
    [inquiries],
  );
  const inquiryTypeOptions = useMemo(
    () => Array.from(new Set(inquiries.map((inquiry) => inquiry.type))).sort((left, right) => left.localeCompare(right, "ko-KR")),
    [inquiries],
  );
  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inquiry) => {
      const inquiryStatus = normalizeInquiryStatus(inquiry.status);
      const searchTerm = inquirySearchTerm.trim().toLowerCase();
      const resultSearchTerm = inquiryResultSearchTerm.trim().toLowerCase();
      const searchPhoneDigits = inquirySearchTerm.replace(/\D/g, "");
      const inquiryPhoneDigits = inquiry.phone.replace(/\D/g, "");
      const inquiryReceiptNumber = getInquiryReceiptNumber(inquiry).toLowerCase();
      const inquiryReceiptDigits = inquiryReceiptNumber.replace(/\D/g, "");
      const consultationResult = (inquiry.consultation_result ?? "").toLowerCase();

      if (inquiryTypeFilter !== "all" && inquiry.type !== inquiryTypeFilter) {
        return false;
      }

      if (inquiryStatusFilter !== "all" && inquiryStatus !== inquiryStatusFilter) {
        return false;
      }

      if (inquiryProgressFilter === "actual" && !isActualProgressStatus(inquiryStatus)) {
        return false;
      }

      if (inquiryProgressFilter === "pending" && isActualProgressStatus(inquiryStatus)) {
        return false;
      }

      if (showOnlyUnhandledInquiries && !isUnhandledInquiryStatus(inquiryStatus)) {
        return false;
      }

      if (searchTerm) {
        const matchesName = inquiry.name.toLowerCase().includes(searchTerm);
        const matchesPhone = inquiry.phone.toLowerCase().includes(searchTerm) || (searchPhoneDigits ? inquiryPhoneDigits.includes(searchPhoneDigits) : false);
        const matchesReceiptNumber = inquiryReceiptNumber.includes(searchTerm)
          || (searchPhoneDigits ? inquiryReceiptDigits.includes(searchPhoneDigits) : false);

        if (!matchesName && !matchesPhone && !matchesReceiptNumber) {
          return false;
        }
      }

      if (resultSearchTerm && !consultationResult.includes(resultSearchTerm)) {
        return false;
      }

      return true;
    });
  }, [inquiries, inquiryTypeFilter, inquiryStatusFilter, inquiryProgressFilter, inquirySearchTerm, inquiryResultSearchTerm, showOnlyUnhandledInquiries]);
  const hasActiveInquiryFilters = inquiryTypeFilter !== "all"
    || inquiryStatusFilter !== "all"
    || inquiryProgressFilter !== "all"
    || inquirySearchTerm.trim() !== ""
    || inquiryResultSearchTerm.trim() !== ""
    || showOnlyUnhandledInquiries;
  const activeInquiryFilterCount = useMemo(
    () => [
      inquiryTypeFilter !== "all",
      inquiryStatusFilter !== "all",
      inquiryProgressFilter !== "all",
      inquirySearchTerm.trim() !== "",
      inquiryResultSearchTerm.trim() !== "",
      showOnlyUnhandledInquiries,
    ].filter(Boolean).length,
    [
      inquiryProgressFilter,
      inquiryResultSearchTerm,
      inquirySearchTerm,
      inquiryStatusFilter,
      inquiryTypeFilter,
      showOnlyUnhandledInquiries,
    ],
  );
  const sessionUserId = session?.user.id ?? null;

  useEffect(() => {
    const nextSearchParams = new URLSearchParams();

    if (inquiryTypeFilter !== "all") {
      nextSearchParams.set("type", inquiryTypeFilter);
    }

    if (inquiryStatusFilter !== "all") {
      nextSearchParams.set("status", inquiryStatusFilter);
    }

    if (inquiryProgressFilter !== "all") {
      nextSearchParams.set("progress", inquiryProgressFilter);
    }

    if (inquirySearchTerm.trim()) {
      nextSearchParams.set("q", inquirySearchTerm.trim());
    }

    if (inquiryResultSearchTerm.trim()) {
      nextSearchParams.set("result", inquiryResultSearchTerm.trim());
    }

    if (showOnlyUnhandledInquiries) {
      nextSearchParams.set("unhandled", "1");
    }

    if (nextSearchParams.toString() !== searchParams.toString()) {
      setSearchParams(nextSearchParams, { replace: true });
    }
  }, [
    inquiryProgressFilter,
    inquiryResultSearchTerm,
    inquirySearchTerm,
    inquiryStatusFilter,
    inquiryTypeFilter,
    searchParams,
    setSearchParams,
    showOnlyUnhandledInquiries,
  ]);

  useEffect(() => {
    setIsInquiryFilterExpanded(!isMobile);
  }, [isMobile]);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        toast.error(error.message || "관리자 세션을 확인하지 못했습니다.");
      }

      if (!isMounted) {
        return;
      }

      setSession(data.session ?? null);
      setIsCheckingSession(false);
    };

    void restoreSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!isMounted) {
        return;
      }

      setSession(nextSession ?? null);

      if (!nextSession) {
        setCurrentAdmin(null);
        setInquiries([]);
        setInquiryDrafts({});
        setInquiryTypeFilter("all");
        setInquiryStatusFilter("all");
        setInquiryProgressFilter("all");
        setInquirySearchTerm("");
        setInquiryResultSearchTerm("");
        setShowOnlyUnhandledInquiries(false);
        setInquiryError("");
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session?.access_token) {
      return;
    }

    void fetchInquiries(session);
  }, [sessionUserId]);

  const formatDateTime = (value: string) => {
    return new Intl.DateTimeFormat("ko-KR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  };

  const fetchInquiries = async (targetSession: Session | null = session) => {
    if (!targetSession?.access_token) {
      setInquiries([]);
      setInquiryDrafts({});
      setInquiryTypeFilter("all");
      setInquiryStatusFilter("all");
      setInquiryProgressFilter("all");
      setInquirySearchTerm("");
      setInquiryResultSearchTerm("");
      setShowOnlyUnhandledInquiries(false);
      return;
    }

    setIsLoadingInquiries(true);
    setInquiryError("");

    try {
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", targetSession.user.id)
        .maybeSingle();

      if (profileError) {
        throw profileError;
      }

      if (profile?.role !== "admin") {
        setInquiryError("이 계정은 관리자 권한이 없습니다. public.profiles.role 값을 admin 으로 설정해주세요.");
        setInquiries([]);
        setInquiryDrafts({});
        setInquiryTypeFilter("all");
        setInquiryStatusFilter("all");
        setInquiryProgressFilter("all");
        setInquirySearchTerm("");
        setInquiryResultSearchTerm("");
        setShowOnlyUnhandledInquiries(false);
        setCurrentAdmin(null);
        toast.error("관리자 권한이 없어 문의 목록을 볼 수 없습니다.");
        return;
      }

      const { data, error } = await supabase
        .from("inquiries")
        .select("id, receipt_number, name, phone, type, message, created_at, status, consultation_result, updated_at")
        .order("created_at", { ascending: false })
        .limit(200);

      if (error) {
        throw error;
      }

      const normalizedInquiries = (data ?? []).map((inquiry) => ({
        ...inquiry,
        status: normalizeInquiryStatus(inquiry.status),
        consultation_result: inquiry.consultation_result ?? "",
      }));

      setInquiries(normalizedInquiries);
      setInquiryDrafts(createInquiryDrafts(normalizedInquiries));
      setCurrentAdmin({
        id: targetSession.user.id,
        email: targetSession.user.email ?? null,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "문의 목록을 불러오지 못했습니다.";

      const isUnauthorized = /관리자 로그인이 필요합니다|unauthorized|invalid jwt|jwt|not authenticated/i.test(message);
      if (isUnauthorized) {
        setInquiryError("세션이 만료되었거나 관리자 인증이 유효하지 않습니다. 다시 로그인해주세요.");
        setInquiries([]);
        setInquiryDrafts({});
        setInquiryTypeFilter("all");
        setInquiryStatusFilter("all");
        setInquiryProgressFilter("all");
        setInquirySearchTerm("");
        setInquiryResultSearchTerm("");
        setShowOnlyUnhandledInquiries(false);
        setCurrentAdmin(null);
        setSession(null);

        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) {
          console.warn("Failed to clear invalid admin session:", signOutError.message);
        }

        toast.error("관리자 세션이 유효하지 않아 로그아웃되었습니다. 다시 로그인해주세요.");
        return;
      }

      const isForbidden = /permission denied|row-level security|forbidden|권한/i.test(message);
      if (isForbidden) {
        setInquiryError("이 계정은 관리자 권한이 없습니다. public.profiles.role 값을 admin 으로 설정해주세요.");
        setInquiries([]);
        setInquiryDrafts({});
        setInquiryTypeFilter("all");
        setInquiryStatusFilter("all");
        setInquiryProgressFilter("all");
        setInquirySearchTerm("");
        setInquiryResultSearchTerm("");
        setShowOnlyUnhandledInquiries(false);
        setCurrentAdmin(null);
        toast.error("관리자 권한이 없어 문의 목록을 볼 수 없습니다.");
        return;
      }

      setInquiryError(message);
      toast.error(message);
    } finally {
      setIsLoadingInquiries(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!authForm.email || !authForm.password) {
      toast.error("이메일과 비밀번호를 입력해주세요.");
      return;
    }

    setIsAuthenticating(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: authForm.email,
        password: authForm.password,
      });

      if (error) {
        throw error;
      }

      setSession(data.session ?? null);
      toast.success("관리자 계정으로 로그인되었습니다.");
    } catch (error) {
      console.error("Admin login error:", error);
      toast.error(error instanceof Error ? error.message : "로그인 중 오류가 발생했습니다.");
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleAdminLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      toast.error(error.message || "로그아웃 중 오류가 발생했습니다.");
      return;
    }

    setSession(null);
    setCurrentAdmin(null);
    setInquiries([]);
    setInquiryDrafts({});
    setInquiryTypeFilter("all");
    setInquiryStatusFilter("all");
    setInquiryProgressFilter("all");
    setInquirySearchTerm("");
    setInquiryResultSearchTerm("");
    setShowOnlyUnhandledInquiries(false);
    toast.success("로그아웃되었습니다.");
  };

  const resetInquiryFilters = () => {
    setInquiryTypeFilter("all");
    setInquiryStatusFilter("all");
    setInquiryProgressFilter("all");
    setInquirySearchTerm("");
    setInquiryResultSearchTerm("");
    setShowOnlyUnhandledInquiries(false);
  };

  const handleInquiryDraftStatusChange = (inquiryId: string, status: InquiryStatus) => {
    const inquiry = inquiries.find((item) => item.id === inquiryId);

    setInquiryDrafts((prev) => ({
      ...prev,
      [inquiryId]: {
        ...(prev[inquiryId] ?? createInquiryDraft(inquiry)),
        status,
      },
    }));
  };

  const handleInquiryDraftResultChange = (inquiryId: string, consultationResult: string) => {
    const inquiry = inquiries.find((item) => item.id === inquiryId);

    setInquiryDrafts((prev) => ({
      ...prev,
      [inquiryId]: {
        ...(prev[inquiryId] ?? createInquiryDraft(inquiry)),
        consultation_result: consultationResult,
      },
    }));
  };

  const handleInquiryProgressSave = async (inquiryId: string) => {
    const inquiry = inquiries.find((item) => item.id === inquiryId);
    const draft = inquiryDrafts[inquiryId] ?? createInquiryDraft(inquiry);
    const normalizedResult = draft.consultation_result.trim();

    if (normalizedResult.length > 4000) {
      toast.error("상담 결과 메모는 4000자 이하로 입력해주세요.");
      return;
    }

    setSavingInquiryId(inquiryId);

    try {
      const { data, error } = await supabase
        .from("inquiries")
        .update({
          status: draft.status,
          consultation_result: normalizedResult || null,
        })
        .eq("id", inquiryId)
        .select("id, receipt_number, name, phone, type, message, created_at, status, consultation_result, updated_at")
        .single();

      if (error) {
        throw error;
      }

      const updatedInquiry = {
        ...data,
        status: normalizeInquiryStatus(data.status),
        consultation_result: data.consultation_result ?? "",
      };

      setInquiries((prev) => prev.map((item) => (item.id === inquiryId ? updatedInquiry : item)));
      setInquiryDrafts((prev) => ({
        ...prev,
        [inquiryId]: createInquiryDraft(updatedInquiry),
      }));
      toast.success("상담 진행상태를 저장했습니다.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "상담 진행상태를 저장하지 못했습니다.";
      const isUnauthorized = /unauthorized|invalid jwt|jwt|not authenticated/i.test(message);
      if (isUnauthorized) {
        setInquiryError("세션이 만료되었거나 관리자 인증이 유효하지 않습니다. 다시 로그인해주세요.");
        setSession(null);
        setCurrentAdmin(null);
        setInquiries([]);
        setInquiryDrafts({});
        await supabase.auth.signOut();
        toast.error("관리자 세션이 유효하지 않아 로그아웃되었습니다. 다시 로그인해주세요.");
        return;
      }

      const isForbidden = /permission denied|row-level security|forbidden|권한/i.test(message);
      if (isForbidden) {
        toast.error("관리자 권한이 없어 진행상태를 저장할 수 없습니다.");
        return;
      }

      toast.error(message);
    } finally {
      setSavingInquiryId(null);
    }
  };

  const handleAddDirector = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directorForm.name || !directorForm.role) return;
    await addDirector(directorForm);
    setDirectorForm({ name: "", role: "", imageUrl: "", bio: "" });
  };

  const handleAddBurial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!burialForm.title || !burialForm.location) return;
    await addBurialSite(burialForm);
    setBurialForm({ title: "", location: "", imageUrl: "" });
  };

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <Toaster position="top-center" richColors />
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-slate-900 px-8 py-6 text-white flex justify-between items-center">
            <h1 className="text-2xl font-bold">예은라이프 관리자 페이지</h1>
            <div className="text-sm bg-slate-800 px-4 py-2 rounded-lg text-slate-300">
              {session ? `${currentAdmin?.email ?? session.user.email ?? "관리자"} 로그인 중` : "관리자 인증 필요"}
            </div>
          </div>

          <div className="p-8">
            {isCheckingSession && (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
              </div>
            )}

            {!isCheckingSession && !session && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <ShieldCheck className="w-8 h-8 text-amber-500" />
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">관리자 로그인</h2>
                      <p className="text-sm text-slate-500">문의 목록 확인과 관리 작업은 관리자 계정으로만 가능합니다.</p>
                    </div>
                  </div>

                  <form onSubmit={handleAdminLogin} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">이메일</label>
                      <input
                        type="email"
                        value={authForm.email}
                        onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                        className="w-full px-4 py-3 border rounded-xl"
                        placeholder="admin@example.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">비밀번호</label>
                      <input
                        type="password"
                        value={authForm.password}
                        onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                        className="w-full px-4 py-3 border rounded-xl"
                        placeholder="••••••••"
                        autoComplete="current-password"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isAuthenticating}
                      className="w-full bg-amber-600 text-white py-3 rounded-xl font-bold hover:bg-amber-700 disabled:bg-amber-300 flex justify-center items-center gap-2"
                    >
                      <LogIn className="w-4 h-4" />
                      {isAuthenticating ? "로그인 중..." : "관리자 로그인"}
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

            {!isCheckingSession && session && (
              <>
                {/* Tabs */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
                  <div className="flex border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                    <button
                      className={`px-5 py-3 font-bold text-center transition-colors ${
                        activeTab === "inquiries" ? "bg-white text-amber-600" : "text-slate-500 hover:bg-slate-100"
                      }`}
                      onClick={() => setActiveTab("inquiries")}
                    >
                      문의 목록
                    </button>
                    <button
                      className={`px-5 py-3 font-bold text-center transition-colors ${
                        activeTab === "directors" ? "bg-white text-amber-600" : "text-slate-500 hover:bg-slate-100"
                      }`}
                      onClick={() => setActiveTab("directors")}
                    >
                      장례 지도사 관리
                    </button>
                    <button
                      className={`px-5 py-3 font-bold text-center transition-colors ${
                        activeTab === "burial" ? "bg-white text-amber-600" : "text-slate-500 hover:bg-slate-100"
                      }`}
                      onClick={() => setActiveTab("burial")}
                    >
                      장지(갤러리) 관리
                    </button>
                  </div>

                  <button
                    onClick={handleAdminLogout}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100"
                  >
                    <LogOut className="w-4 h-4" /> 로그아웃
                  </button>
                </div>

                {activeTab === "inquiries" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                        <div className="flex items-center gap-3 mb-3 text-slate-500">
                          <FileText className="w-5 h-5 text-amber-500" />
                          <span className="text-sm font-medium">총 문의 수</span>
                        </div>
                        <div className="text-3xl font-bold text-slate-900">{inquiries.length}</div>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                        <div className="flex items-center gap-3 mb-3 text-slate-500">
                          <Phone className="w-5 h-5 text-emerald-500" />
                          <span className="text-sm font-medium">실제 진행 건수</span>
                        </div>
                        <div className="text-3xl font-bold text-slate-900">{progressedInquiryCount}</div>
                        <p className="text-sm text-slate-500 mt-1">상태가 진행중/완료인 문의</p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                        <div className="flex items-center gap-3 mb-3 text-slate-500">
                          <Mail className="w-5 h-5 text-amber-500" />
                          <span className="text-sm font-medium">최신 문의</span>
                        </div>
                        <div className="text-lg font-bold text-slate-900">{latestInquiry?.name ?? "없음"}</div>
                        <p className="text-sm text-slate-500 mt-1">
                          {latestInquiry ? `${latestInquiry.type} · ${getInquiryReceiptNumber(latestInquiry)}` : "아직 접수된 문의가 없습니다."}
                        </p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
                        <div>
                          <div className="text-sm font-medium text-slate-500 mb-2">마지막 새로고침</div>
                          <div className="text-lg font-bold text-slate-900">{latestInquiry ? formatDateTime(latestInquiry.created_at) : "-"}</div>
                        </div>
                        <button
                          onClick={() => void fetchInquiries()}
                          disabled={isLoadingInquiries}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800 disabled:bg-slate-400"
                        >
                          <RefreshCw className={`w-4 h-4 ${isLoadingInquiries ? "animate-spin" : ""}`} />
                          새로고침
                        </button>
                      </div>
                    </div>

                    {inquiryError && (
                      <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
                        {inquiryError}
                      </div>
                    )}

                    {!inquiryError && (
                      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                        <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-4 sm:px-5 md:flex-row md:items-center md:justify-between">
                          <div>
                            <h3 className="text-sm font-bold text-slate-900">문의 필터</h3>
                            <p className="mt-1 text-sm text-slate-500">
                              현재 <span className="font-bold text-slate-900">{filteredInquiries.length}</span>건 표시 중
                              {hasActiveInquiryFilters && <span> / 전체 {inquiries.length}건</span>}
                            </p>
                            {hasActiveInquiryFilters && (
                              <p className="mt-1 text-xs text-slate-400">
                                활성 필터 {activeInquiryFilterCount}개
                              </p>
                            )}
                          </div>

                          <div className="flex w-full flex-col gap-2 sm:flex-row md:w-auto md:justify-end">
                            <button
                              type="button"
                              onClick={() => setIsInquiryFilterExpanded((prev) => !prev)}
                              aria-expanded={isInquiryFilterExpanded}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 md:w-auto"
                            >
                              필터 {isInquiryFilterExpanded ? "접기" : "펼치기"}
                              <ChevronDown className={`h-4 w-4 transition-transform ${isInquiryFilterExpanded ? "rotate-180" : "rotate-0"}`} />
                            </button>

                            <button
                              type="button"
                              onClick={resetInquiryFilters}
                              disabled={!hasActiveInquiryFilters}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
                            >
                              필터 초기화
                            </button>
                          </div>
                        </div>

                        {isInquiryFilterExpanded && (
                          <div className="space-y-5 px-4 py-5 sm:px-5">
                            <div className="space-y-3">
                              <p className="text-sm font-semibold text-slate-700">빠른 필터</p>
                              <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
                                <button
                                  type="button"
                                  onClick={() => setShowOnlyUnhandledInquiries((prev) => !prev)}
                                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors sm:w-auto ${showOnlyUnhandledInquiries ? "bg-amber-600 text-white hover:bg-amber-700" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}
                                >
                                  미처리 문의만
                                </button>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-4">
                              <div className="2xl:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-slate-700">이름/연락처/접수번호 검색</label>
                                <input
                                  type="text"
                                  value={inquirySearchTerm}
                                  onChange={(event) => setInquirySearchTerm(event.target.value)}
                                  placeholder="이름, 연락처 또는 접수번호"
                                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                />
                              </div>

                              <div className="2xl:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-slate-700">상담결과 검색</label>
                                <input
                                  type="text"
                                  value={inquiryResultSearchTerm}
                                  onChange={(event) => setInquiryResultSearchTerm(event.target.value)}
                                  placeholder="상담 메모 내용 검색"
                                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                />
                              </div>

                              <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">문의 유형</label>
                                <select
                                  value={inquiryTypeFilter}
                                  onChange={(event) => setInquiryTypeFilter(event.target.value)}
                                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                >
                                  <option value="all">전체 유형</option>
                                  {inquiryTypeOptions.map((type) => (
                                    <option key={type} value={type}>
                                      {type}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">진행상태</label>
                                <select
                                  value={inquiryStatusFilter}
                                  onChange={(event) => setInquiryStatusFilter(event.target.value as InquiryStatus | "all")}
                                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                >
                                  <option value="all">전체 상태</option>
                                  {inquiryStatusOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                      {option.label}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">진행 구분</label>
                                <select
                                  value={inquiryProgressFilter}
                                  onChange={(event) => setInquiryProgressFilter(event.target.value as InquiryProgressFilter)}
                                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                >
                                  <option value="all">전체</option>
                                  <option value="actual">실제 진행 건만</option>
                                  <option value="pending">상담 단계 / 미진행만</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {isLoadingInquiries && (
                      <div className="flex justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
                      </div>
                    )}

                    {!isLoadingInquiries && filteredInquiries.length === 0 && !inquiryError && (
                      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-16 text-center text-slate-500">
                        {hasActiveInquiryFilters ? "선택한 필터에 해당하는 문의가 없습니다." : "아직 접수된 문의가 없습니다."}
                      </div>
                    )}

                    {!isLoadingInquiries && filteredInquiries.length > 0 && (
                      <div className="space-y-4">
                        {filteredInquiries.map((inquiry) => {
                          const draft = inquiryDrafts[inquiry.id] ?? createInquiryDraft(inquiry);
                          const inquiryStatus = normalizeInquiryStatus(draft.status);
                          const isActualProgress = isActualProgressStatus(inquiryStatus);

                          return (
                          <div key={inquiry.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-3">
                                  <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                                    {inquiry.type}
                                  </span>
                                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${inquiryStatusStyles[inquiryStatus]}`}>
                                    {getInquiryStatusLabel(inquiryStatus)}
                                  </span>
                                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${isActualProgress ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                                    {isActualProgress ? "실제 진행 건" : "상담 단계 / 미진행"}
                                  </span>
                                  <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                    접수번호 {getInquiryReceiptNumber(inquiry)}
                                  </span>
                                  <span className="text-sm text-slate-400">{formatDateTime(inquiry.created_at)}</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{inquiry.name}</h3>
                              </div>
                              <a
                                href={`tel:${inquiry.phone.replace(/[^\d+]/g, "")}`}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                              >
                                <Phone className="w-4 h-4 text-amber-500" />
                                {inquiry.phone}
                              </a>
                            </div>

                            <div className="mt-5 rounded-2xl bg-slate-50 p-5 text-sm leading-7 text-slate-700 whitespace-pre-wrap">
                              {inquiry.message}
                            </div>

                            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                              <div className="grid grid-cols-1 gap-4 md:grid-cols-[220px_minmax(0,1fr)] md:items-start">
                                <div>
                                  <label className="block text-sm font-semibold text-slate-700 mb-2">진행상태</label>
                                  <select
                                    value={draft.status}
                                    onChange={(event) => handleInquiryDraftStatusChange(inquiry.id, event.target.value as InquiryStatus)}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                                  >
                                    {inquiryStatusOptions.map((option) => (
                                      <option key={option.value} value={option.value}>
                                        {option.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-sm font-semibold text-slate-700 mb-2">상담 결과 메모</label>
                                  <textarea
                                    value={draft.consultation_result}
                                    onChange={(event) => handleInquiryDraftResultChange(inquiry.id, event.target.value)}
                                    rows={4}
                                    placeholder="상담 진행 내용, 실제 진행 여부, 미진행 사유 등을 기록해주세요."
                                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                                  />
                                  <div className="mt-2 flex flex-col gap-1 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
                                    <span>{draft.consultation_result.length}/4000</span>
                                    <span>
                                      마지막 수정 {formatDateTime(inquiry.updated_at ?? inquiry.created_at)}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => void handleInquiryProgressSave(inquiry.id)}
                                  disabled={savingInquiryId === inquiry.id}
                                  className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white hover:bg-amber-700 disabled:bg-amber-300"
                                >
                                  <Save className="w-4 h-4" />
                                  {savingInquiryId === inquiry.id ? "저장 중..." : "진행상태 저장"}
                                </button>
                              </div>
                            </div>
                          </div>
                        )})}
                      </div>
                    )}
                  </motion.div>
                )}
              </>
            )}

            {!isCheckingSession && session && activeTab === "directors" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex flex-col md:flex-row gap-12">
                  {/* Form */}
                  <div className="w-full md:w-1/3">
                    <h2 className="text-lg font-bold mb-6 flex items-center gap-2 border-b pb-2">
                      <PlusCircle className="text-amber-500" /> 새 지도사 등록
                    </h2>
                    <form onSubmit={handleAddDirector} className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                      <div>
                        <label className="block text-sm font-medium mb-1">이름</label>
                        <input type="text" value={directorForm.name} onChange={e => setDirectorForm({...directorForm, name: e.target.value})} className="w-full px-3 py-2 border rounded" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">직책/역할</label>
                        <input type="text" value={directorForm.role} onChange={e => setDirectorForm({...directorForm, role: e.target.value})} className="w-full px-3 py-2 border rounded" required placeholder="예: 수석 지도사" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">사진 URL</label>
                        <input type="url" value={directorForm.imageUrl} onChange={e => setDirectorForm({...directorForm, imageUrl: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="https://..." />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">소개 문구</label>
                        <textarea value={directorForm.bio} onChange={e => setDirectorForm({...directorForm, bio: e.target.value})} className="w-full px-3 py-2 border rounded h-24 resize-none" />
                      </div>
                      <button type="submit" className="w-full bg-amber-600 text-white py-2 rounded font-bold hover:bg-amber-700 flex justify-center items-center gap-2">
                        <Save className="w-4 h-4" /> 등록하기
                      </button>
                    </form>
                  </div>

                  {/* List */}
                  <div className="w-full md:w-2/3">
                    <h2 className="text-lg font-bold mb-6 border-b pb-2">등록된 지도사 목록 ({directors.length}명)</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {directors.map(d => (
                        <div key={d.id} className="bg-white border rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
                          {d.imageUrl ? (
                            <img src={d.imageUrl} className="w-16 h-16 rounded-full object-cover bg-slate-100" alt={d.name} />
                          ) : (
                            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                              <UserCircle className="w-8 h-8" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-slate-900 truncate">{d.name} <span className="text-xs text-amber-600 font-normal">{d.role}</span></h3>
                            <p className="text-xs text-slate-500 truncate mt-1">{d.bio}</p>
                          </div>
                          <button onClick={() => deleteDirector(d.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {!isCheckingSession && session && activeTab === "burial" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex flex-col md:flex-row gap-12">
                  {/* Form */}
                  <div className="w-full md:w-1/3">
                    <h2 className="text-lg font-bold mb-6 flex items-center gap-2 border-b pb-2">
                      <PlusCircle className="text-amber-500" /> 새 장지 등록
                    </h2>
                    <form onSubmit={handleAddBurial} className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                      <div>
                        <label className="block text-sm font-medium mb-1">장지명</label>
                        <input type="text" value={burialForm.title} onChange={e => setBurialForm({...burialForm, title: e.target.value})} className="w-full px-3 py-2 border rounded" required placeholder="예: 수목장 안내 또는 장지명" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">위치/지역</label>
                        <input type="text" value={burialForm.location} onChange={e => setBurialForm({...burialForm, location: e.target.value})} className="w-full px-3 py-2 border rounded" required placeholder="예: 경기도 용인시" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">이미지 URL</label>
                        <input type="url" value={burialForm.imageUrl} onChange={e => setBurialForm({...burialForm, imageUrl: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="https://..." required />
                      </div>
                      <button type="submit" className="w-full bg-amber-600 text-white py-2 rounded font-bold hover:bg-amber-700 flex justify-center items-center gap-2">
                        <Save className="w-4 h-4" /> 이미지 추가
                      </button>
                    </form>
                  </div>

                  {/* List */}
                  <div className="w-full md:w-2/3">
                    <h2 className="text-lg font-bold mb-6 border-b pb-2">등록된 장지 이미지 ({burialSites.length}개)</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {burialSites.map(s => (
                        <div key={s.id} className="bg-white border rounded-xl overflow-hidden hover:shadow-md transition-shadow group relative">
                          <div className="h-32 bg-slate-100 relative">
                            {s.imageUrl ? (
                              <img src={s.imageUrl} className="w-full h-full object-cover" alt={s.title} />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <ImageIcon />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button onClick={() => deleteBurialSite(s.id)} className="p-3 bg-red-600 text-white rounded-full hover:bg-red-700 shadow-lg">
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                          <div className="p-3">
                            <h3 className="font-bold text-sm truncate">{s.title}</h3>
                            <p className="text-xs text-slate-500">{s.location}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
