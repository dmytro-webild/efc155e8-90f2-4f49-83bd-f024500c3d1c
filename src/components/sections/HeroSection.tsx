import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Utensils, ShoppingBag, Clock, Sparkles, Truck, Calendar, PhoneCall } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import Media from "@/components/kit/Media";
import WordByWordReveal from "@/components/animation/WordByWordReveal";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export default function HeroSection() {
  const { t } = useLanguage();
  const { setIsCartOpen } = useCart();
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  const services = [
    {
      icon: Utensils,
      titleEn: "Dine-in Service",
      titleHi: "डाइन-इन सेवा",
      descEn: "Cozy & warm dining ambiance",
      descHi: "आरामदायक एवं शानदार माहौल",
    },
    {
      icon: ShoppingBag,
      titleEn: "Takeaway",
      titleHi: "टेकअवे सेवा",
      descEn: "Quick fresh meal packing",
      descHi: "ताजा भोजन तुरंत पैक कराएं",
    },
    {
      icon: Truck,
      titleEn: "Home Delivery",
      titleHi: "होम डिलीवरी",
      descEn: "Fast door delivery in Jaunpur",
      descHi: "जौनपुर में तेज होम डिलीवरी",
    },
    {
      icon: Sparkles,
      titleEn: "Online Ordering",
      titleHi: "ऑनलाइन ऑर्डर",
      descEn: "Direct WhatsApp order cart",
      descHi: "व्हाट्सएप द्वारा सीधा ऑर्डर",
    },
    {
      icon: Calendar,
      titleEn: "Table Booking",
      titleHi: "टेबल बुकिंग",
      descEn: "Reserve your spot in advance",
      descHi: "अपनी सीट पहले से सुरक्षित करें",
    },
  ];

  return (
    <section ref={heroRef} id="home" className="pt-28 pb-16 bg-background relative overflow-x-clip">
      {/* Aurora Ambient Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#FED7AA]/30 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Floating Product Cards (Reference Style) */}
      <motion.div
        style={{ y: leftCardY }}
        className="hidden xl:block absolute z-10 left-6 top-36 w-44 card rounded-2xl p-2 shadow-xl"
      >
        <div className="relative">
          <Media
            src="https://img.b2bpic.net/free-photo/cup-hot-cappuccino-with-shortbread-cookies_140725-2283.jpg"
            alt="Cup of hot cappuccino with shortbread cookies"
            className="w-full aspect-3/4 object-cover rounded-xl"
          />
          <div className="absolute bottom-2 inset-x-2 card rounded-xl p-2 text-center bg-background/90 backdrop-blur-md">
            <h3 className="text-xs font-bold text-[#3B2314] truncate">
              {t("Cappuccino", "कैपुचीनो")}
            </h3>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ y: rightCardY }}
        className="hidden xl:block absolute z-10 right-6 top-48 w-44 card rounded-2xl p-2 shadow-xl"
      >
        <div className="relative">
          <Media
            src="https://img.b2bpic.net/free-photo/steamed-shrimp-wontons-dim-sum-with-raw-materials_1150-23655.jpg"
            alt="Steamed Shrimp Wontons Dim Sum with Raw Materials."
            className="w-full aspect-square object-cover rounded-xl"
          />
          <div className="absolute bottom-2 inset-x-2 card rounded-xl p-2 text-center bg-background/90 backdrop-blur-md">
            <h3 className="text-xs font-bold text-[#3B2314] truncate">
              {t("Steamed Momos", "मोमोज")}
            </h3>
          </div>
        </div>
      </motion.div>

      <div className="w-[var(--container)] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Open Badge */}
            <AppearOnScroll variant="fade">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full card border border-[#F5D6B3] text-xs font-semibold text-[#3B2314]">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <Clock className="w-3.5 h-3.5 text-[#E8751A]" />
                <span>
                  {t("Open Daily • 10:00 AM - 10:00 PM", "प्रतिदिन खुला है • सुबह 10:00 से रात 10:00")}
                </span>
              </div>
            </AppearOnScroll>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#3B2314] tracking-tight leading-tight">
                S.M. Cafe & Restaurant
              </h1>
              <WordByWordReveal
                text={t("Great Food. Great Vibes.", "स्वादिष्ट भोजन। शानदार माहौल।")}
                variant="fade-blur"
                tag="p"
                className="text-[#E8751A] text-2xl sm:text-3xl lg:text-4xl font-bold"
              />
            </div>

            {/* Description */}
            <WordByWordReveal
              text={t(
                "Welcome to Sadar Bazaar's favorite cozy spot! Enjoy handcrafted coffee, crispy snacks, spicy momos, sizzlers, authentic main courses & mouth-watering desserts with your loved ones.",
                "सदर बाजार के पसंदीदा कैफे में आपका स्वागत है! अपने प्रियजनों के साथ बेहतरीन कॉफ़ी, क्रिस्पी स्नैक्स, तीखे मोमोज, स्वादिष्ट मुख्य व्यंजन और लाजवाब मिठाइयों का आनंद लें।"
              )}
              variant="slide-up"
              tag="p"
              className="text-base sm:text-lg text-[#6B4E3D] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            />

            {/* Action CTAs */}
            <AppearOnScroll variant="slide-up" delay={0.15}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="btn-primary flex items-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>{t("Order Online", "ऑनलाइन ऑर्डर करें")}</span>
                </button>

                <a
                  href="#booking"
                  className="btn-secondary flex items-center gap-2"
                >
                  <Calendar className="w-5 h-5 text-[#E8751A]" />
                  <span>{t("Book a Table", "टेबल बुक करें")}</span>
                </a>

                <a
                  href="tel:7355642621"
                  className="px-5 py-3 rounded-full card text-[#3B2314] border border-[#F5D6B3] font-semibold text-sm hover:bg-[#FDEBD0] transition-colors flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-[#E8751A]" />
                  <span>7355642621</span>
                </a>
              </div>
            </AppearOnScroll>
          </div>

          {/* Main Hero Media Framed Card */}
          <div className="lg:col-span-5">
            <AppearOnScroll variant="rotate-scale" delay={0.2}>
              <div className="relative p-3 card rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden h-[360px] sm:h-[440px]">
                  <Media
                    src="https://img.b2bpic.net/free-photo/side-view-burger-with-beef-patty-grilled-red-onion-tomato-lettuce-burger-buns-french-fries-orange-drink-table_141793-3607.jpg"
                    alt="Side view burger with beef patty grilled red onion tomato lettuce in burger buns french fries and orange drink on the ta"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B2314]/90 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-[11px] uppercase font-bold tracking-widest text-[#E8751A] bg-white/95 px-3.5 py-1 rounded-full w-fit mb-2 shadow-xs">
                      {t("Sadar Bazaar, Jaunpur", "सदर बाजार, जौनपुर")}
                    </span>
                    <p className="text-base sm:text-lg font-bold text-white">
                      {t("Fresh Ingredients & Handcrafted Taste Daily", "रोजाना ताज़ा सामग्री और शुद्ध स्वाद")}
                    </p>
                  </div>
                </div>
              </div>
            </AppearOnScroll>
          </div>
        </div>

        {/* 5 Service Highlights */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <AppearOnScroll key={idx} variant="slide-up" delay={idx * 0.05}>
                <div className="card p-4 rounded-2xl border border-[#F5D6B3] shadow-sm hover:shadow-md transition-all text-center space-y-2.5 group">
                  <div className="w-12 h-12 rounded-xl bg-[#E8751A] text-white flex items-center justify-center mx-auto group-hover:scale-105 transition-transform shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-sm text-[#3B2314]">
                    {t(item.titleEn, item.titleHi)}
                  </h3>
                  <p className="text-xs text-[#6B4E3D] font-normal leading-tight">
                    {t(item.descEn, item.descHi)}
                  </p>
                </div>
              </AppearOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
