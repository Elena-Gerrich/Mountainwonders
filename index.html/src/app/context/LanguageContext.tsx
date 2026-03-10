import { createContext, useContext, useState, ReactNode } from "react";

type Language = "de" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("de");

  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

const translations = {
  de: {
    nav: {
      home: "Startseite",
      sustainability: "Nachhaltigkeit",
      tips: "Tipps",
      community: "Gemeinschaft",
      skipToContent: "Zum Hauptinhalt springen"
    },
    hero: {
      title: "Nachhaltiger Bergtourismus",
      subtitle: "Die Alpen schützen und gleichzeitig erleben"
    },
    home: {
      whatIsTitle: "Was ist nachhaltiger Bergtourismus?",
      whatIsParagraph1: "Nachhaltiger Bergtourismus bedeutet, die einzigartige Schönheit der Bergwelt zu genießen, ohne sie für zukünftige Generationen zu gefährden. Es geht darum, die empfindlichen alpinen Ökosysteme zu schützen, lokale Gemeinschaften zu unterstützen und unseren ökologischen Fußabdruck zu minimieren.",
      whatIsParagraph2: "Die Alpen sind Heimat für tausende Tier- und Pflanzenarten, viele davon endemisch und gefährdet. Der Klimawandel und zunehmender Tourismus stellen diese fragilen Ökosysteme vor große Herausforderungen. Durch bewusste Entscheidungen können wir alle dazu beitragen, diese wertvolle Naturlandschaft zu bewahren.",
      principlesTitle: "Prinzipien des nachhaltigen Bergtourismus",
      principle1Title: "Hinterlasse keine Spuren",
      principle1Desc: "Bleibe auf markierten Wegen, nimm deinen Müll mit und respektiere die Natur. Jeder Schritt abseits der Wege kann empfindliche Pflanzen zerstören.",
      principle2Title: "Reduziere, Wiederverwende, Recycle",
      principle2Desc: "Minimiere Abfall durch wiederverwendbare Flaschen und Behälter. Trenne deinen Müll und entsorge ihn ordnungsgemäß.",
      principle3Title: "Unterstütze lokale Wirtschaft",
      principle3Desc: "Übernachte in lokalen Unterkünften, kaufe regionale Produkte und nutze lokale Dienstleistungen. So bleibt der Tourismus der Gemeinschaft zugute.",
      principle4Title: "Respektiere die Tierwelt",
      principle4Desc: "Halte Abstand zu Wildtieren, füttere sie nicht und sei besonders vorsichtig während der Brut- und Aufzuchtzeiten.",
      principle5Title: "Reise klimafreundlich",
      principle5Desc: "Nutze öffentliche Verkehrsmittel, bilde Fahrgemeinschaften oder kombiniere mehrere Aktivitäten in einer Region.",
      principle6Title: "Bilde dich weiter",
      principle6Desc: "Lerne über die lokale Flora und Fauna. Je mehr du verstehst, desto besser kannst du die Natur schützen.",
      ctaTitle: "Gemeinsam für die Berge",
      ctaDescription: "Jeder kann einen Unterschied machen. Ob du ein erfahrener Bergsteiger bist oder gerade erst anfängst – deine Entscheidungen zählen. Teile dein Wissen mit anderen und inspiriere sie zu verantwortungsvollem Verhalten in den Bergen.",
      ctaButton1: "🌱 Beginne deine nachhaltige Reise",
      ctaButton2: "💚 Werde Teil der Bewegung"
    },
    sustainability: {
      title: "Nachhaltigkeit in den Bergen",
      subtitle: "Entdecke, wie du die Bergwelt genießen kannst, ohne die Umwelt zu belasten",
      skiTitle: "Ski-Tourismus",
      hikingTitle: "Wander-Tourismus",
      transportTitle: "Personenverkehr",
      wildlifeTitle: "Tierwelt",
      skiHeading: "Nachhaltiger Ski-Tourismus",
      skiDescription: "Der Wintersport kann umweltfreundlich gestaltet werden, wenn wir bewusste Entscheidungen treffen. Skigebiete mit Umweltzertifizierungen bevorzugen, auf künstliche Beschneiung verzichten und Skitouren statt Liftfahrten wählen sind wichtige Schritte.",
      skiPoint1: "Nutze öffentliche Verkehrsmittel oder Skibuslinien",
      skiPoint2: "Wähle kleinere, lokale Skigebiete statt Mega-Resorts",
      skiPoint3: "Respektiere Wildruhezonen und Sperrgebiete",
      skiPoint4: "Vermeide Heliskiing - es stört Wildtiere erheblich",
      hikingHeading: "Nachhaltiger Wander-Tourismus",
      hikingDescription: "Wandern ist eine der umweltfreundlichsten Arten, die Berge zu erkunden. Dennoch können wir durch unser Verhalten einen großen Unterschied machen und die Natur für künftige Generationen bewahren.",
      hikingPoint1: "Bleibe immer auf markierten Wanderwegen",
      hikingPoint2: "Nimm all deinen Müll wieder mit - auch biologisch abbaubare Abfälle",
      hikingPoint3: "Vermeide Stoßzeiten und überfüllte Routen",
      hikingPoint4: "Zelten nur an ausgewiesenen Plätzen",
      hikingPoint5: "Keine Blumen pflücken oder Steine mitnehmen",
      transportHeading: "Nachhaltiger Personenverkehr",
      transportDescription: "Die Anreise macht oft den größten Teil unseres CO₂-Fußabdrucks aus. Öffentliche Verkehrsmittel sind nicht nur umweltfreundlicher, sondern oft auch stressfreier und günstiger.",
      transportPoint1: "Zug statt Auto: bis zu 90% weniger CO₂-Emissionen",
      transportPoint2: "Nutze Bergbahn-Kombitickets mit öffentlichen Verkehrsmitteln",
      transportPoint3: "Bikesharing und E-Bikes für die letzte Meile",
      transportPoint4: "Fahrgemeinschaften organisieren, wenn Auto unvermeidbar ist",
      transportPoint5: "Vor Ort zu Fuß oder mit lokalen Buslinien unterwegs sein",
      wildlifeHeading: "Schutz der Tierwelt",
      wildlifeDescription: "Die alpine Tierwelt ist besonders empfindlich. Viele Tiere leben am Rande ihrer Existenz und können durch menschliche Störungen erheblichen Schaden nehmen. Im Winter bedeutet jede Flucht Energieverlust, der überlebenswichtig sein kann.",
      wildlifePoint1: "Halte mindestens 50 Meter Abstand zu Wildtieren",
      wildlifePoint2: "Füttere niemals Wildtiere - sie werden abhängig und krank",
      wildlifePoint3: "Respektiere Wildruhezonen, besonders im Winter",
      wildlifePoint4: "Führe Hunde an der Leine, insbesondere während der Brutzeit",
      wildlifePoint5: "Vermeide Lärm und plötzliche Bewegungen in der Natur",
      wildlifePoint6: "Beobachte mit Fernglas statt nah heranzugehen",
      summaryTitle: "Zusammenfassung",
      summaryText: "Nachhaltiger Bergtourismus bedeutet, bewusste Entscheidungen zu treffen - von der Anreise über die Wahl der Aktivitäten bis hin zum Verhalten vor Ort. Jede einzelne Handlung zählt. Gemeinsam können wir sicherstellen, dass die Schönheit der Berge für zukünftige Generationen erhalten bleibt. Die Natur gibt uns so viel - es ist unsere Verantwortung, sie zu schützen.",
      scrollToTop: "Nach oben scrollen"
    },
    tips: {
      title: "Lokale Tipps & Aktivitäten",
      subtitle: "Entdecke nachhaltige Aktivitäten, Unterkünfte und Erlebnisse in den Alpen",
      whyLocalTitle: "Warum lokale Aktivitäten?",
      whyLocalPara1: "Lokale Aktivitäten und Betriebe unterstützen die regionale Wirtschaft und tragen dazu bei, dass Tourismus der Gemeinschaft zugutekommt. Sie bieten oft authentischere Erlebnisse und haben meist einen kleineren ökologischen Fußabdruck.",
      whyLocalPara2: "Alle hier aufgeführten Tipps wurden nach Nachhaltigkeitskriterien ausgewählt und von unserer Community empfohlen.",
      successMessage: "Dein Tipp wurde erfolgreich veröffentlicht! 🎉",
      searchPlaceholder: "Suche nach Aktivitäten, Orten oder Beschreibungen...",
      category: "Kategorie",
      allCategories: "Alle Kategorien",
      hiking: "Wandern",
      accommodation: "Unterkünfte",
      restaurants: "Restaurants",
      activities: "Aktivitäten",
      learnMore: "Mehr erfahren",
      noResults: "Keine Tipps gefunden",
      noResultsDesc: "Versuche einen anderen Suchbegriff oder Filter",
      highlights: "Highlights:",
      ctaTitle: "Hast du einen Tipp?",
      ctaDescription: "Kennst du einen nachhaltigen Betrieb oder eine tolle Aktivität, die hier fehlt? Teile deine Empfehlung mit der Community!",
      ctaButton: "Tipp einreichen",
      formTitle: "Deinen Tipp teilen",
      formTitleLabel: "Titel",
      formTitlePlaceholder: "z.B. Bergtour zum Gipfel",
      formCategory: "Kategorie",
      formLocation: "Ort",
      formLocationPlaceholder: "z.B. Zugspitze, Bayern",
      formDescription: "Beschreibung",
      formDescriptionPlaceholder: "Beschreibe die Aktivität oder den Ort...",
      formHighlights: "Highlights (optional)",
      formHighlight1: "Highlight 1",
      formHighlight2: "Highlight 2",
      formHighlight3: "Highlight 3",
      formSubmit: "Publish tip",
      userSubmittedTitle: "User Submitted",
      userSubmittedSubtitle: "These tips were shared by the community"
    },
    community: {
      title: "Gemeinschaft",
      subtitle: "Entdecke nachhaltige Aktivitäten in deiner Region und teile deine Bergabenteuer mit der Community",
      mapTitle: "Interaktive Karte",
      mapDescription: "Hier wird eine interaktive Karte angezeigt mit:",
      mapItem1: "Försterhäuser",
      mapItem2: "Nachhaltige Aktivitäten",
      mapItem3: "Lokale Unterkünfte",
      galleryTitle: "Community Galerie",
      uploadButton: "Bild hochladen",
      successMessage: "Dein Bild wurde erfolgreich hochgeladen! 📸",
      formTitle: "Dein Bergabenteuer teilen",
      formImage: "Bild auswählen",
      formPreview: "Vorschau",
      formTitle2: "Titel",
      formTitlePlaceholder: "z.B. Sonnenaufgang am Gipfel",
      formLocation: "Ort",
      formLocationPlaceholder: "z.B. Zugspitze, Bayern",
      formSubmit: "Veröffentlichen",
      filterPlaceholder: "Nach Ort oder Titel filtern...",
      imagesShown: "Bilder angezeigt",
      imageShown: "Bild angezeigt",
      noImages: "Noch keine Bilder hochgeladen",
      noImagesDesc: "Sei der Erste und teile dein Bergabenteuer!",
      noFilterResults: "Keine Bilder entsprechen deinem Filter",
      deleteImage: "Bild löschen"
    }
  },
  en: {
    nav: {
      home: "Home",
      sustainability: "Sustainability",
      tips: "Tips",
      community: "Community",
      skipToContent: "Skip to main content"
    },
    hero: {
      title: "Sustainable Mountain Tourism",
      subtitle: "Protecting and experiencing the Alps at the same time"
    },
    home: {
      whatIsTitle: "What is sustainable mountain tourism?",
      whatIsParagraph1: "Sustainable mountain tourism means enjoying the unique beauty of the mountain world without endangering it for future generations. It's about protecting sensitive alpine ecosystems, supporting local communities, and minimizing our ecological footprint.",
      whatIsParagraph2: "The Alps are home to thousands of animal and plant species, many of them endemic and endangered. Climate change and increasing tourism pose major challenges to these fragile ecosystems. Through conscious decisions, we can all contribute to preserving this valuable natural landscape.",
      principlesTitle: "Principles of sustainable mountain tourism",
      principle1Title: "Leave no trace",
      principle1Desc: "Stay on marked trails, take your trash with you, and respect nature. Every step off the path can destroy sensitive plants.",
      principle2Title: "Reduce, Reuse, Recycle",
      principle2Desc: "Minimize waste through reusable bottles and containers. Separate your trash and dispose of it properly.",
      principle3Title: "Support local economy",
      principle3Desc: "Stay in local accommodations, buy regional products, and use local services. This way tourism benefits the community.",
      principle4Title: "Respect wildlife",
      principle4Desc: "Keep distance from wild animals, don't feed them, and be especially careful during breeding and rearing seasons.",
      principle5Title: "Travel climate-friendly",
      principle5Desc: "Use public transportation, form carpools, or combine multiple activities in one region.",
      principle6Title: "Educate yourself",
      principle6Desc: "Learn about local flora and fauna. The more you understand, the better you can protect nature.",
      ctaTitle: "Together for the mountains",
      ctaDescription: "Everyone can make a difference. Whether you're an experienced mountaineer or just starting out – your decisions matter. Share your knowledge with others and inspire them to behave responsibly in the mountains.",
      ctaButton1: "🌱 Start your sustainable journey",
      ctaButton2: "💚 Join the movement"
    },
    sustainability: {
      title: "Sustainability in the Mountains",
      subtitle: "Discover how to enjoy the mountain world without harming the environment",
      skiTitle: "Ski Tourism",
      hikingTitle: "Hiking Tourism",
      transportTitle: "Transportation",
      wildlifeTitle: "Wildlife",
      skiHeading: "Sustainable Ski Tourism",
      skiDescription: "Winter sports can be made environmentally friendly when we make conscious decisions. Preferring ski resorts with environmental certifications, avoiding artificial snow-making, and choosing ski tours instead of lift rides are important steps.",
      skiPoint1: "Use public transportation or ski bus services",
      skiPoint2: "Choose smaller, local ski areas instead of mega-resorts",
      skiPoint3: "Respect wildlife rest zones and restricted areas",
      skiPoint4: "Avoid heli-skiing - it significantly disturbs wildlife",
      hikingHeading: "Sustainable Hiking Tourism",
      hikingDescription: "Hiking is one of the most environmentally friendly ways to explore the mountains. Nevertheless, we can make a big difference through our behavior and preserve nature for future generations.",
      hikingPoint1: "Always stay on marked hiking trails",
      hikingPoint2: "Take all your trash with you - even biodegradable waste",
      hikingPoint3: "Avoid peak times and crowded routes",
      hikingPoint4: "Camp only at designated sites",
      hikingPoint5: "Don't pick flowers or take stones",
      transportHeading: "Sustainable Transportation",
      transportDescription: "Travel often makes up the largest part of our CO₂ footprint. Public transportation is not only more environmentally friendly, but often also less stressful and cheaper.",
      transportPoint1: "Train instead of car: up to 90% less CO₂ emissions",
      transportPoint2: "Use mountain railway combo tickets with public transport",
      transportPoint3: "Bike sharing and e-bikes for the last mile",
      transportPoint4: "Organize carpools when car is unavoidable",
      transportPoint5: "Travel on foot or with local bus lines locally",
      wildlifeHeading: "Wildlife Protection",
      wildlifeDescription: "Alpine wildlife is particularly sensitive. Many animals live on the edge of existence and can suffer considerable damage from human disturbances. In winter, every escape means energy loss that can be vital.",
      wildlifePoint1: "Keep at least 50 meters distance from wildlife",
      wildlifePoint2: "Never feed wildlife - they become dependent and sick",
      wildlifePoint3: "Respect wildlife rest zones, especially in winter",
      wildlifePoint4: "Keep dogs on leash, especially during breeding season",
      wildlifePoint5: "Avoid noise and sudden movements in nature",
      wildlifePoint6: "Observe with binoculars instead of approaching",
      summaryTitle: "Summary",
      summaryText: "Sustainable mountain tourism means making conscious decisions - from travel to choice of activities to behavior on site. Every single action counts. Together we can ensure that the beauty of the mountains is preserved for future generations. Nature gives us so much - it is our responsibility to protect it.",
      scrollToTop: "Scroll to top"
    },
    tips: {
      title: "Local Tips & Activities",
      subtitle: "Discover sustainable activities, accommodations, and experiences in the Alps",
      whyLocalTitle: "Why local activities?",
      whyLocalPara1: "Local activities and businesses support the regional economy and help ensure that tourism benefits the community. They often offer more authentic experiences and usually have a smaller ecological footprint.",
      whyLocalPara2: "All tips listed here have been selected according to sustainability criteria and recommended by our community.",
      successMessage: "Your tip has been successfully published! 🎉",
      searchPlaceholder: "Search for activities, places or descriptions...",
      category: "Category",
      allCategories: "All Categories",
      hiking: "Hiking",
      accommodation: "Accommodation",
      restaurants: "Restaurants",
      activities: "Activities",
      learnMore: "Learn more",
      noResults: "No tips found",
      noResultsDesc: "Try a different search term or filter",
      highlights: "Highlights:",
      ctaTitle: "Have a tip?",
      ctaDescription: "Do you know a sustainable business or great activity that's missing here? Share your recommendation with the community!",
      ctaButton: "Submit tip",
      formTitle: "Share your tip",
      formTitleLabel: "Title",
      formTitlePlaceholder: "e.g. Mountain tour to the summit",
      formCategory: "Category",
      formLocation: "Location",
      formLocationPlaceholder: "e.g. Zugspitze, Bavaria",
      formDescription: "Description",
      formDescriptionPlaceholder: "Describe the activity or location...",
      formHighlights: "Highlights (optional)",
      formHighlight1: "Highlight 1",
      formHighlight2: "Highlight 2",
      formHighlight3: "Highlight 3",
      formSubmit: "Publish tip"
    },
    community: {
      title: "Community",
      subtitle: "Discover sustainable activities in your region and share your mountain adventures with the community",
      mapTitle: "Interactive Map",
      mapDescription: "An interactive map will be displayed here with:",
      mapItem1: "Ranger Stations",
      mapItem2: "Sustainable Activities",
      mapItem3: "Local Accommodations",
      galleryTitle: "Community Gallery",
      uploadButton: "Upload image",
      successMessage: "Your image has been successfully uploaded! 📸",
      formTitle: "Share your mountain adventure",
      formImage: "Select image",
      formPreview: "Preview",
      formTitle2: "Title",
      formTitlePlaceholder: "e.g. Sunrise at the summit",
      formLocation: "Location",
      formLocationPlaceholder: "e.g. Zugspitze, Bavaria",
      formSubmit: "Publish",
      filterPlaceholder: "Filter by location or title...",
      imagesShown: "images shown",
      imageShown: "image shown",
      noImages: "No images uploaded yet",
      noImagesDesc: "Be the first and share your mountain adventure!",
      noFilterResults: "No images match your filter",
      deleteImage: "Delete image"
    }
  }
};