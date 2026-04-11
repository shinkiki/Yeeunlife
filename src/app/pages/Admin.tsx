import { useState } from "react";
import { useData } from "../context/DataContext";
import { motion } from "motion/react";
import { Trash2, PlusCircle, Save, Image as ImageIcon, UserCircle } from "lucide-react";

export default function Admin() {
  const { directors, addDirector, deleteDirector, burialSites, addBurialSite, deleteBurialSite, isLoading } = useData();
  const [activeTab, setActiveTab] = useState<"directors" | "burial">("directors");

  const [directorForm, setDirectorForm] = useState({ name: "", role: "", imageUrl: "", bio: "" });
  const [burialForm, setBurialForm] = useState({ title: "", location: "", imageUrl: "" });

  const handleAddDirector = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directorForm.name || !directorForm.role) return;
    await addDirector(directorForm);
    setDirectorForm({ name: "", role: "", imageUrl: "", bio: "" });
  };

  const handleAddBurial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!burialForm.title || !burialForm.location) return;
    await addBurialSite(burialForm);
    setBurialForm({ title: "", location: "", imageUrl: "" });
  };

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-slate-900 px-8 py-6 text-white flex justify-between items-center">
            <h1 className="text-2xl font-bold">예은라이프 관리자 페이지</h1>
            <div className="text-sm bg-slate-800 px-4 py-2 rounded-lg text-slate-300">
              최고 관리자 접속 중
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-200 bg-slate-50">
            <button
              className={`flex-1 py-4 font-bold text-center transition-colors ${
                activeTab === "directors" ? "bg-white text-amber-600 border-b-2 border-amber-600" : "text-slate-500 hover:bg-slate-100"
              }`}
              onClick={() => setActiveTab("directors")}
            >
              장례 지도사 관리
            </button>
            <button
              className={`flex-1 py-4 font-bold text-center transition-colors ${
                activeTab === "burial" ? "bg-white text-amber-600 border-b-2 border-amber-600" : "text-slate-500 hover:bg-slate-100"
              }`}
              onClick={() => setActiveTab("burial")}
            >
              장지(갤러리) 관리
            </button>
          </div>

          <div className="p-8">
            {isLoading && (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
              </div>
            )}
            {!isLoading && activeTab === "directors" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex flex-col md:flex-row gap-12">
                  {/* Form */}
                  <div className="w-full md:w-1/3">
                    <h2 className="text-lg font-bold mb-6 flex items-center gap-2 border-b pb-2">
                      <PlusCircle className="text-amber-500" /> 새 지도사 등록
                    </h2>
                    <form onSubmit={handleAddDirector} className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                      <div>
                        <label className="block text-sm font-medium mb-1">이름</label>
                        <input type="text" value={directorForm.name} onChange={e => setDirectorForm({...directorForm, name: e.target.value})} className="w-full px-3 py-2 border rounded" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">직책/역할</label>
                        <input type="text" value={directorForm.role} onChange={e => setDirectorForm({...directorForm, role: e.target.value})} className="w-full px-3 py-2 border rounded" required placeholder="예: 수석 지도사" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">사진 URL</label>
                        <input type="url" value={directorForm.imageUrl} onChange={e => setDirectorForm({...directorForm, imageUrl: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="https://..." />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">소개 문구</label>
                        <textarea value={directorForm.bio} onChange={e => setDirectorForm({...directorForm, bio: e.target.value})} className="w-full px-3 py-2 border rounded h-24 resize-none" />
                      </div>
                      <button type="submit" className="w-full bg-amber-600 text-white py-2 rounded font-bold hover:bg-amber-700 flex justify-center items-center gap-2">
                        <Save className="w-4 h-4" /> 등록하기
                      </button>
                    </form>
                  </div>

                  {/* List */}
                  <div className="w-full md:w-2/3">
                    <h2 className="text-lg font-bold mb-6 border-b pb-2">등록된 지도사 목록 ({directors.length}명)</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {directors.map(d => (
                        <div key={d.id} className="bg-white border rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
                          {d.imageUrl ? (
                            <img src={d.imageUrl} className="w-16 h-16 rounded-full object-cover bg-slate-100" alt={d.name} />
                          ) : (
                            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                              <UserCircle className="w-8 h-8" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-slate-900 truncate">{d.name} <span className="text-xs text-amber-600 font-normal">{d.role}</span></h3>
                            <p className="text-xs text-slate-500 truncate mt-1">{d.bio}</p>
                          </div>
                          <button onClick={() => deleteDirector(d.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {!isLoading && activeTab === "burial" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex flex-col md:flex-row gap-12">
                  {/* Form */}
                  <div className="w-full md:w-1/3">
                    <h2 className="text-lg font-bold mb-6 flex items-center gap-2 border-b pb-2">
                      <PlusCircle className="text-amber-500" /> 새 장지 등록
                    </h2>
                    <form onSubmit={handleAddBurial} className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                      <div>
                        <label className="block text-sm font-medium mb-1">장지명</label>
                        <input type="text" value={burialForm.title} onChange={e => setBurialForm({...burialForm, title: e.target.value})} className="w-full px-3 py-2 border rounded" required placeholder="예: 수목장 안내 또는 장지명" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">위치/지역</label>
                        <input type="text" value={burialForm.location} onChange={e => setBurialForm({...burialForm, location: e.target.value})} className="w-full px-3 py-2 border rounded" required placeholder="예: 경기도 용인시" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">이미지 URL</label>
                        <input type="url" value={burialForm.imageUrl} onChange={e => setBurialForm({...burialForm, imageUrl: e.target.value})} className="w-full px-3 py-2 border rounded" placeholder="https://..." required />
                      </div>
                      <button type="submit" className="w-full bg-amber-600 text-white py-2 rounded font-bold hover:bg-amber-700 flex justify-center items-center gap-2">
                        <Save className="w-4 h-4" /> 이미지 추가
                      </button>
                    </form>
                  </div>

                  {/* List */}
                  <div className="w-full md:w-2/3">
                    <h2 className="text-lg font-bold mb-6 border-b pb-2">등록된 장지 이미지 ({burialSites.length}개)</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {burialSites.map(s => (
                        <div key={s.id} className="bg-white border rounded-xl overflow-hidden hover:shadow-md transition-shadow group relative">
                          <div className="h-32 bg-slate-100 relative">
                            {s.imageUrl ? (
                              <img src={s.imageUrl} className="w-full h-full object-cover" alt={s.title} />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <ImageIcon />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <button onClick={() => deleteBurialSite(s.id)} className="p-3 bg-red-600 text-white rounded-full hover:bg-red-700 shadow-lg">
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                          <div className="p-3">
                            <h3 className="font-bold text-sm truncate">{s.title}</h3>
                            <p className="text-xs text-slate-500">{s.location}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
