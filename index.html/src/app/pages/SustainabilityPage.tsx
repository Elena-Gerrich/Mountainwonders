import { useState } from "react";
import { Footprints, Train, Squirrel, Mountain, TreePine } from "lucide-react";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useLanguage } from "../context/LanguageContext";
import skiImage from "figma:asset/e1e7f99be46bcbb19a60833f941fcc83f9f68ca9.png";
import hikingImage from "figma:asset/0db9b9d210d5f10beec7320b70deac19620b77cc.png";
import transportImage from "figma:asset/84c06d4613a1c56e6d5a73d99a7b15ed1a069dae.png";
import wildlifeImage from "figma:asset/63546194bd543dc78a2436240c7750b439dcc8b8.png";

export function SustainabilityPage() {
  const [activeSection, setActiveSection] = useState<string>("ski");
  const { t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#176CA1] to-[#43AA8B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">{t("sustainability.title")}</h1>
          <p className="text-xl max-w-3xl">
            {t("sustainability.subtitle")}
          </p>
        </div>
      </div>

      {/* Sticky Navigation */}
      <div className="sticky top-16 z-40 bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex overflow-x-auto py-4 gap-2 sm:gap-4">
            <button
              onClick={() => scrollToSection("ski")}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeSection === "ski"
                  ? "bg-[#176CA1] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Mountain className="w-4 h-4 inline mr-2" />
              {t("sustainability.skiTitle")}
            </button>
            <button
              onClick={() => scrollToSection("hiking")}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeSection === "hiking"
                  ? "bg-[#176CA1] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Footprints className="w-4 h-4 inline mr-2" />
              {t("sustainability.hikingTitle")}
            </button>
            <button
              onClick={() => scrollToSection("transport")}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeSection === "transport"
                  ? "bg-[#176CA1] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Train className="w-4 h-4 inline mr-2" />
              {t("sustainability.transportTitle")}
            </button>
            <button
              onClick={() => scrollToSection("wildlife")}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeSection === "wildlife"
                  ? "bg-[#176CA1] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Squirrel className="w-4 h-4 inline mr-2" />
              {t("sustainability.wildlifeTitle")}
            </button>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Ski Tourism Section */}
        <section id="ski" className="mb-16 scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-4">
                <Mountain className="w-8 h-8 text-[#43AA8B]" />
                <h2 className="text-3xl">{t("sustainability.skiHeading")}</h2>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("sustainability.skiDescription")}
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.skiPoint1")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.skiPoint2")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.skiPoint3")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.skiPoint4")}</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="rounded-xl h-96 overflow-hidden shadow-lg">
                <ImageWithFallback
                  src={skiImage}
                  alt="Skitouren-Enthusiasten in unberührter Natur"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Hiking Tourism Section */}
        <section id="hiking" className="mb-16 scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="rounded-xl h-96 overflow-hidden shadow-lg">
                <ImageWithFallback
                  src={hikingImage}
                  alt="Wanderer auf markierten Bergwegen"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Footprints className="w-8 h-8 text-[#43AA8B]" />
                <h2 className="text-3xl">{t("sustainability.hikingHeading")}</h2>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("sustainability.hikingDescription")}
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.hikingPoint1")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.hikingPoint2")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.hikingPoint3")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.hikingPoint4")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.hikingPoint5")}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Public Transport Section */}
        <section id="transport" className="mb-16 scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-4">
                <Train className="w-8 h-8 text-[#43AA8B]" />
                <h2 className="text-3xl">{t("sustainability.transportHeading")}</h2>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("sustainability.transportDescription")}
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.transportPoint1")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.transportPoint2")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.transportPoint3")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.transportPoint4")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.transportPoint5")}</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="rounded-xl h-96 overflow-hidden shadow-lg">
                <ImageWithFallback
                  src={transportImage}
                  alt="Bergbahn mit Panoramablick auf die Alpen"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Wildlife Section */}
        <section id="wildlife" className="mb-16 scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="rounded-xl h-96 overflow-hidden shadow-lg">
                <ImageWithFallback
                  src={wildlifeImage}
                  alt="Alpine Tierwelt in ihrem natürlichen Lebensraum"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Squirrel className="w-8 h-8 text-[#43AA8B]" />
                <h2 className="text-3xl">{t("sustainability.wildlifeHeading")}</h2>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {t("sustainability.wildlifeDescription")}
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.wildlifePoint1")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.wildlifePoint2")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.wildlifePoint3")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.wildlifePoint4")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.wildlifePoint5")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#43AA8B] mt-1">•</span>
                  <span>{t("sustainability.wildlifePoint6")}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Summary Box */}
        <section className="bg-[#43AA8B]/10 rounded-2xl p-8 border-l-4 border-[#176CA1]">
          <div className="flex items-start gap-4">
            <TreePine className="w-12 h-12 text-[#43AA8B] flex-shrink-0" />
            <div>
              <h3 className="text-2xl mb-3">{t("sustainability.summaryTitle")}</h3>
              <p className="text-gray-700 leading-relaxed">
                {t("sustainability.summaryText")}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}