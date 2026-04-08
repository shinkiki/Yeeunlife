import { motion } from "motion/react";
import { Link } from "react-router";
import { Check, Shield } from "lucide-react";

export default function Products() {
  const products = [
    {
      id: "basic",
      name: "실속형",
      price: "1,980,000",
      description: "꼭 필요한 서비스만 실속 있게 모았습니다.",
      features: [
        "전문 장례지도사 파견 3일",
        "관/수의 (화장용 고급)",
        "상복 제공 (직계가족 5벌)",
        "엠블런스 (관내 무료)",
        "기본 제단 장식 및 제사 용품",
        "도우미 2명 (1일 8시간)",
        "리무진 또는 버스 (택1, 관내 무료)"
      ],
      popular: false
    },
    {
      id: "standard",
      name: "품격형",
      price: "2,980,000",
      description: "가장 많은 분들이 선택하시는 표준 상품입니다.",
      features: [
        "전문 장례지도사 파견 3일",
        "관/수의 (최고급 명주)",
        "상복 제공 (직계/방계가족 무제한)",
        "엠블런스 (관내/외 50km 무료)",
        "프리미엄 제단 장식 및 과일 제물",
        "도우미 4명 (1일 8시간)",
        "최고급 리무진 및 대형 버스 (택2)",
        "추모 동영상 제작 서비스"
      ],
      popular: true
    },
    {
      id: "premium",
      name: "VIP 프리미엄",
      price: "4,980,000",
      description: "최고의 품격으로 예우를 다하는 고품격 서비스입니다.",
      features: [
        "수석 장례지도사 전담 파견 3일",
        "수제작 오동나무 관 / 100% 명주 수의",
        "맞춤형 최고급 상복 무제한 제공",
        "엠블런스 (전국 무료)",
        "VIP 대형 제단 화훼 장식 일체",
        "도우미 6명 (1일 10시간)",
        "링컨 VIP 리무진 및 최고급 리무진 버스",
        "전문 사진/영상 촬영 감독 파견",
        "헌화 꽃송이 무제한 제공"
      ],
      popular: false
    }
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
            상품안내
          </motion.h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            필요에 맞게 선택할 수 있는 투명한 3가지 맞춤형 상품입니다. <br/>
            추가 요금 강요 없는 <span className="text-amber-600 font-bold">100% 후불제</span>를 경험하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative bg-white rounded-3xl shadow-lg border-2 overflow-hidden flex flex-col ${
                product.popular ? 'border-amber-500 transform lg:-translate-y-4' : 'border-transparent'
              }`}
            >
              {product.popular && (
                <div className="absolute top-0 inset-x-0 bg-amber-500 text-white text-center py-2 font-bold text-sm tracking-wider">
                  가장 많이 선택하시는 상품
                </div>
              )}
              
              <div className={`p-8 ${product.popular ? 'pt-12' : ''} bg-slate-900 text-center border-b border-slate-100`}>
                <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-slate-400 text-sm mb-6 h-10">{product.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-3xl font-black text-amber-400">{product.price}</span>
                  <span className="text-slate-400 font-medium mb-1">원</span>
                </div>
              </div>
              
              <div className="p-8 flex-1 bg-white">
                <ul className="space-y-4 mb-8">
                  {product.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto pt-8 border-t border-slate-100 text-center">
                  <p className="text-sm text-slate-500 flex items-center justify-center gap-2 mb-4">
                    <Shield className="w-4 h-4" /> 100% 실비 정산 보장
                  </p>
                  <Link 
                    to="/inquiry"
                    className={`block w-full py-4 rounded-xl font-bold text-center transition-colors ${
                      product.popular 
                        ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                    }`}
                  >
                    상담 신청하기
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
