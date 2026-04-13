export interface InquiryPayload {
  name: string;
  phone: string;
  type: string;
  message: string;
}

export type InquiryStatus = "received" | "contacted" | "in_progress" | "completed" | "closed";

export interface InquiryRecord extends InquiryPayload {
  id: string;
  receipt_number?: string | null;
  created_at: string;
  status?: InquiryStatus;
  consultation_result?: string | null;
  updated_at?: string;
}

export interface InquirySubmitResponse {
  inquiry: InquiryRecord;
  notificationSent: boolean;
  notificationSkipped?: boolean;
  warning?: string;
}

export interface AdminInquiriesResponse {
  inquiries: InquiryRecord[];
  currentAdmin?: {
    id: string;
    email: string | null;
  };
}
