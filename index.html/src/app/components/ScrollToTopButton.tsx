import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function ScrollToTopButton() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-[#176CA1] text-white p-4 rounded-full shadow-lg hover:bg-[#43AA8B] active:bg-[#254441] transition-all hover:scale-110 z-50"
          aria-label={t("sustainability.scrollToTop")}
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </>
  );
}
