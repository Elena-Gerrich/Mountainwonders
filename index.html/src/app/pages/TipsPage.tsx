import { useState } from "react";
import { MapPin, Mountain, Compass, Camera, Coffee, Hotel, Info, Star, Plus, X, Search, CheckCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface TipCard {
  id: string;
  icon: React.ReactNode;
  title: string;
  category: string;
  location: string;
  description: string;
  highlights: string[];
  rating: number;
}

const categoryIcons: { [key: string]: React.ReactNode } = {
  "Bergwanderung": <Mountain className="w-8 h-8 text-blue-600" />,
  "Unterkunft": <Hotel className="w-8 h-8 text-green-600" />,
  "Lehrweg": <Compass className="w-8 h-8 text-purple-600" />,
  "Workshop": <Camera className="w-8 h-8 text-orange-600" />,
  "Gastronomie": <Coffee className="w-8 h-8 text-yellow-600" />,
  "Kurs": <Mountain className="w-8 h-8 text-indigo-600" />,
  "Wanderung": <MapPin className="w-8 h-8 text-red-600" />,
  "Information": <Info className="w-8 h-8 text-teal-600" />,
};

const initialTips: TipCard[] = [
    {
      id: "1",
      icon: categoryIcons["Bergwanderung"],
      title: "Watzmann Überschreitung",
      category: "Bergwanderung",
      location: "Berchtesgaden, Bayern",
      description: "Eine der anspruchsvollsten und schönsten Bergtouren Deutschlands. Die Überschreitung des Watzmann-Massivs ist ein Klassiker für erfahrene Bergsteiger.",
      highlights: [
        "Dauer: 10-12 Stunden",
        "Schwierigkeit: Sehr schwer",
        "Best besucht: Juni - September",
        "Übernachtung in der Watzmannhaus-Hütte empfohlen"
      ],
      rating: 5
    },
    {
      id: "2",
      icon: categoryIcons["Unterkunft"],
      title: "Öko-Pension Alpenblick",
      category: "Unterkunft",
      location: "Garmisch-Partenkirchen, Bayern",
      description: "Familiengeführte Pension mit 100% Ökostrom, regionalem Bio-Frühstück und plastikfreier Ausstattung. Perfekter Ausgangspunkt für Zugspitz-Touren.",
      highlights: [
        "CO₂-neutrale Unterkunft",
        "Regionale Bio-Küche",
        "Kostenloser E-Bike Verleih",
        "Erreichbar mit öffentlichen Verkehrsmitteln"
      ],
      rating: 5
    },
    {
      id: "3",
      icon: categoryIcons["Lehrweg"],
      title: "Naturlehrpfad Karwendel",
      category: "Lehrweg",
      location: "Karwendelgebirge, Tirol",
      description: "Ein informativer Rundweg durch eines der größten Naturschutzgebiete der Alpen. Ideal für Familien und Naturinteressierte.",
      highlights: [
        "Dauer: 2-3 Stunden",
        "Kinderfreundlich",
        "Info-Tafeln zu Flora & Fauna",
        "Ganzjährig begehbar"
      ],
      rating: 4
    },
    {
      id: "4",
      icon: categoryIcons["Workshop"],
      title: "Fotoworkshop Alpenpanorama",
      category: "Workshop",
      location: "Innsbruck, Tirol",
      description: "Lerne von professionellen Naturfotografen, wie du die Schönheit der Berge einfängst, ohne die Natur zu stören. Kleine Gruppen, nachhaltige Anreise inkludiert.",
      highlights: [
        "Maximale Gruppengröße: 6 Personen",
        "Ausrüstung kann geliehen werden",
        "Naturschutz-Richtlinien werden vermittelt",
        "Bahnticket im Preis enthalten"
      ],
      rating: 5
    },
    {
      id: "5",
      icon: categoryIcons["Gastronomie"],
      title: "Berggasthof Enzian",
      category: "Gastronomie",
      location: "Allgäu, Bayern",
      description: "Traditioneller Berggasthof mit ausschließlich regionalen Produkten. Käse und Fleisch stammen von Höfen im Umkreis von 10 km.",
      highlights: [
        "100% regionale Zutaten",
        "Vegetarische & vegane Optionen",
        "Eigene Almwirtschaft",
        "Familienbetrieb seit 1895"
      ],
      rating: 5
    },
    {
      id: "6",
      icon: categoryIcons["Kurs"],
      title: "Skitourenkurs für Anfänger",
      category: "Kurs",
      location: "Zillertal, Tirol",
      description: "Einsteigerkurs für Skitouren mit zertifizierten Bergführern. Schwerpunkt auf Lawinenkunde, Naturschutz und sichere Tourenplanung.",
      highlights: [
        "3-Tages-Kurs",
        "LVS-Geräte werden gestellt",
        "Kleine Gruppen (max. 5 Personen)",
        "Wildruhezonen werden respektiert"
      ],
      rating: 5
    },
    {
      id: "7",
      icon: categoryIcons["Wanderung"],
      title: "Rundwanderung Eibsee",
      category: "Wanderung",
      location: "Grainau, Bayern",
      description: "Leichte, familienfreundliche Wanderung um den türkisblauen Eibsee mit Blick auf die Zugspitze. Perfekt für einen entspannten Tag.",
      highlights: [
        "Dauer: 2 Stunden",
        "Kinderwagengeeignet",
        "Badestellen vorhanden",
        "Busverbindung aus Garmisch"
      ],
      rating: 4
    },
    {
      id: "8",
      icon: categoryIcons["Information"],
      title: "Nationalpark Besucherzentrum",
      category: "Information",
      location: "Mittenwald, Bayern",
      description: "Modernes Besucherzentrum mit interaktiven Ausstellungen über alpine Ökosysteme, Klimawandel und nachhaltigen Tourismus.",
      highlights: [
        "Kostenloser Eintritt",
        "Geführte Wanderungen buchbar",
        "Kinderprogramm verfügbar",
        "Barrierefreier Zugang"
      ],
      rating: 4
    }
  ];

export function TipsPage() {
  const [userTips, setUserTips] = useState<TipCard[]>([
    {
      id: "user-example-1",
      icon: categoryIcons["Wanderung"],
      title: "Panoramaweg Hochkönig",
      category: "Wanderung",
      location: "Maria Alm, Salzburg",
      description: "Eine wunderschöne mittelschwere Wanderung mit atemberaubendem Bergpanorama. Der Weg führt durch blühende Almwiesen und bietet spektakuläre Ausblicke auf die umliegenden Gipfel. Perfekt für einen Tagesausflug!",
      highlights: [
        "Dauer: 4-5 Stunden",
        "Mittlere Schwierigkeit",
        "Einkehrmöglichkeit auf der Arthurhaus-Hütte",
        "Gut markierter Wanderweg"
      ],
      rating: 5
    }
  ]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Alle");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    title: "",
    category: "Bergwanderung",
    location: "",
    description: "",
    highlight1: "",
    highlight2: "",
    highlight3: "",
  });

  const categories = ["Alle", "Bergwanderung", "Unterkunft", "Lehrweg", "Workshop", "Gastronomie", "Kurs", "Wanderung", "Information"];

  const filteredInitialTips = initialTips.filter(tip => {
    const matchesSearch = 
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "Alle" || tip.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const filteredUserTips = userTips.filter(tip => {
    const matchesSearch = 
      tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tip.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "Alle" || tip.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const highlights = [
      formData.highlight1,
      formData.highlight2,
      formData.highlight3,
    ].filter(h => h.trim() !== "");

    const newTip: TipCard = {
      id: Date.now().toString(),
      icon: categoryIcons[formData.category] || categoryIcons["Bergwanderung"],
      title: formData.title,
      category: formData.category,
      location: formData.location,
      description: formData.description,
      highlights,
      rating: 5
    };

    setUserTips(prev => [...prev, newTip]);
    setFormData({
      title: "",
      category: "Bergwanderung",
      location: "",
      description: "",
      highlight1: "",
      highlight2: "",
      highlight3: "",
    });
    setShowUploadForm(false);
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 5000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#176CA1] to-[#43AA8B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Lokale Tipps & Aktivitäten</h1>
          <p className="text-xl max-w-3xl">
            Entdecke nachhaltige Aktivitäten, Unterkünfte und Erlebnisse in den Alpen
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Intro Section */}
        <section className="mb-12">
          <div className="bg-[#43AA8B]/10 rounded-xl p-8 border-l-4 border-[#176CA1]">
            <h2 className="text-2xl mb-4">Warum lokale Aktivitäten?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Lokale Aktivitäten und Betriebe unterstützen die regionale Wirtschaft und tragen dazu bei, 
              dass Tourismus der Gemeinschaft zugutekommt. Sie bieten oft authentischere Erlebnisse und 
              haben meist einen kleineren ökologischen Fußabdruck.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Alle hier aufgeführten Tipps wurden nach Nachhaltigkeitskriterien ausgewählt und von 
              unserer Community empfohlen.
            </p>
          </div>
        </section>

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="mb-6 bg-[#43AA8B]/20 border border-[#43AA8B] rounded-lg p-4 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-[#43AA8B] flex-shrink-0" />
            <p className="text-[#254441]">Dein Tipp wurde erfolgreich veröffentlicht! 🎉</p>
          </div>
        )}

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Suche nach Aktivitäten, Orten oder Beschreibungen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-gray-600 font-medium">Kategorie:</span>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  selectedCategory === category
                    ? "bg-[#176CA1] text-white shadow-md active:bg-[#254441]"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-[#254441] active:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="text-sm text-gray-600">
            {filteredInitialTips.length + filteredUserTips.length} {filteredInitialTips.length + filteredUserTips.length === 1 ? "Tipp" : "Tipps"} gefunden
          </div>
        </div>

        {/* Main Tips Grid */}
        {filteredInitialTips.length > 0 && (
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredInitialTips.map((tip) => (
                <TipCard key={tip.id} tip={tip} />
              ))}
            </div>
          </div>
        )}

        {filteredInitialTips.length === 0 && filteredUserTips.length === 0 && (
          <div className="text-center py-12 mb-16">
            <Info className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl text-gray-600 mb-2">{t("tips.noResults")}</h3>
            <p className="text-gray-500">{t("tips.noResultsDesc")}</p>
          </div>
        )}

        {/* User Submitted Tips Section */}
        {filteredUserTips.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
              <div className="text-center">
                <h2 className="text-3xl mb-2">{t("tips.userSubmittedTitle")}</h2>
                <p className="text-gray-600">{t("tips.userSubmittedSubtitle")}</p>
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredUserTips.map((tip) => (
                <TipCard key={tip.id} tip={tip} isUserSubmitted={true} />
              ))}
            </div>
          </div>
        )}

        {/* Upload Form */}
        {showUploadForm && (
          <div className="mb-8 bg-white rounded-xl shadow-lg p-8 border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl">Deinen Tipp einreichen</h3>
              <button
                onClick={() => setShowUploadForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Titel
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
                  placeholder="z.B. Bergtour zum Gipfel"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kategorie
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
                  required
                >
                  <option value="Bergwanderung">Bergwanderung</option>
                  <option value="Unterkunft">Unterkunft</option>
                  <option value="Lehrweg">Lehrweg</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Gastronomie">Gastronomie</option>
                  <option value="Kurs">Kurs</option>
                  <option value="Wanderung">Wanderung</option>
                  <option value="Information">Information</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ort
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
                  placeholder="z.B. Zugspitze, Bayern"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Beschreibung
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
                  placeholder="Beschreibe die Aktivität oder den Ort..."
                  rows={4}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Highlights (optional)
                </label>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={formData.highlight1}
                    onChange={(e) =>
                      setFormData({ ...formData, highlight1: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
                    placeholder="Highlight 1"
                  />
                  <input
                    type="text"
                    value={formData.highlight2}
                    onChange={(e) =>
                      setFormData({ ...formData, highlight2: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
                    placeholder="Highlight 2"
                  />
                  <input
                    type="text"
                    value={formData.highlight3}
                    onChange={(e) =>
                      setFormData({ ...formData, highlight3: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
                    placeholder="Highlight 3"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#176CA1] text-white py-3 rounded-lg hover:bg-[#43AA8B] active:bg-[#254441] transition-colors font-medium"
              >
                Tipp veröffentlichen
              </button>
            </form>
          </div>
        )}

        {/* Call to Action */}
        <section className="mt-16 bg-gradient-to-r from-[#43AA8B]/10 to-[#176CA1]/10 rounded-2xl p-12 text-center">
          <h2 className="text-3xl mb-4">Hast du einen Tipp?</h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Kennst du einen nachhaltigen Betrieb oder eine tolle Aktivität, die hier fehlt? 
            Teile deine Empfehlung mit der Community!
          </p>
          <button 
            onClick={() => setShowUploadForm(true)}
            className="bg-[#176CA1] text-white px-8 py-3 rounded-lg hover:bg-[#43AA8B] active:bg-[#254441] transition-colors inline-flex items-center gap-2 font-medium"
          >
            <Plus className="w-5 h-5" />
            Tipp einreichen
          </button>
        </section>
      </div>
    </div>
  );
}

interface TipCardProps {
  tip: TipCard;
  isUserSubmitted?: boolean;
}

function TipCard({ tip, isUserSubmitted = false }: TipCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden border border-gray-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              {tip.icon}
            </div>
            <div>
              <h3 className="text-xl font-medium">{tip.title}</h3>
              <span className="text-sm text-gray-500">{tip.category}</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {Array.from({ length: tip.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-600 mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{tip.location}</span>
        </div>

        <p className="text-gray-700 mb-4 leading-relaxed">
          {tip.description}
        </p>

        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Highlights:</h4>
          <ul className="space-y-2">
            {tip.highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-[#43AA8B] mt-0.5">✓</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <button className="mt-6 w-full bg-[#176CA1] text-white py-3 rounded-lg hover:bg-[#43AA8B] active:bg-[#254441] transition-all hover:shadow-lg transform hover:-translate-y-0.5">
          Mehr erfahren
        </button>
      </div>
    </div>
  );
}