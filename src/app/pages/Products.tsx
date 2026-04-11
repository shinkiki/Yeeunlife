import { motion } from "motion/react";
import { Link } from "react-router";
import { Check, Shield, Sparkles } from "lucide-react";
import { products, sharedAdditionalServices, siteContent } from "../content/siteContent";

export default function Products() {
  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-6"
          >
            상품안내
          </motion.h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            info 폴더 안내 전단 기준으로 현재 안내 중인 상품입니다. <br/>
            추가 월 납입금 없는 <span className="text-amber-600 font-bold">후불제 장례 서비스</span>를 확인하세요.
          </p>
        </div>

        <div className="mb-10 rounded-3xl border border-slate-200 bg-white p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-amber-600 font-bold mb-2">Contact</p>
            <h2 className="text-2xl font-bold text-slate-900">{siteContent.brandName} 상품 상담</h2>
            <p className="text-slate-600 mt-2">대표번호 {siteContent.representativePhone} / 24시간 상담 {siteContent.emergencyPhone}</p>
          </div>
          <Link to="/inquiry" className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors">
            상담 신청하기 <Sparkles className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative bg-white rounded-3xl shadow-lg border-2 overflow-hidden flex flex-col ${
                product.featured ? "border-amber-500 transform lg:-translate-y-4" : "border-transparent"
              }`}
            >
              {product.featured && (
                <div className="absolute top-0 inset-x-0 bg-amber-500 text-white text-center py-2 font-bold text-sm tracking-wider">
                  안내 전단 기준 대표 상품
                </div>
              )}
              
              <div className={`p-8 ${product.featured ? "pt-12" : ""} bg-slate-900 text-center border-b border-slate-100`}>
                <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-slate-400 text-sm mb-6 h-10">{product.description}</p>
                <div className="flex flex-col items-center justify-center gap-1">
                  <span className="text-3xl font-black text-amber-400">{product.price}</span>
                  <span className="text-xs text-slate-400">{siteContent.priceNote}</span>
                </div>
              </div>
              
              <div className="p-8 flex-1 bg-white">
                <ul className="space-y-4 mb-8">
                  {product.sections.map((section) => (
                    <li key={section.title} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-slate-900">{section.title}</p>
                        <p className="text-slate-700">{section.items.join(" / ")}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto pt-8 border-t border-slate-100 text-center">
                  <p className="text-sm text-slate-500 flex items-center justify-center gap-2 mb-4">
                    <Shield className="w-4 h-4" /> 장례 후 전액 정산 기준
                  </p>
                  <Link 
                    to="/inquiry"
                    className={`block w-full py-4 rounded-xl font-bold text-center transition-colors ${
                      product.featured 
                        ? "bg-amber-600 hover:bg-amber-700 text-white shadow-md" 
                        : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                    }`}
                  >
                    상담 신청하기
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-slate-900 text-white p-8 md:p-10">
          <h2 className="text-2xl font-bold mb-6">공통 행정 및 부가서비스</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300">
            {sharedAdditionalServices.map((service) => (
              <p key={service} className="flex items-start gap-3">
                <span className="text-amber-400 font-bold">※</span>
                <span>{service}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
