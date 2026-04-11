import { ShieldCheck, Heart, Leaf, PhoneCall, MessageSquareText } from "lucide-react";
import { motion } from "motion/react";
import { sharedAdditionalServices, siteContent } from "../content/siteContent";

export default function Company() {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">회사소개</h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {siteContent.brandName}는 {siteContent.legalName}의 장례 토탈 서비스 브랜드로,
            후불제 원칙에 기반한 합리적인 장례 서비스를 안내합니다.
          </p>
        </div>

        {/* Brand Greeting */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-96 rounded-2xl bg-slate-100 overflow-hidden shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1665224752136-4dbe2dfc8195?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMHdvbWFuJTIwc3VpdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NTY1NzU4NHww&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="CEO Portrait" 
              className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-6 leading-tight">
              믿음과 신뢰의 기업,<br/>
              품격 있는 후불 장례 서비스
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed mb-8">
              <p>
                {siteContent.heroSubtitle}
              </p>
              <p>
                {siteContent.heroDescription}
              </p>
              <p>
                {siteContent.greeting}
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <p className="text-sm text-slate-500 mb-2">대표번호</p>
                <p className="text-xl font-bold text-slate-900">{siteContent.representativePhone}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                <p className="text-sm text-slate-500 mb-2">24시간 상담</p>
                <p className="text-xl font-bold text-slate-900">{siteContent.emergencyPhone}</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200 p-5">
              <p className="text-sm text-slate-500 mb-2">사업장 주소</p>
              <div className="text-base font-medium text-slate-900 leading-relaxed">
                {siteContent.businessAddressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Philosophy / Values */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">우리의 핵심 가치</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-10 rounded-2xl text-center"
            >
              <ShieldCheck className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-4">정직과 신뢰</h3>
              <p className="text-slate-600">
                투명한 가격 정찰제와 100% 후불제로 유가족이 온전히 추모에만 집중하실 수 있도록 돕습니다.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50 p-10 rounded-2xl text-center"
            >
              <Heart className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-4">가족 같은 정성</h3>
              <p className="text-slate-600">
                풍부한 경험을 가진 국가 공인 1급 장례지도사들이 내 가족의 일처럼 세심하게 살핍니다.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 p-10 rounded-2xl text-center"
            >
              <Leaf className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-4">존엄한 이별</h3>
              <p className="text-slate-600">
                고인의 평안한 안식을 위해 최고급 수의와 관, 격조 높은 예식을 준비하여 존엄성을 지킵니다.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">행정 및 부가서비스</h2>
            <div className="space-y-4 text-slate-600">
              {sharedAdditionalServices.map((service) => (
                <p key={service} className="flex items-start gap-3">
                  <span className="text-amber-600 font-bold">※</span>
                  <span>{service}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-3xl p-10">
            <h2 className="text-2xl font-bold mb-8">연락 및 채널 안내</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <PhoneCall className="w-6 h-6 text-amber-400 mt-1" />
                <div>
                  <p className="text-slate-400 text-sm">대표번호</p>
                  <p className="text-2xl font-bold">{siteContent.representativePhone}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <PhoneCall className="w-6 h-6 text-amber-400 mt-1" />
                <div>
                  <p className="text-slate-400 text-sm">24시간 상담</p>
                  <p className="text-2xl font-bold">{siteContent.emergencyPhone}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageSquareText className="w-6 h-6 text-amber-400 mt-1" />
                <div>
                  <p className="text-slate-400 text-sm">네이버 채널</p>
                  <p className="text-xl font-bold">{siteContent.naverChannel}</p>
                </div>
              </div>
              <div className="pt-6 border-t border-slate-800 text-sm text-slate-400 leading-relaxed">
                상호 {siteContent.legalName}<br />
                대표자 {siteContent.representativeName}<br />
                사업자등록번호 {siteContent.businessRegistrationNumber}<br />
                서비스명 {siteContent.serviceName}<br />
                업태/종목 {siteContent.businessType} / {siteContent.businessItems}<br />
                주소 {siteContent.businessAddress}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
