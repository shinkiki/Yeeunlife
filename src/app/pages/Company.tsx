import { ShieldCheck, Heart, Leaf } from "lucide-react";
import { motion } from "motion/react";

export default function Company() {
  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">회사소개</h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            예은라이프는 유가족의 슬픔을 함께 나누고, 고인의 마지막 가시는 길을 존엄하고 평안하게 모시는 데 최선을 다하고 있습니다.
          </p>
        </div>

        {/* CEO Greeting */}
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
              진심을 다하는 위로,<br/>
              정직한 장례 문화의 시작
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed mb-8">
              <p>
                안녕하십니까, 예은라이프 대표 김예은입니다.
              </p>
              <p>
                사랑하는 사람을 떠나보내는 것은 누구에게나 피할 수 없는, 그러나 가장 견디기 힘든 순간입니다. 그 경황없고 힘든 시기에, 유가족들이 장례 절차나 비용 문제로 또 다른 상처를 받지 않기를 바라는 마음에서 예은라이프를 설립했습니다.
              </p>
              <p>
                기존 상조 업계의 불투명한 관행과 과도한 선납금 제도를 탈피하여, 장례가 모두 끝난 뒤 정산하는 100% 후불제 상조를 도입했습니다. 저희 예은라이프는 내 가족의 일처럼 진심을 다해 모시고, 거품 없는 정직한 가격으로 유가족의 부담을 덜어드리겠습니다.
              </p>
              <p>
                마지막 가시는 길이 헛되지 않도록, 가장 정성스럽고 품격 있게 모실 것을 약속드립니다. 감사합니다.
              </p>
            </div>
            <div className="mt-8">
              <p className="text-xl font-bold text-slate-900">대표이사 김예은</p>
              <p className="text-amber-600 font-medium">예은라이프 상조</p>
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

      </div>
    </div>
  );
}
