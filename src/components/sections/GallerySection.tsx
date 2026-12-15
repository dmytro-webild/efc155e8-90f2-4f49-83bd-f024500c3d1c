import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Media from "@/components/kit/Media";
import JoesHeader from "@/components/kit/JoesHeader";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export default function GallerySection() {
  const { lang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState<"all" | "food" | "ambiance" | "drinks">("all");

  const galleryItems = [
    {
      id: 1,
      category: "food",
      titleEn: "Cheesy Gourmet Burger",
      titleHi: "चीज़ी बर्गर",
      imageSrc: "https://img.b2bpic.net/free-photo/high-protein-meal-burgers-close-up-detail_23-2149098867.jpg",
    },
    {
      id: 2,
      category: "drinks",
      titleEn: "Fresh Latte Art Cappuccino",
      titleHi: "कैपुचीनो कॉफ़ी",
      imageSrc: "https://img.b2bpic.net/free-photo/family-having-indian-food_53876-40943.jpg",
    },
    {
      id: 3,
      category: "ambiance",
      titleEn: "Warm Cafe Seating & Lighting",
      titleHi: "कैफे का माहौल",
      imageSrc: "https://img.b2bpic.net/free-photo/retro-theatre-scene-celebrate-world-theatre-day_23-2151211472.jpg",
    },
    {
      id: 4,
      category: "food",
      titleEn: "Hot Steamed Momos & Red Chutney",
      titleHi: "स्टीम्ड मोमोज",
      imageSrc: "https://img.b2bpic.net/free-photo/restaurant-hall-with-bright-color-sitting-furniturs-panoramic-windows_114579-1521.jpg",
    },
    {
      id: 5,
      category: "food",
      titleEn: "Paneer Butter Masala Feast",
      titleHi: "पनीर बटर मसाला",
      imageSrc: "https://img.b2bpic.net/free-photo/indian-delicious-roti-assortment_23-2149073338.jpg",
    },
    {
      id: 6,
      category: "drinks",
      titleEn: "Iced Cold Coffee & Whip",
      titleHi: "कोल्ड कॉफ़ी",
      imageSrc: "https://img.b2bpic.net/free-photo/woman-working-as-professional-chef_23-2151864198.jpg",
    },
    {
      id: 7,
      category: "ambiance",
      titleEn: "Outdoor Terrace Dining",
      titleHi: "आरामदायक बैठक",
      imageSrc: "https://img.b2bpic.net/free-photo/tea-time-cafe_1098-14163.jpg",
    },
    {
      id: 8,
      category: "food",
      titleEn: "Sizzling Brownie & Ice Cream",
      titleHi: "सिज़लिंग ब्राउनी",
      imageSrc: "https://img.b2bpic.net/free-photo/photorealistic-timber-house-interior-with-wooden-decor-furnishings_23-2151263620.jpg",
    },
  ];

  const filtered = galleryItems.filter(
    (item) => activeTab === "all" || item.category === activeTab
  );

  return (
    <section id="gallery" className="py-20 bg-background relative">
      <div className="w-[var(--container)] mx-auto px-4 space-y-10">
        {/* Joes Header */}
        <JoesHeader
          tag={t("Visual Highlights", "फोटो गैलरी")}
          title={t("S.M. Cafe Photo Gallery", "एस.एम. कैफे की झलकियां")}
          description={t(
            "Take a peak into our mouth-watering dishes, fresh beverages, and cozy cafe atmosphere.",
            "हमारे लज़ीज़ व्यंजनों, ताज़ा पेय पदार्थों और सुकून भरे कैफ़े माहौल की कुछ खास तस्वीरें।"
          )}
        />

        {/* Filter Tabs */}
        <AppearOnScroll variant="slide-up">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === "all"
                  ? "btn-primary shadow-md"
                  : "card text-[#3B2314] border border-[#F5D6B3] hover:bg-[#FDEBD0]"
              }`}
            >
              {t("All Photos", "सभी फ़ोटो")}
            </button>
            <button
              onClick={() => setActiveTab("food")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === "food"
                  ? "btn-primary shadow-md"
                  : "card text-[#3B2314] border border-[#F5D6B3] hover:bg-[#FDEBD0]"
              }`}
            >
              {t("Delicious Food", "व्यंजन")}
            </button>
            <button
              onClick={() => setActiveTab("drinks")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === "drinks"
                  ? "btn-primary shadow-md"
                  : "card text-[#3B2314] border border-[#F5D6B3] hover:bg-[#FDEBD0]"
              }`}
            >
              {t("Coffee & Drinks", "कॉफ़ी एवं पेय")}
            </button>
            <button
              onClick={() => setActiveTab("ambiance")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === "ambiance"
                  ? "btn-primary shadow-md"
                  : "card text-[#3B2314] border border-[#F5D6B3] hover:bg-[#FDEBD0]"
              }`}
            >
              {t("Cafe Ambiance", "माहौल")}
            </button>
          </div>
        </AppearOnScroll>

        {/* Photos Grid (Reference Glass Card Framing) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item, idx) => (
            <AppearOnScroll key={item.id} variant="slide-up" delay={idx * 0.05}>
              <div className="group relative card p-2 rounded-2xl overflow-hidden shadow-md h-64 cursor-pointer">
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <Media
                    src={item.imageSrc}
                    alt={item.titleEn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Reference Style Label Chip */}
                  <div className="absolute inset-x-2 bottom-2 card rounded-xl p-2.5 bg-background/90 backdrop-blur-md opacity-90 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] uppercase font-bold text-[#E8751A] tracking-wider block">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-xs text-[#3B2314] truncate mt-0.5">
                      {lang === "hi" ? item.titleHi : item.titleEn}
                    </h3>
                  </div>
                </div>
              </div>
            </AppearOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
