import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, HeartHandshake, PhoneCall, Wallet } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-amber-600 mb-4" />,
      title: "거품 없는 투명한 가격",
      description: "사전 비용 없이 모든 장례를 마친 후 결제하는 100% 후불제 안심 서비스입니다."
    },
    {
      icon: <HeartHandshake className="w-10 h-10 text-amber-600 mb-4" />,
      title: "정성을 다하는 마음",
      description: "내 가족의 일처럼 진심을 담아 유가족의 곁에서 끝까지 함께하겠습니다."
    },
    {
      icon: <PhoneCall className="w-10 h-10 text-amber-600 mb-4" />,
      title: "24시간 긴급출동",
      description: "전화 한 통으로 전국 어디든 2시간 이내에 전문 장례지도사가 출동합니다."
    },
    {
      icon: <Wallet className="w-10 h-10 text-amber-600 mb-4" />,
      title: "가입비/납입금 0원",
      description: "매월 내는 불필요한 납입금이나 위약금 없이 필요할 때 바로 이용하세요."
    }
  ];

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
            당신의 슬픔에<br/>
            <span className="text-amber-400">따뜻한 위로</span>가 되겠습니다
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl text-slate-200 mb-12 drop-shadow"
          >
            투명하고 정직한 예은라이프 후불제 상조
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/inquiry"
              className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded shadow-lg transition-colors flex items-center gap-2 w-full sm:w-auto justify-center text-lg"
            >
              장례 상담 예약 <ArrowRight className="w-5 h-5" />
            </Link>
            <a 
              href="tel:1588-1234"
              className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 font-bold rounded shadow-lg transition-colors flex items-center gap-2 w-full sm:w-auto justify-center text-lg border-2 border-transparent"
            >
              긴급 출동 요청 <PhoneCall className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">왜 예은라이프를 선택해야 할까요?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              미리 내는 비용의 불안함 없이, 투명하게 공개된 가격으로 정성을 다해 모십니다.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:shadow-xl transition-shadow text-center"
              >
                <div className="flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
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
              <h3 className="text-2xl font-bold text-amber-400 mb-4">가입비 0원</h3>
              <p className="text-slate-400 mb-8">
                불필요한 선납금 없이 가입과 동시에 즉시 모든 혜택을 누릴 수 있습니다.
              </p>
              <Link to="/service" className="text-white hover:text-amber-400 font-medium inline-flex items-center gap-1 transition-colors">
                상세안내 보기 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl font-bold text-amber-400 mb-4">전문 장례지도사</h3>
              <p className="text-slate-400 mb-8">
                풍부한 경험과 전문성을 갖춘 1급 장례지도사가 처음부터 끝까지 동행합니다.
              </p>
              <Link to="/directors" className="text-white hover:text-amber-400 font-medium inline-flex items-center gap-1 transition-colors">
                지도사 프로필 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl font-bold text-amber-400 mb-4">맞춤형 장지안내</h3>
              <p className="text-slate-400 mb-8">
                수목장, 추모공원, 봉안당 등 고인과 가족에게 가장 적합한 장지를 안내합니다.
              </p>
              <Link to="/burial" className="text-white hover:text-amber-400 font-medium inline-flex items-center gap-1 transition-colors">
                장지 갤러리 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
