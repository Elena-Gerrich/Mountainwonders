import { Leaf, Footprints, Recycle, Heart, TreePine, Wind } from "lucide-react";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";

export function ContentSection() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Haupttext */}
      <section id="nachhaltigkeit" className="mb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl mb-6 text-center">{t("home.whatIsTitle")}</h2>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            {t("home.whatIsParagraph1")}
          </p>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            {t("home.whatIsParagraph2")}
          </p>
        </div>
      </section>

      {/* Prinzipien Cards */}
      <section id="tipps" className="mb-16">
        <h2 className="text-4xl mb-10 text-center">{t("home.principlesTitle")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <PrincipleCard
            icon={<Footprints className="w-12 h-12 text-[#43AA8B]" />}
            title={t("home.principle1Title")}
            description={t("home.principle1Desc")}
          />
          <PrincipleCard
            icon={<Recycle className="w-12 h-12 text-[#43AA8B]" />}
            title={t("home.principle2Title")}
            description={t("home.principle2Desc")}
          />
          <PrincipleCard
            icon={<Heart className="w-12 h-12 text-[#43AA8B]" />}
            title={t("home.principle3Title")}
            description={t("home.principle3Desc")}
          />
          <PrincipleCard
            icon={<TreePine className="w-12 h-12 text-[#43AA8B]" />}
            title={t("home.principle4Title")}
            description={t("home.principle4Desc")}
          />
          <PrincipleCard
            icon={<Wind className="w-12 h-12 text-[#43AA8B]" />}
            title={t("home.principle5Title")}
            description={t("home.principle5Desc")}
          />
          <PrincipleCard
            icon={<Leaf className="w-12 h-12 text-[#43AA8B]" />}
            title={t("home.principle6Title")}
            description={t("home.principle6Desc")}
          />
        </div>
      </section>

      {/* Call to Action */}
      <section id="gemeinschaft" className="bg-[#43AA8B]/10 rounded-2xl p-12 text-center">
        <h2 className="text-4xl mb-6">{t("home.ctaTitle")}</h2>
        <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
          {t("home.ctaDescription")}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/nachhaltigkeit" className="bg-[#176CA1] text-white px-8 py-4 rounded-lg hover:bg-[#43AA8B] active:bg-[#254441] transition-all hover:shadow-lg transform hover:-translate-y-0.5 inline-block">
            <span className="font-semibold">{t("home.ctaButton1")}</span>
          </Link>
          <Link to="/gemeinschaft" className="border-2 border-[#176CA1] text-[#176CA1] px-8 py-4 rounded-lg hover:bg-[#176CA1]/10 active:bg-[#176CA1]/20 transition-all hover:shadow-lg transform hover:-translate-y-0.5 inline-block">
            <span className="font-semibold">{t("home.ctaButton2")}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

interface PrincipleCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function PrincipleCard({ icon, title, description }: PrincipleCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-default">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}