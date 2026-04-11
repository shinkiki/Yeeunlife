import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, HeartHandshake, PhoneCall, Wallet } from "lucide-react";
import { homeHighlights, products, siteContent } from "../content/siteContent";

export default function Home() {
  const icons = [ShieldCheck, Wallet, HeartHandshake, PhoneCall];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-slate-900 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0 opacity-40"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1639043601154-0b48a890d6a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMGxha2UlMjBsYW5kc2NhcGUlMjBkYXdufGVufDF8fHx8MTc3NTY1NzU4NHww&ixlib=rb-4.1.0&q=80&w=1080')` }}
        />
        
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-md"
          >
            {siteContent.heroTitle}
            <br/>
            <span className="text-amber-400">{siteContent.brandName}</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl text-slate-200 mb-12 drop-shadow"
          >
            {siteContent.heroSubtitle}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href={`tel:${siteContent.emergencyPhoneHref}`}
              className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded shadow-lg transition-colors flex items-center gap-2 w-full sm:w-auto justify-center text-lg"
            >
              24시간 상담 {siteContent.emergencyPhone} <PhoneCall className="w-5 h-5" />
            </a>
            <Link 
              to="/products"
              className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 font-bold rounded shadow-lg transition-colors flex items-center gap-2 w-full sm:w-auto justify-center text-lg border-2 border-transparent"
            >
              상품 구성 보기 <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">왜 예은라이프 후불제를 선택해야 할까요?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              월 납입금 없이 장례 후 정산하는 후불제 원칙으로 부담을 줄이고 절차는 더 분명하게 안내합니다.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {homeHighlights.map((feature, idx) => {
              const Icon = icons[idx];

              return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:shadow-xl transition-shadow text-center"
              >
                <div className="flex justify-center">
                  <Icon className="w-10 h-10 text-amber-600 mb-4" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">안내 전단 기준 상품 구성</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              info 폴더 전단 이미지 기준으로 현재 안내 중인 상품은 아래 두 가지입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm"
              >
                <div className="bg-slate-900 px-8 py-8 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-slate-400 mb-2">{product.featured ? "안내 전단 기준 대표 상품" : "프리미엄 상품"}</p>
                      <h3 className="text-3xl font-bold">{product.name}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black text-amber-400">{product.price}</div>
                      <p className="mt-1 text-xs text-slate-400">{siteContent.priceNote}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-slate-300">{product.description}</p>
                </div>
                <div className="p-8">
                  <ul className="space-y-3 text-slate-700">
                    {product.sections.slice(0, 5).map((section) => (
                      <li key={section.title}>
                        <span className="font-bold text-slate-900">{section.title}</span>
                        <span className="text-slate-600"> {section.items.join(" / ")}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links / CTAs */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-amber-400 mb-4">대표번호</h3>
              <p className="text-slate-400 mb-8">
                가입 문의와 상품 안내는 대표번호로 빠르게 연결됩니다.
              </p>
              <a href={`tel:${siteContent.representativePhoneHref}`} className="text-white hover:text-amber-400 font-medium inline-flex items-center gap-1 transition-colors">
                {siteContent.representativePhone} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl font-bold text-amber-400 mb-4">24시간 상담</h3>
              <p className="text-slate-400 mb-8">
                임종 전 연락 주시면 초기 대응부터 발인까지 바로 안내해드립니다.
              </p>
              <a href={`tel:${siteContent.emergencyPhoneHref}`} className="text-white hover:text-amber-400 font-medium inline-flex items-center gap-1 transition-colors">
                {siteContent.emergencyPhone} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl font-bold text-amber-400 mb-4">네이버 채널</h3>
              <p className="text-slate-400 mb-8">
                예은라이프 네이버 채널을 통해 문의 접수와 소식 확인이 가능합니다.
              </p>
              <Link to="/inquiry" className="text-white hover:text-amber-400 font-medium inline-flex items-center gap-1 transition-colors">
                온라인 문의 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
