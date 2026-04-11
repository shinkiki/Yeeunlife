import { motion } from "motion/react";
import { useState } from "react";
import { Send, PhoneCall, MessageSquareText, Clock, Building2 } from "lucide-react";
import { toast, Toaster } from "sonner";
import { supabase } from "../../lib/supabase";
import { siteContent } from "../content/siteContent";

export default function Inquiry() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    type: "장례접수",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      toast.error("필수 항목을 모두 입력해주세요.");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('inquiries')
        .insert([
          {
            name: formData.name,
            phone: formData.phone,
            type: formData.type,
            message: formData.message,
            created_at: new Date().toISOString(),
          }
        ]);

      if (error) throw error;

      toast.success("상담 신청이 완료되었습니다. 곧 연락드리겠습니다.");
      setFormData({ name: "", phone: "", type: "장례접수", message: "" });
    } catch (error: any) {
      console.error('Error submitting inquiry:', error);
      toast.error(error.message || "상담 신청 중 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <Toaster position="top-center" richColors />
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-6"
          >
            문의요청
          </motion.h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            장례 접수, 회원가입 문의, 상품 상담이 필요하신 경우<br className="md:hidden" />
            <span className="text-amber-600 font-bold">언제든 연락 주시기 바랍니다.</span>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
          {/* Contact Info */}
          <div className="lg:w-1/3 bg-slate-900 text-white p-12">
            <h2 className="text-3xl font-bold mb-8">고객센터</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <PhoneCall className="w-8 h-8 text-amber-500 mt-1" />
                <div>
                  <h3 className="text-slate-400 text-sm font-medium mb-1">대표번호</h3>
                  <div className="text-3xl font-bold text-amber-400 tracking-wider">{siteContent.representativePhone}</div>
                  <p className="text-slate-500 text-sm mt-2">상품 안내 및 회원가입 문의</p>
                </div>
              </div>
              
              <div className="w-full h-px bg-slate-800"></div>

              <div className="flex items-start gap-4">
                <PhoneCall className="w-6 h-6 text-amber-500 mt-1" />
                <div>
                  <h3 className="text-slate-400 text-sm font-medium mb-1">24시간 상담</h3>
                  <div className="text-lg font-bold text-white">{siteContent.emergencyPhone}</div>
                  <p className="text-slate-500 text-sm mt-2">임종 전 연락 주시면 즉시 안내합니다.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-amber-500 mt-1" />
                <div>
                  <h3 className="text-slate-400 text-sm font-medium mb-1">상담 시간</h3>
                  <div className="text-lg font-bold text-white">365일 연중무휴 24시간</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Building2 className="w-6 h-6 text-amber-500 mt-1" />
                <div>
                  <h3 className="text-slate-400 text-sm font-medium mb-1">서비스 정보</h3>
                  <div className="text-base text-white leading-relaxed">
                    상호 {siteContent.legalName}<br/>
                    대표자 {siteContent.representativeName}<br/>
                    사업자등록번호 {siteContent.businessRegistrationNumber}<br/>
                    서비스명 {siteContent.serviceName}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Building2 className="w-6 h-6 text-amber-500 mt-1" />
                <div>
                  <h3 className="text-slate-400 text-sm font-medium mb-1">사업장 주소</h3>
                  <div className="text-base text-white leading-relaxed">
                    {siteContent.businessAddressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageSquareText className="w-6 h-6 text-amber-500 mt-1" />
                <div>
                  <h3 className="text-slate-400 text-sm font-medium mb-1">네이버 채널</h3>
                  <div className="text-base text-white leading-relaxed">
                    {siteContent.naverChannel}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-16 bg-slate-800 p-6 rounded-xl">
              <h4 className="text-amber-400 font-bold mb-2">긴급 출동 안내</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                임종 시 당황하지 마시고 즉시 {siteContent.emergencyPhone}로 연락주세요. 병원 도착 전이라도 출동을 요청하실 수 있습니다.
              </p>
            </div>
          </div>
          
          {/* Form */}
          <div className="lg:w-2/3 p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b pb-4">온라인 상담 신청</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">성함 <span className="text-amber-600">*</span></label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="홍길동"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">연락처 <span className="text-amber-600">*</span></label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="010-1234-5678"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">문의 유형</label>
                <select 
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white"
                >
                  <option value="장례접수">장례 접수 및 긴급 상담</option>
                  <option value="회원가입신청">회원가입 신청 문의</option>
                  <option value="상품문의">고급형 / VIP형 상품 문의</option>
                  <option value="행정장지안내">행정 및 장지 안내</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">문의 내용 <span className="text-amber-600">*</span></label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="고인 상황, 희망 상품, 장지 여부, 연락 가능 시간 등을 남겨주시면 더 정확하게 안내해드립니다."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                ></textarea>
              </div>
              
              <div className="flex items-center gap-2 mb-8">
                <input type="checkbox" id="privacy" className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500" required />
                <label htmlFor="privacy" className="text-sm text-slate-600 cursor-pointer">개인정보 수집 및 이용에 동의합니다.</label>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-amber-600 hover:bg-amber-700 disabled:bg-amber-300 text-white font-bold rounded-xl text-lg flex items-center justify-center gap-2 transition-colors"
              >
                {isSubmitting ? "접수 중입니다..." : "상담 신청하기"} <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
