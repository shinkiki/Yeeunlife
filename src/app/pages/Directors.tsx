import { motion } from "motion/react";
import { CheckCircle2, PhoneCall, Users, ClipboardList } from "lucide-react";
import { products, siteContent } from "../content/siteContent";

export default function Directors() {
  const supportPoints = [
    "전문 장례지도사 2명 지원",
    "장례절차 진행 및 접견 요령 안내",
    "출상, 발인, 장지 동행 등 전 과정 밀착 진행",
    "가입과 동시에 장례진행 팀장 바로 배정",
  ];

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-6"
          >
            장례지도사 안내
          </motion.h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            브로슈어 기준 모든 상품에는 <span className="text-amber-600 font-bold">전문 장례지도사 2명</span>이 배정되며,<br/>
            초동 대응부터 장지 동행까지 전 과정을 밀착 안내합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-amber-500" />
              <h2 className="text-2xl font-bold text-slate-900">전문 장례지도사 지원 범위</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {supportPoints.map((point) => (
                <div key={point} className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <p className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-slate-900 text-white p-6">
              <div className="flex items-center gap-3 mb-4">
                <ClipboardList className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold">상품별 지도사 포함 안내</h3>
              </div>
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product.id} className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4 last:border-b-0 last:pb-0">
                    <div>
                      <p className="font-bold">{product.name}</p>
                      <p className="text-sm text-slate-400">전문 장례지도사 2명 / 장례절차 진행, 출상, 장지 동행</p>
                    </div>
                    <p className="text-lg font-black text-amber-400">{product.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">즉시 상담 안내</h2>
            <div className="space-y-4 text-slate-700">
              <p>{siteContent.brandName}는 브로슈어 기준 상담 접수 시 장례 진행팀이 초기 안내를 담당합니다.</p>
              <p>임종 직후 바로 연락주시면 화장장 예약, 빈소 차림, 도우미 배치, 접견 요령 안내까지 순차적으로 연결합니다.</p>
            </div>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${siteContent.emergencyPhoneHref}`}
                className="flex items-center justify-between rounded-2xl bg-slate-900 px-6 py-5 text-white"
              >
                <div className="flex items-center gap-3">
                  <PhoneCall className="w-5 h-5 text-amber-400" />
                  <div>
                    <p className="text-sm text-slate-400">24시간 상담</p>
                    <p className="text-xl font-bold">{siteContent.emergencyPhone}</p>
                  </div>
                </div>
                <span className="text-sm text-slate-400">바로 연결</span>
              </a>

              <a
                href={`tel:${siteContent.representativePhoneHref}`}
                className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 px-6 py-5 text-slate-900"
              >
                <div className="flex items-center gap-3">
                  <PhoneCall className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-sm text-slate-500">대표번호</p>
                    <p className="text-xl font-bold">{siteContent.representativePhone}</p>
                  </div>
                </div>
                <span className="text-sm text-slate-500">상품 상담</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
