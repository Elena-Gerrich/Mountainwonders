import { useState } from "react";
import { Mountain, Leaf, Users, BookOpen, Menu, X, Languages } from "lucide-react";
import { Link, useLocation } from "react-router";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import logoImage from "figma:asset/1ec3168c505966bf90f29e371f6eedb07dcf60b7.png";
import { useLanguage } from "../context/LanguageContext";

export function Navigation() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  
  const navLinks = [
    { to: "/", icon: Mountain, label: t("nav.home") },
    { to: "/nachhaltigkeit", icon: Leaf, label: t("nav.sustainability") },
    { to: "/tipps", icon: BookOpen, label: t("nav.tips") },
    { to: "/gemeinschaft", icon: Users, label: t("nav.community") },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "de" ? "en" : "de");
  };
  
  return (
    <>
      {/* Skip to Content Link for Accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#176CA1] focus:text-white focus:rounded-lg"
      >
        {t("nav.skipToContent")}
      </a>
      
      <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#176CA1] focus:ring-offset-2 rounded-lg">
            <img 
              src={logoImage} 
              alt="Mountain Wonders Logo" 
              className="w-12 h-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-semibold text-lg leading-tight">Mountain Wonders</span>
              <span className="text-xs text-gray-500 leading-tight">explore sustainably</span>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, icon: Icon, label }) => (
              <Link 
                key={to}
                to={to}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-[#176CA1] focus:ring-offset-2 ${
                  location.pathname === to 
                    ? 'text-[#176CA1] bg-[#176CA1]/10' 
                    : 'text-gray-700 hover:text-[#176CA1] hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            ))}
            <button
              className="p-2 text-gray-700 hover:text-[#176CA1] transition-colors focus:outline-none focus:ring-2 focus:ring-[#176CA1] rounded-lg"
              onClick={toggleLanguage}
              aria-label="Sprache wechseln"
            >
              <Languages className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center gap-2">
            <button
              className="p-2 text-gray-700 hover:text-[#176CA1] transition-colors focus:outline-none focus:ring-2 focus:ring-[#176CA1] rounded-lg"
              onClick={toggleLanguage}
              aria-label="Sprache wechseln"
            >
              <Languages className="w-5 h-5" />
            </button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button 
                  className="p-2 text-gray-700 hover:text-[#176CA1] transition-colors focus:outline-none focus:ring-2 focus:ring-[#176CA1] rounded-lg"
                  aria-label="Menü öffnen"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col gap-6 mt-8">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                    <img 
                      src={logoImage} 
                      alt="Mountain Wonders Logo" 
                      className="w-10 h-10 object-contain"
                    />
                    <div className="flex flex-col">
                      <span className="font-semibold">Mountain Wonders</span>
                      <span className="text-xs text-gray-500">explore sustainably</span>
                    </div>
                  </div>
                  {navLinks.map(({ to, icon: Icon, label }) => (
                    <Link 
                      key={to}
                      to={to}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                        location.pathname === to 
                          ? 'bg-[#176CA1]/10 text-[#176CA1]' 
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-lg">{label}</span>
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
}