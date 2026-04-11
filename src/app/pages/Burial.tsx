import { motion } from "motion/react";
import { useData } from "../context/DataContext";
import { MapPin, Image as ImageIcon } from "lucide-react";

export default function Burial() {
  const { burialSites, isLoading } = useData();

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
            고인의 평안한 안식을 위한 <span className="text-amber-600 font-bold">프리미엄 장지 시설</span>입니다.<br/>
            유가족의 편의를 위해 수도권 접근성이 우수한 곳을 엄선했습니다.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : burialSites.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
            <ImageIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">등록된 장지 정보가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {burialSites.map((site, idx) => (
              <motion.div
                key={site.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="aspect-video relative overflow-hidden bg-slate-200">
                  {site.imageUrl ? (
                    <img 
                      src={site.imageUrl} 
                      alt={site.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <ImageIcon className="w-16 h-16" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                    <div className="flex items-center gap-2 text-amber-400 text-sm font-bold mb-2">
                      <MapPin className="w-4 h-4" />
                      {site.location}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-amber-300 transition-colors">
                      {site.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
