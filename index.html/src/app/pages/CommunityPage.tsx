import { useState } from "react";
import { MapPin, Upload, X, Home as HomeIcon, CheckCircle, Filter } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import exampleImage from "figma:asset/108e0c05b56f614b2e99b4de283ce6723bce558d.png";

interface UploadedImage {
  id: string;
  url: string;
  title: string;
  location: string;
  date: string;
}

export function CommunityPage() {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([
    {
      id: "example-1",
      url: exampleImage,
      title: "Traumhafter Bergsee im Sommer",
      location: "Königssee, Berchtesgaden",
      date: "08.03.2026"
    }
  ]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [searchLocation, setSearchLocation] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    location: "",
  });
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const { t } = useLanguage();

  const filteredImages = uploadedImages.filter(img =>
    img.location.toLowerCase().includes(searchLocation.toLowerCase()) ||
    img.title.toLowerCase().includes(searchLocation.toLowerCase())
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (previewUrl && formData.title && formData.location) {
      const newImage: UploadedImage = {
        id: Date.now().toString(),
        url: previewUrl,
        title: formData.title,
        location: formData.location,
        date: new Date().toLocaleDateString("de-DE"),
      };
      setUploadedImages([newImage, ...uploadedImages]);
      setFormData({ title: "", location: "" });
      setPreviewUrl("");
      setShowUploadForm(false);
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 5000);
    }
  };

  const handleDelete = (id: string) => {
    setUploadedImages(uploadedImages.filter((img) => img.id !== id));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#176CA1] to-[#43AA8B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Gemeinschaft</h1>
          <p className="text-xl max-w-3xl">
            Entdecke nachhaltige Aktivitäten in deiner Region und teile deine Bergabenteuer mit der Community
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Interactive Map Placeholder */}
        <section className="mb-16">
          <h2 className="text-3xl mb-6">Interaktive Karte</h2>
          <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-dashed border-gray-300">
            <div className="flex flex-col items-center justify-center py-20">
              <MapPin className="w-16 h-16 text-gray-400 mb-4" />
              <h3 className="text-2xl text-gray-600 mb-2">Interaktive Karte</h3>
              <p className="text-gray-500 text-center max-w-md mb-6">
                Hier wird eine interaktive Karte angezeigt mit:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl">
                <div className="bg-[#43AA8B]/10 p-4 rounded-lg text-center">
                  <div className="w-12 h-12 bg-[#43AA8B]/30 rounded-full flex items-center justify-center mx-auto mb-2">
                    <HomeIcon className="w-6 h-6 text-[#254441]" />
                  </div>
                  <p className="text-sm font-medium">Försterhäuser</p>
                </div>
                <div className="bg-[#176CA1]/10 p-4 rounded-lg text-center">
                  <div className="w-12 h-12 bg-[#176CA1]/30 rounded-full flex items-center justify-center mx-auto mb-2">
                    <MapPin className="w-6 h-6 text-[#176CA1]" />
                  </div>
                  <p className="text-sm font-medium">Nachhaltige Aktivitäten</p>
                </div>
                <div className="bg-[#E16A66]/10 p-4 rounded-lg text-center">
                  <div className="w-12 h-12 bg-[#E16A66]/30 rounded-full flex items-center justify-center mx-auto mb-2">
                    <MapPin className="w-6 h-6 text-[#E16A66]" />
                  </div>
                  <p className="text-sm font-medium">Lokale Unterkünfte</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Image Upload Section */}
        <section>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-3xl">Community Galerie</h2>
            <button
              onClick={() => setShowUploadForm(!showUploadForm)}
              className="bg-[#176CA1] text-white px-6 py-3 rounded-lg hover:bg-[#43AA8B] active:bg-[#254441] transition-all hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Upload className="w-5 h-5" />
              Bild hochladen
            </button>
          </div>

          {/* Success Message */}
          {showSuccessMessage && (
            <div className="mb-6 bg-[#43AA8B]/20 border border-[#43AA8B] rounded-lg p-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-[#43AA8B] flex-shrink-0" />
              <p className="text-[#254441]">Dein Bild wurde erfolgreich hochgeladen! 📸</p>
            </div>
          )}

          {/* Upload Form */}
          {showUploadForm && (
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl">Dein Bergabenteuer teilen</h3>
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
                    Bild auswählen
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-[#43AA8B]/20 file:text-[#254441] hover:file:bg-[#43AA8B]/30"
                    required
                  />
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt="Vorschau"
                      className="mt-4 w-full h-64 object-cover rounded-lg"
                    />
                  )}
                </div>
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
                    placeholder="z.B. Sonnenaufgang am Gipfel"
                    required
                  />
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
                <button
                  type="submit"
                  className="w-full bg-[#176CA1] text-white py-3 rounded-lg hover:bg-[#43AA8B] active:bg-[#254441] transition-all hover:shadow-lg transform hover:-translate-y-0.5 font-medium"
                >
                  Veröffentlichen
                </button>
              </form>
            </div>
          )}

          {/* Search/Filter */}
          {uploadedImages.length > 0 && (
            <div className="mb-6">
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Nach Ort oder Titel filtern..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#176CA1] focus:border-transparent"
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {filteredImages.length} {filteredImages.length === 1 ? "Bild" : "Bilder"} angezeigt
              </p>
            </div>
          )}

          {/* Image Gallery */}
          {uploadedImages.length > 0 ? (
            filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="relative h-64">
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => handleDelete(image.id)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all hover:scale-110 shadow-md"
                      aria-label="Bild löschen"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-medium mb-2">{image.title}</h3>
                    <div className="flex items-center text-gray-600 text-sm mb-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {image.location}
                    </div>
                    <p className="text-gray-500 text-sm">{image.date}</p>
                  </div>
                </div>
              ))}
            </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Keine Bilder entsprechen deinem Filter</p>
              </div>
            )
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-xl">
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">
                Noch keine Bilder hochgeladen
              </p>
              <p className="text-gray-500 mt-2">
                Sei der Erste und teile dein Bergabenteuer!
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}