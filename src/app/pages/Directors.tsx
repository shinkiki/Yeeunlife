import { motion } from "motion/react";
import { useData } from "../context/DataContext";
import { UserCircle2 } from "lucide-react";

export default function Directors() {
  const { directors, isLoading } = useData();

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-6"
          >
            장례지도사 소개
          </motion.h1>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            국가 공인 1급 자격증을 보유한 <span className="text-amber-600 font-bold">전문 장례지도사</span>들이<br/>
            내 가족의 일처럼 진심을 다해 모십니다.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : directors.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
            <UserCircle2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">등록된 장례지도사가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {directors.map((director, idx) => (
              <motion.div
                key={director.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-slate-100">
                  {director.imageUrl ? (
                    <img 
                      src={director.imageUrl} 
                      alt={director.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                      <UserCircle2 className="w-24 h-24" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-8 relative bg-white border-t-4 border-amber-500">
                  <div className="inline-block px-3 py-1 bg-slate-100 text-amber-700 text-xs font-bold rounded-full mb-3">
                    {director.role}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{director.name} 지도사</h3>
                  <p className="text-slate-600 leading-relaxed italic line-clamp-3 relative">
                    <span className="text-amber-300 text-4xl absolute -top-4 -left-2 opacity-50 font-serif">"</span>
                    {director.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
