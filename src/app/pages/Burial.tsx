import { motion } from "motion/react";
import { Landmark, MapPin, FileText, Trees, Flower2, Image as ImageIcon } from "lucide-react";
import { sharedAdditionalServices, siteContent } from "../content/siteContent";
import { useData } from "../context/DataContext";

export default function Burial() {
  const { burialSites } = useData();
  const guidanceCategories = [
    {
      title: "장지 알선 안내",
      description: "공원묘지, 납골당, 수목장 등 희망 형태에 맞는 장지 상담을 지원합니다.",
      icon: Trees,
    },
    {
      title: "화장 및 서류 안내",
      description: "화장시설 예약과 사망 진단서 발급 절차를 순차적으로 안내합니다.",
      icon: FileText,
    },
    {
      title: "안장 및 보훈처 업무",
      description: "국립현충원, 국립 호국원 안장 신청과 관련 행정 절차를 도와드립니다.",
      icon: Landmark,
    },
    {
      title: "석물 및 잔디 공사",
      description: "석물공사, 잔디공사 등 장지 조성 관련 부가 상담도 함께 연결합니다.",
      icon: Flower2,
    },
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
            장지안내
          </motion.h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            브로슈어 기준 예은라이프는 <span className="text-amber-600 font-bold">장지 알선 및 행정 안내</span>를 함께 제공합니다.<br/>
            매장과 화장 이후 필요한 후속 절차까지 연결해드립니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {guidanceCategories.map((category, idx) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl shadow-md border border-slate-100 p-8"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{category.title}</h3>
                <p className="text-slate-600 leading-relaxed">{category.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8">
          <div className="bg-white rounded-3xl border border-slate-100 p-8 md:p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">행정 및 부가서비스 세부 안내</h2>
            <div className="space-y-4">
              {sharedAdditionalServices.map((service) => (
                <div key={service} className="flex items-start gap-3 rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <MapPin className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                  <p className="text-slate-700">{service}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-6">상담 연결</h2>
            <p className="text-slate-300 leading-relaxed">
              장지와 행정 안내는 장례 진행 상황과 지역에 따라 필요한 절차가 달라집니다.
              대표번호 또는 24시간 상담 번호로 연락주시면 현재 상황에 맞춰 순서대로 안내해드립니다.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${siteContent.representativePhoneHref}`}
                className="block rounded-2xl bg-white/10 px-6 py-5 hover:bg-white/15 transition-colors"
              >
                <p className="text-sm text-slate-400">대표번호</p>
                <p className="text-2xl font-bold text-amber-400">{siteContent.representativePhone}</p>
              </a>
              <a
                href={`tel:${siteContent.emergencyPhoneHref}`}
                className="block rounded-2xl bg-white/10 px-6 py-5 hover:bg-white/15 transition-colors"
              >
                <p className="text-sm text-slate-400">24시간 상담</p>
                <p className="text-2xl font-bold text-amber-400">{siteContent.emergencyPhone}</p>
              </a>
            </div>
          </div>
        </div>

        <section className="mt-12">
          <div className="mb-8">
            <div>
              <p className="text-sm font-bold tracking-[0.18em] text-amber-600 uppercase">Burial Gallery</p>
              <h2 className="text-3xl font-bold text-slate-900 mt-2">장지 이미지 안내</h2>
            </div>
          </div>

          {burialSites.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-slate-100">
              <ImageIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">표시할 장지 이미지가 없습니다.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {burialSites.map((site, idx) => (
                <motion.article
                  key={site.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
                >
                  <div className="aspect-[16/10] relative bg-slate-100">
                    {site.imageUrl ? (
                      <img
                        src={site.imageUrl}
                        alt={site.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300">
                        <ImageIcon className="w-20 h-20" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
                    <div className="absolute left-0 right-0 bottom-0 p-6">
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-300 backdrop-blur-sm">
                        <MapPin className="w-4 h-4" />
                        {site.location}
                      </div>
                      <h3 className="text-2xl font-bold text-white mt-3">{site.title}</h3>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
