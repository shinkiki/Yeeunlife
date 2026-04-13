import { Outlet, Link, useLocation } from "react-router";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { siteContent } from "../content/siteContent";

export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const logoSrc = `${import.meta.env.BASE_URL}logo-vector.svg`;
  const adminEnabled = import.meta.env.DEV;

  const navLinks = [
    { path: "/company", label: "회사소개" },
    { path: "/service", label: "후불제 상조안내" },
    { path: "/products", label: "상품안내" },
    { path: "/directors", label: "장례지도사" },
    { path: "/burial", label: "장지안내" },
    { path: "/inquiry", label: "문의요청" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-800">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        {/* Top bar with phone number */}
        <div className="bg-slate-900 text-slate-100 py-2">
          <div className="container mx-auto px-4 flex justify-between items-center text-sm">
            <span className="hidden sm:inline">{siteContent.topBarText}</span>
            <div className="flex items-center gap-2 font-medium ml-auto">
              <Phone className="w-4 h-4 text-amber-400" />
              <span>대표번호</span>
              <span className="text-amber-400 font-bold text-lg tracking-wider">
                {siteContent.representativePhone}
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-slate-900">
              <img
                src={logoSrc}
                alt={`${siteContent.brandName} 로고`}
                className="w-9 h-9 object-contain"
              />
              <span>예은라이프</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-medium transition-colors hover:text-amber-600 ${
                    isActive(link.path) ? "text-amber-600 border-b-2 border-amber-600 pb-1" : "text-slate-600"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {adminEnabled && (
                <Link
                  to="/admin"
                  className="ml-4 text-xs bg-slate-100 text-slate-500 px-3 py-1 rounded hover:bg-slate-200 transition-colors"
                >
                  관리자
                </Link>
              )}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white">
            <div className="flex flex-col px-4 py-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 text-base font-medium border-b border-slate-50 ${
                    isActive(link.path) ? "text-amber-600" : "text-slate-600"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {adminEnabled && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 text-sm text-slate-400 font-medium"
                >
                  관리자 모드
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 text-xl font-bold text-white mb-4">
                <img
                  src={logoSrc}
                  alt={`${siteContent.brandName} 로고`}
                  className="w-7 h-7 object-contain"
                />
                <span>{siteContent.brandName}</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                {siteContent.heroTitle}
                <br />
                {siteContent.heroSubtitle}
                <br />
                {siteContent.heroDescription}
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-medium mb-4">고객센터</h3>
              <div className="text-2xl font-bold text-amber-500 mb-2">{siteContent.representativePhone}</div>
              <p className="text-sm text-slate-400">
                24시간 상담 {siteContent.emergencyPhone}
                <br />
                네이버 채널 {siteContent.naverChannel}
              </p>
            </div>

            <div>
              <h3 className="text-white font-medium mb-4">회사정보</h3>
              <div className="text-sm text-slate-400 space-y-2">
                <p>상호: {siteContent.legalName}</p>
                <p>대표자: {siteContent.representativeName}</p>
                <p>사업자등록번호: {siteContent.businessRegistrationNumber}</p>
                <p>서비스명: {siteContent.serviceName}</p>
                <p>업태/종목: {siteContent.businessType} / {siteContent.businessItems}</p>
                <p>주소: {siteContent.businessAddress}</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-8 pt-8 text-sm text-slate-500 text-center">
            &copy; {new Date().getFullYear()} {siteContent.brandName}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
