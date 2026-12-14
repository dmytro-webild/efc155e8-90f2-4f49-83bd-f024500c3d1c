import { ShoppingBag, ArrowRight, Truck, MessageSquare, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import JoesHeader from "@/components/kit/JoesHeader";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export default function OrderSection() {
  const { t } = useLanguage();
  const { setIsCartOpen, totalItems } = useCart();

  const steps = [
    {
      number: "01",
      icon: ShoppingBag,
      titleEn: "Choose Dishes",
      titleHi: "व्यंजन चुनें",
      descEn: "Select your favorite coffee, snacks, or main courses from our menu.",
      descHi: "हमारे मेनू से पसंदीदा कॉफ़ी, स्नैक्स या मुख्य व्यंजन चुनें।",
    },
    {
      number: "02",
      icon: MessageSquare,
      titleEn: "Send via WhatsApp",
      titleHi: "व्हाट्सएप पर भेजें",
      descEn: "Click order to automatically prefill your cart on WhatsApp to 7355642621.",
      descHi: "व्हाट्सएप पर 7355642621 पर अपना कार्ट विवरण तुरंत भेजें।",
    },
    {
      number: "03",
      icon: Truck,
      titleEn: "Fast Delivery / Pickup",
      titleHi: "तेज डिलीवरी / पिकअप",
      descEn: "Get fresh hot food delivered to your door or ready for pickup.",
      descHi: "गरमा-गर्म ताज़ा भोजन घर पर पाएं या टेकअवे से लें।",
    },
  ];

  return (
    <section id="order" className="py-20 bg-background relative border-y border-[#F5D6B3]">
      <div className="w-[var(--container)] mx-auto px-4 space-y-12">
        {/* Joes Header */}
        <JoesHeader
          tag={t("Online Ordering", "ऑनलाइन ऑर्डर")}
          title={t("Order Fresh Food directly on WhatsApp!", "व्हाट्सएप पर सीधा ताज़ा भोजन ऑर्डर करें!")}
          description={t(
            "No app installation needed! Add items to your cart and hit submit to chat directly with Meraj Ahamed & staff at 7355642621.",
            "कोई ऐप डाउनलोड करने की जरूरत नहीं! अपनी कार्ट में आइटम जोड़ें और मेराज अहमद व टीम से 7355642621 पर सीधा चैट करें।"
          )}
        />

        {/* Feature Hero Card (Reference Dark Deep Glass Banner) */}
        <AppearOnScroll variant="slide-up">
          <div className="bg-[#3B2314] text-[#FFF8EF] rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-[#E8751A]/30">
            {/* Glow effect */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#E8751A]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-[#E8751A] bg-white/10 px-4 py-1.5 rounded-full inline-block border border-white/10">
                  {t("Fast & Simple", "तेज़ एवं सरल")}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FFF8EF]">
                  {t("Ready to Taste Great Food?", "स्वादिष्ट भोजन का आनंद लेने के लिए तैयार हैं?")}
                </h3>
                <p className="text-sm sm:text-base text-[#FED7AA]/90 leading-relaxed max-w-xl">
                  {t(
                    "Browse our menu, select your favorite dishes, and checkout instantly. Your order sends directly to 7355642621.",
                    "हमारा मेनू देखें, अपने पसंदीदा व्यंजन चुनें और तुरंत ऑर्डर करें। आपका ऑर्डर सीधा 7355642621 पर चला जाता है।"
                  )}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <button
                    onClick={() => setIsCartOpen(true)}
                    className="px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm sm:text-base shadow-xl transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>
                      {totalItems > 0
                        ? t(`View Cart (${totalItems} items)`, `कार्ट देखें (${totalItems} आइटम)`)
                        : t("Open Cart & Checkout", "कार्ट खोलें और ऑर्डर करें")}
                    </span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>

              {/* Workflow Steps in Glass Cards */}
              <div className="lg:col-span-6 space-y-4">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md shadow-xs hover:bg-white/15 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#E8751A] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base text-[#FFF8EF] flex items-center gap-2">
                          <span>{t(step.titleEn, step.titleHi)}</span>
                          <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
                        </h4>
                        <p className="text-xs text-[#FED7AA]/80 mt-1 leading-snug">
                          {t(step.descEn, step.descHi)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </AppearOnScroll>
      </div>
    </section>
  );
}
