import React, { createContext, useContext, useState } from "react";

type Lang = "en" | "ta";

const translations = {
  en: {
    nav: { home: "Home", story: "Our Story", marketplace: "Marketplace", cart: "Cart", admin: "Admin", login: "Login" },
    hero: { title: "Pure Harvest. Honest Farming. Better Food.", subtitle: "Premium paddy grown on 300 acres of fertile farmland.", cta: "Explore Our Farm" },
    timeline: {
      title: "Experience the cultivation process from seed to harvest",
      steps: [
        { title: "Land Preparation", desc: "Our 300-acre farmland is carefully plowed and leveled using modern equipment ensuring optimal soil conditions." },
        { title: "Seed Planting", desc: "Premium quality seeds are planted with precision giving each plant enough space to grow." },
        { title: "Irrigation", desc: "Advanced irrigation systems ensure consistent water supply through all growth stages." },
        { title: "Harvesting", desc: "Crops are harvested using modern and traditional techniques." },
      ],
    },
    market: {
      title: "Marketplace",
      subtitle: "Fresh harvest available for immediate delivery",
      addToCart: "Add to Cart",
      buyNow: "Buy Now",
      grade: "Grade",
      available: "Available",
    },
    serve: {
      title: "Who We Serve",
      cards: [
        { title: "Retail Buyers", items: ["Small quantities for home or local use", "Minimum order: 1 Quintal", "Home delivery available"] },
        { title: "Bulk Buyers", items: ["Wholesalers and distributors", "Minimum order: 10 Tons", "Competitive pricing"] },
        { title: "Rice Mills", items: ["Industrial buyers requiring consistent supply", "Contract farming available", "Bulk discounts"] },
      ],
    },
    why: {
      title: "Why Choose Our Farm",
      cards: [
        { icon: "🌾", title: "300 Acres", desc: "Expansive farmland ensuring large scale production" },
        { icon: "💧", title: "Modern Irrigation", desc: "Advanced water management systems" },
        { icon: "🌱", title: "Rich Soil", desc: "Organic farming practices with healthy soil composition" },
        { icon: "📦", title: "Bulk Supply", desc: "Capability to supply large orders to mills and wholesalers" },
      ],
    },
    footer: {
      about: "About Green Harvest",
      aboutText: "Green Harvest connects farmers directly with buyers, delivering premium paddy from 300 acres of fertile farmland.",
      contact: "Contact",
      support: "Farmer Support",
      social: "Follow Us",
      copyright: "© 2026 Green Harvest. All rights reserved.",
    },
    cart: {
      title: "Your Cart",
      empty: "Your cart is empty",
      total: "Total",
      checkout: "Proceed to Checkout",
      remove: "Remove",
      quintal: "Quintal",
    },
  },
  ta: {
    nav: { home: "முகப்பு", story: "எங்கள் கதை", marketplace: "சந்தை", cart: "கூடை", admin: "நிர்வாகி", login: "உள்நுழைவு" },
    hero: { title: "எங்கள் வயல்களிலிருந்து உங்கள் மேசைக்கு", subtitle: "300 ஏக்கர் வளமான விவசாய நிலத்தில் வளர்க்கப்படும் உயர்தர நெல்.", cta: "எங்கள் பண்ணையை ஆராயுங்கள்" },
    timeline: {
      title: "விதையிலிருந்து அறுவடை வரையிலான பயிர் செய்முறையை அனுபவியுங்கள்",
      steps: [
        { title: "நில தயாரிப்பு", desc: "எங்கள் 300 ஏக்கர் விவசாய நிலம் நவீன உபகரணங்களைப் பயன்படுத்தி கவனமாக உழப்பட்டு சமன் செய்யப்படுகிறது." },
        { title: "விதை நடவு", desc: "உயர்தர விதைகள் துல்லியமாக நடப்படுகின்றன, ஒவ்வொரு செடிக்கும் போதுமான இடம் கொடுக்கப்படுகிறது." },
        { title: "நீர்ப்பாசனம்", desc: "மேம்பட்ட நீர்ப்பாசன அமைப்புகள் அனைத்து வளர்ச்சி நிலைகளிலும் நிலையான நீர் வழங்கலை உறுதி செய்கின்றன." },
        { title: "அறுவடை", desc: "நவீன மற்றும் பாரம்பரிய நுட்பங்களைப் பயன்படுத்தி பயிர்கள் அறுவடை செய்யப்படுகின்றன." },
      ],
    },
    market: {
      title: "நெல் சந்தை",
      subtitle: "உடனடி டெலிவரிக்கு புதிய அறுவடை கிடைக்கிறது",
      addToCart: "கூடையில் சேர்",
      buyNow: "இப்போது வாங்கு",
      grade: "தரம்",
      available: "கிடைக்கும்",
    },
    serve: {
      title: "நாங்கள் யாருக்கு சேவை செய்கிறோம்",
      cards: [
        { title: "சில்லறை வாங்குபவர்கள்", items: ["வீட்டு அல்லது உள்ளூர் பயன்பாட்டிற்கான சிறிய அளவு", "குறைந்தபட்ச ஆர்டர்: 1 குவிண்டால்", "வீட்டு டெலிவரி கிடைக்கும்"] },
        { title: "மொத்த வாங்குபவர்கள்", items: ["மொத்த விற்பனையாளர்கள் மற்றும் விநியோகஸ்தர்கள்", "குறைந்தபட்ச ஆர்டர்: 10 டன்", "போட்டி விலை"] },
        { title: "அரிசி ஆலைகள்", items: ["நிலையான விநியோகம் தேவைப்படும் தொழில்துறை வாங்குபவர்கள்", "ஒப்பந்த விவசாயம் கிடைக்கும்", "மொத்த தள்ளுபடிகள்"] },
      ],
    },
    why: {
      title: "எங்கள் பண்ணையை ஏன் தேர்வு செய்ய வேண்டும்",
      cards: [
        { icon: "🌾", title: "300 ஏக்கர்", desc: "பெரிய அளவிலான உற்பத்தியை உறுதி செய்யும் விரிவான விவசாய நிலம்" },
        { icon: "💧", title: "நவீன நீர்ப்பாசனம்", desc: "மேம்பட்ட நீர் மேலாண்மை அமைப்புகள்" },
        { icon: "🌱", title: "வளமான மண்", desc: "ஆரோக்கியமான மண் கலவையுடன் இயற்கை விவசாய நடைமுறைகள்" },
        { icon: "📦", title: "மொத்த விநியோகம்", desc: "ஆலைகள் மற்றும் மொத்த விற்பனையாளர்களுக்கு பெரிய ஆர்டர்களை வழங்கும் திறன்" },
      ],
    },
    footer: {
      about: "கிரீன் ஹார்வெஸ்ட் பற்றி",
      aboutText: "கிரீன் ஹார்வெஸ்ட் விவசாயிகளை நேரடியாக வாங்குபவர்களுடன் இணைக்கிறது, 300 ஏக்கர் வளமான விவசாய நிலத்திலிருந்து உயர்தர நெல் வழங்குகிறது.",
      contact: "தொடர்பு",
      support: "விவசாயி ஆதரவு",
      social: "எங்களை பின்தொடரவும்",
      copyright: "© 2026 கிரீன் ஹார்வெஸ்ட். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    },
    cart: {
      title: "உங்கள் கூடை",
      empty: "உங்கள் கூடை காலியாக உள்ளது",
      total: "மொத்தம்",
      checkout: "செக்அவுட் செய்ய தொடரவும்",
      remove: "நீக்கு",
      quintal: "குவிண்டால்",
    },
  },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
