import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Search, Coffee, Utensils, Pizza, IceCream } from "lucide-react";
import { menuCategories, menuItems } from "@/data/menuData";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import Media from "@/components/kit/Media";
import JoesHeader from "@/components/kit/JoesHeader";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
  exit: { opacity: 0 },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function MenuSection() {
  const { lang, t } = useLanguage();
  const { addToCart } = useCart();

  const [activeCategory, setActiveCategory] = useState<string>("beverages");
  const [filterDiet, setFilterDiet] = useState<"all" | "veg" | "non-veg">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const getCategoryIcon = (catId: string) => {
    switch (catId) {
      case "beverages":
        return <Coffee className="w-4 h-4" />;
      case "snacks":
        return <Pizza className="w-4 h-4" />;
      case "main":
        return <Utensils className="w-4 h-4" />;
      case "desserts":
        return <IceCream className="w-4 h-4" />;
      default:
        return <Utensils className="w-4 h-4" />;
    }
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = item.category === activeCategory;
    const matchesDiet =
      filterDiet === "all"
        ? true
        : filterDiet === "veg"
        ? item.isVeg
        : !item.isVeg;

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      item.nameEn.toLowerCase().includes(query) ||
      item.nameHi.toLowerCase().includes(query) ||
      item.descEn.toLowerCase().includes(query);

    return matchesCategory && matchesDiet && matchesSearch;
  });

  return (
    <section id="menu" className="py-20 bg-background relative">
      <div className="w-[var(--container)] mx-auto px-4 space-y-10">
        {/* Joes Header */}
        <JoesHeader
          tag={t("Delicious Offerings", "स्वादिष्ट पेशकश")}
          title={t("Explore Our Fresh Menu", "हमारा ताज़ा मेनू देखें")}
          description={t(
            "Made fresh with top-quality ingredients. Select your category, filter your favorites, and order directly on WhatsApp!",
            "उत्कृष्ट सामग्री से ताज़ा तैयार। अपनी श्रेणी चुनें, अपने पसंदीदा आइटम कार्ट में जोड़ें और सीधे व्हाट्सएप पर ऑर्डर करें!"
          )}
        />

        {/* Category Tabs (Reference Filter Pills Style) */}
        <AppearOnScroll variant="slide-up">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {menuCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "btn-primary scale-105 shadow-md"
                      : "card text-[#3B2314] hover:bg-[#FDEBD0] border border-[#F5D6B3]"
                  }`}
                >
                  {getCategoryIcon(cat.id)}
                  <span>{t(cat.nameEn, cat.nameHi)}</span>
                </button>
              );
            })}
          </div>
        </AppearOnScroll>

        {/* Search & Dietary Filters Box */}
        <AppearOnScroll variant="fade">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 card p-4 rounded-2xl border border-[#F5D6B3]">
            {/* Search Box */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={t("Search filter coffee, dosa, idli, burger...", "सर्च करें फ़िल्टर कॉफ़ी, डोसा, इडली, बर्गर...")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white text-xs text-[#3B2314] border border-[#F5D6B3] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
              />
            </div>

            {/* Diet Filter Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilterDiet("all")}
                className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  filterDiet === "all"
                    ? "bg-[#3B2314] text-white"
                    : "bg-white text-[#3B2314] border border-[#F5D6B3]"
                }`}
              >
                {t("All", "सभी")}
              </button>

              <button
                onClick={() => setFilterDiet("veg")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  filterDiet === "veg"
                    ? "bg-emerald-700 text-white"
                    : "bg-white text-emerald-800 border border-emerald-300"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{t("Pure Veg", "शुद्ध शाकाहारी")}</span>
              </button>

              <button
                onClick={() => setFilterDiet("non-veg")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  filterDiet === "non-veg"
                    ? "bg-rose-700 text-white"
                    : "bg-white text-rose-800 border border-rose-300"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span>{t("Non-Veg", "मांसाहारी")}</span>
              </button>
            </div>
          </div>
        </AppearOnScroll>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 text-[#6B4E3D]">
            <p className="text-base font-semibold">
              {t("No items found matching your criteria.", "आपके चयन के अनुसार कोई आइटम नहीं मिला।")}
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + filterDiet + searchQuery}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredItems.map((item) => (
                <motion.div key={item.id} variants={itemVariants}>
                  <div className="card rounded-2xl overflow-hidden border border-[#F5D6B3] p-2 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
                    {/* Media Frame */}
                    <div className="relative h-48 rounded-xl overflow-hidden bg-white/50">
                      <Media
                        src={item.imageSrc}
                        alt={item.nameEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Veg Indicator Badge */}
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md p-1 px-2 rounded-md border border-gray-200 shadow-xs flex items-center gap-1.5">
                        <div
                          className={`w-3 h-3 border flex items-center justify-center ${
                            item.isVeg ? "border-emerald-600" : "border-rose-600"
                          }`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${
                              item.isVeg ? "bg-emerald-600" : "bg-rose-600"
                            }`}
                          />
                        </div>
                        <span className="text-[10px] font-bold uppercase text-[#3B2314]">
                          {item.isVeg ? t("Veg", "वेज") : t("Non-Veg", "नॉन-वेज")}
                        </span>
                      </div>

                      {/* Reference Style Price Chip Overlay */}
                      <div className="absolute bottom-2 right-2 rounded-full px-3 py-1 text-center bg-white text-black font-bold text-xs shadow-md border border-gray-200">
                        ₹{item.price}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-base text-[#3B2314] leading-snug">
                          {lang === "hi" ? item.nameHi : item.nameEn}
                        </h3>
                        <p className="text-xs text-[#6B4E3D] mt-1 line-clamp-2">
                          {lang === "hi" ? item.descHi : item.descEn}
                        </p>
                      </div>

                      {/* Add to Cart CTA */}
                      <button
                        onClick={() => addToCart(item)}
                        className="w-full btn-primary !min-h-[2.75rem] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>{t("Add to Cart", "कार्ट में जोड़ें")}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
