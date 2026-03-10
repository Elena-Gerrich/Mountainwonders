import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useLanguage } from "../context/LanguageContext";

interface HeroSectionProps {
  images: string[];
}

export function HeroSection({ images }: HeroSectionProps) {
  const { t } = useLanguage();

  const renderImage = (src: string, index: number, alt: string) => {
    if (src.startsWith("placeholder-")) {
      const placeholderNumber = parseInt(src.split("-")[1]);
      return <ImagePlaceholder number={placeholderNumber} className="w-full h-full" alt={alt} />;
    }
    return (
      <ImageWithFallback
        src={src}
        alt={alt}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
      />
    );
  };

  return (
    <section id="home" className="relative w-full">
      {/* Main Hero Section */}
      <div className="relative h-[350px] w-full overflow-hidden bg-gradient-to-b from-[#43AA8B] via-[#43AA8B]/70 to-white">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl mb-4">{t("hero.title")}</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto">
              {t("hero.subtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* Image Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all">
            {renderImage(images[1], 1, "Alpine Naturschutz")}
          </div>
          <div className="h-64 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all">
            {renderImage(images[2], 2, "Berglandschaft")}
          </div>
        </div>
      </div>
    </section>
  );
}