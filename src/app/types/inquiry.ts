export interface InquiryPayload {
  name: string;
  phone: string;
  type: string;
  message: string;
}

export interface InquiryRecord extends InquiryPayload {
  id: string;
  created_at: string;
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
