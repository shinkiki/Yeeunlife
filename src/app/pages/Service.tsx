import { motion } from "motion/react";
import { CheckCircle2, TrendingDown, Clock, ShieldAlert, Sparkles } from "lucide-react";
import { products, serviceBenefits, serviceTimeline, siteContent } from "../content/siteContent";

export default function Service() {
  const comparisons = [
    { label: "월 납입금", prepaid: "가입 후 매월 분할 납입", postpaid: "월 납입금 없음" },
    { label: "결제 시점", prepaid: "장례 전 선납 중심", postpaid: "장례 행사 후 전액 정산" },
    { label: "위약금/환급 이슈", prepaid: "해지·환급 관련 분쟁 가능", postpaid: "환급 거부·위약금 부담 없음" },
    { label: "부도/폐업 리스크", prepaid: "선납금 피해 가능", postpaid: "선납금 피해 우려 없음" },
    { label: "상품 선택", prepaid: "약정 중심 운영", postpaid: "상황에 맞는 맞춤 선택 가능" },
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
            미리 돈을 낼 필요가 없는 <br className="md:hidden" />
            <span className="text-amber-600 font-bold">{siteContent.brandName} 후불제 상조</span>입니다.
          </p>
        </div>

        {/* What is Postpaid? */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12 mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b pb-4 flex items-center gap-3">
            <ShieldAlert className="text-amber-500" />
            후불제 상조란?
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            현 상조회사 체계는 상조상품 가입 후 매월 선택상품에 대한 금액을 일정기간 나누어 납입하는 동안 선불제 상조라 칭하며 이와 반대로 월 납입금이 없이 장례 행사 후에 전액을 납입 하는 방식을 후불제 상조라 합니다.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {serviceBenefits.map((benefit, index) => {
              const icons = [TrendingDown, Clock, Sparkles];
              const Icon = icons[index];

              return (
                <div key={benefit.title} className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col items-center text-center">
                  <Icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-slate-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-100 bg-slate-900 text-white">
            <h2 className="text-2xl font-bold mb-2">선불제 vs 예은라이프 후불제 비교</h2>
            <p className="text-slate-400">브로슈어 안내 기준으로 핵심 차이를 한눈에 정리했습니다.</p>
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

        <div className="mt-20 bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">상품 구성 요약</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {products.map((product) => (
              <div key={product.id} className="rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold text-slate-900">{product.name}</h3>
                  <div className="text-right">
                    <p className="text-2xl font-black text-amber-600">{product.price}</p>
                    <p className="text-xs text-slate-500">{siteContent.priceNote}</p>
                  </div>
                </div>
                <p className="text-slate-600 mb-4">{product.description}</p>
                <ul className="space-y-3">
                  {product.sections.slice(0, 6).map((section) => (
                    <li key={section.title} className="text-sm text-slate-700">
                      <span className="font-bold text-slate-900">{section.title}</span>
                      <span> {section.items.join(" / ")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Process Step */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">장례 진행 절차 안내 (3일 동안 장례 절차 안내)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceTimeline.map((s, i) => (
              <motion.div 
                key={s.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden"
              >
                <div className="text-amber-500 font-bold text-xl mb-4 relative z-10">{s.day}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 relative z-10">{s.title}</h3>
                <ul className="space-y-2 text-slate-600 relative z-10">
                  {s.steps.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 mt-1 shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
