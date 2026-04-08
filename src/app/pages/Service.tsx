import { motion } from "motion/react";
import { CheckCircle2, TrendingDown, Clock, ShieldAlert } from "lucide-react";

export default function Service() {
  const comparisons = [
    { label: "가입비/월납입금", prepaid: "매월 3~5만원 납부", postpaid: "0원 (없음)" },
    { label: "상품 변경/해지", prepaid: "해지시 위약금 발생", postpaid: "자유로운 상품 선택" },
    { label: "물가 상승 시", prepaid: "추가 비용 발생 우려", postpaid: "현재가 기준 합리적 비용" },
    { label: "부도/폐업 시", prepaid: "납입금 손실 위험", postpaid: "피해 발생 0%" },
    { label: "결제 시점", prepaid: "선불(장례 전)", postpaid: "후불(장례 종료 후 전액)" },
  ];

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-6"
          >
            후불제 상조 서비스 소개
          </motion.h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed font-medium">
            미리 돈을 낼 필요가 전혀 없는 <br className="md:hidden" />
            <span className="text-amber-600 font-bold">100% 안심 후불제 상조</span>입니다.
          </p>
        </div>

        {/* What is Postpaid? */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12 mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b pb-4 flex items-center gap-3">
            <ShieldAlert className="text-amber-500" />
            후불제 상조란?
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            기존 선불제 상조와 달리 매월 가입비나 월 납입금을 미리 내지 않습니다. 장례가 발생했을 때 바로 전화를 주시면, 장례지도사가 출동하여 모든 장례 절차를 마친 후, <strong className="text-slate-900">발인 전에 사용하신 상품에 대한 비용만 결제</strong>하는 가장 합리적이고 안전한 상조 서비스입니다.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col items-center text-center">
              <TrendingDown className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="font-bold text-slate-900 mb-2">비용 절감 효과</h3>
              <p className="text-sm text-slate-600">불필요한 영업비나 광고비가 빠진 거품 없는 투명한 실비 정산으로 기존 상조 대비 약 30% 저렴합니다.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col items-center text-center">
              <Clock className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="font-bold text-slate-900 mb-2">언제든 즉시 이용</h3>
              <p className="text-sm text-slate-600">회원가입이 되어 있지 않아도, 전화 한 통이면 2시간 이내에 전국 어디든 즉시 출동합니다.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col items-center text-center">
              <ShieldAlert className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="font-bold text-slate-900 mb-2">안전성 보장</h3>
              <p className="text-sm text-slate-600">폐업으로 인한 납입금 손실이나 해지 위약금 걱정이 전혀 없는 가장 안전한 방식입니다.</p>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">선불제 vs 예은라이프 후불제 비교</h2>
            <p className="text-slate-400">왜 예은라이프 후불제를 선택해야 하는지 한눈에 확인하세요.</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <th className="py-4 px-6 font-semibold w-1/3">비교 항목</th>
                  <th className="py-4 px-6 font-semibold w-1/3 text-slate-400">일반 선불제 상조</th>
                  <th className="py-4 px-6 font-semibold w-1/3 text-amber-600">예은라이프 후불제</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisons.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-5 px-6 font-medium text-slate-900">{item.label}</td>
                    <td className="py-5 px-6 text-slate-500">{item.prepaid}</td>
                    <td className="py-5 px-6 font-bold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-amber-500" />
                      {item.postpaid}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Process Step */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">장례 진행 절차</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: "01", title: "장례 접수", desc: "1588-1234로 24시간 전화 접수 및 출동 요청" },
              { step: "02", title: "지도사 출동", desc: "2시간 이내 빈소 도착 및 장례 일정 상담" },
              { step: "03", title: "장례 진행", desc: "입관, 발인 등 3일간 밀착 진행 및 가족 지원" },
              { step: "04", title: "사후 결제", desc: "모든 절차 종료 후 선택한 상품에 따른 투명한 결제" },
            ].map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden"
              >
                <div className="text-5xl font-black text-slate-50 absolute -top-2 -right-2 select-none pointer-events-none">
                  {s.step}
                </div>
                <div className="text-amber-500 font-bold text-xl mb-4 relative z-10">{s.step}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 relative z-10">{s.title}</h3>
                <p className="text-slate-600 relative z-10">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
