import { motion } from "motion/react";
import { useState } from "react";
import { Send, PhoneCall, MapPin, Clock } from "lucide-react";
import { toast, Toaster } from "sonner";

export default function Inquiry() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    type: "장례상담",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      toast.error("필수 항목을 모두 입력해주세요.");
      return;
    }
    
    // API mock
    setTimeout(() => {
      toast.success("상담 신청이 완료되었습니다. 곧 연락드리겠습니다.");
      setFormData({ name: "", phone: "", type: "장례상담", message: "" });
    }, 1000);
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
            장례가 발생했거나 상담이 필요하신 경우<br className="md:hidden" />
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
                  <h3 className="text-slate-400 text-sm font-medium mb-1">24시간 장례상담 / 긴급출동</h3>
                  <div className="text-3xl font-bold text-amber-400 tracking-wider">1588-1234</div>
                  <p className="text-slate-500 text-sm mt-2">전국 어디서나 2시간 이내 출동</p>
                </div>
              </div>
              
              <div className="w-full h-px bg-slate-800"></div>
              
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-amber-500 mt-1" />
                <div>
                  <h3 className="text-slate-400 text-sm font-medium mb-1">상담 시간</h3>
                  <div className="text-lg font-bold text-white">365일 연중무휴 24시간</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-amber-500 mt-1" />
                <div>
                  <h3 className="text-slate-400 text-sm font-medium mb-1">본사 주소</h3>
                  <div className="text-base text-white leading-relaxed">
                    서울특별시 강남구<br/>
                    테헤란로 123, 예은타워 4층
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-16 bg-slate-800 p-6 rounded-xl">
              <h4 className="text-amber-400 font-bold mb-2">긴급 출동 안내</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                임종 시 당황하지 마시고 즉시 1588-1234로 연락주세요. 병원 도착 전이라도 출동을 요청하실 수 있습니다.
              </p>
            </div>
          </div>
          
          {/* Form */}
          <div className="lg:w-2/3 p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b pb-4">온라인 상담 예약</h2>
            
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
                  <option value="장례상담">장례 상담 및 절차 안내</option>
                  <option value="사전가입">사전 회원 가입 문의</option>
                  <option value="장지문의">수목장/추모공원 장지 문의</option>
                  <option value="기타문의">기타 서비스 문의</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">문의 내용 <span className="text-amber-600">*</span></label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="상담을 원하시는 내용을 자세히 남겨주시면, 더 정확한 안내가 가능합니다."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                ></textarea>
              </div>
              
              <div className="flex items-center gap-2 mb-8">
                <input type="checkbox" id="privacy" className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500" required />
                <label htmlFor="privacy" className="text-sm text-slate-600 cursor-pointer">개인정보 수집 및 이용에 동의합니다.</label>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-lg flex items-center justify-center gap-2 transition-colors"
              >
                상담 신청하기 <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
