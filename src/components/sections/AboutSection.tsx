import { HeartHandshake, ShieldCheck, Award, Flame, UserCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Media from "@/components/kit/Media";
import JoesHeader from "@/components/kit/JoesHeader";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export default function AboutSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: ShieldCheck,
      titleEn: "100% Fresh & Hygienic",
      titleHi: "100% ताज़ा एवं स्वच्छ",
      descEn: "Strict sanitization and daily fresh ingredient sourcing.",
      descHi: "सख्त स्वच्छता और दैनिक ताज़ा सामग्री का उपयोग।",
    },
    {
      icon: Flame,
      titleEn: "Handcrafted Recipes",
      titleHi: "खास रेसिपीज़",
      descEn: "Authentic spices and proprietary secret sauces.",
      descHi: "असली मसालों और विशेष गुप्त सॉस से निर्मित।",
    },
    {
      icon: HeartHandshake,
      titleEn: "Warm Hospitality",
      titleHi: "अनोखी मेज़बानी",
      descEn: "Welcoming vibe for friends, families, and couples.",
      descHi: "दोस्तों, परिवारों और जोड़ों के लिए गर्मजोशी भरा माहौल।",
    },
    {
      icon: Award,
      titleEn: "Top Quality Taste",
      titleHi: "उत्कृष्ट स्वाद",
      descEn: "Consistently rated #1 cafe experience in Sadar Bazaar.",
      descHi: "सदर बाज़ार में हमेशा पसंदीदा कैफ़े अनुभव।",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background relative">
      <div className="w-[var(--container)] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Framed Photos Grid in Reference Glass Style */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 relative">
            <AppearOnScroll variant="slide-up" delay={0.05}>
              <div className="card p-2 rounded-3xl overflow-hidden shadow-lg h-64 sm:h-72">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <Media
                    src="https://img.b2bpic.net/free-photo/rustic-patio-with-deck-furniture-vegetation_23-2150698354.jpg"
                    alt="Rustic patio with deck furniture and vegetation"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </AppearOnScroll>

            <AppearOnScroll variant="slide-up" delay={0.15}>
              <div className="card p-2 rounded-3xl overflow-hidden shadow-lg h-64 sm:h-72 mt-6">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <Media
                    src="https://img.b2bpic.net/free-photo/close-up-cute-asian-barista-girl-making-cappuccino-doing-latte-art-cup-with-steamed-milk_1258-203384.jpg"
                    alt="Close up of cute asian barista girl making cappuccino doing latte art in cup with steamed milk"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </AppearOnScroll>

            {/* Owner Tag Card Overlay (Reference Deep Glass Style) */}
            <AppearOnScroll variant="rotate-scale" delay={0.2} className="col-span-2">
              <div className="bg-[#3B2314] text-[#FFF8EF] p-4 sm:p-5 rounded-2xl border border-[#E8751A] shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#E8751A] flex items-center justify-center text-white shrink-0 shadow-xs">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#FED7AA] tracking-wider block">
                    {t("Owner & Host", "मालिक एवं संस्थापक")}
                  </span>
                  <h4 className="font-bold text-base text-white">Meraj Ahamed</h4>
                  <p className="text-xs text-[#FED7AA]/80 mt-0.5 leading-tight">
                    {t(
                      "Dedicated to delivering 'Great Food. Great Vibes.' to every single guest.",
                      "हर मेहमान को बेहतरीन भोजन और शानदार माहौल प्रदान करने के लिए प्रतिबद्ध।"
                    )}
                  </p>
                </div>
              </div>
            </AppearOnScroll>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <JoesHeader
              align="left"
              tag={t("Our Story", "हमारी कहानी")}
              title={t(
                "S.M. Cafe & Restaurant – Jaunpur's Heart of Taste",
                "एस.एम. कैफे और रेस्टोरेंट – जौनपुर का पसंदीदा स्वाद"
              )}
              description={t(
                "Founded by Meraj Ahamed in the bustling heart of Sadar Bazaar, S.M. Cafe & Restaurant was created with a simple vision: serving high-quality, delicious meals in a warm, welcoming space where every bite brings joy.",
                "सदर बाजार के जीवंत केंद्र में मेराज अहमद द्वारा स्थापित, एस.एम. कैफे और रेस्टोरेंट की शुरुआत एक सरल दृष्टि से हुई: एक आरामदायक माहौल में उच्च गुणवत्ता वाला, स्वादिष्ट भोजन परोसना जहाँ हर निवाला खुशी दे।"
              )}
            />

            <p className="text-sm text-[#6B4E3D] leading-relaxed">
              {t(
                "Whether you step in for a steaming morning cappuccino, crisp evening burger & momos, or a wholesome family dinner with Paneer Butter Masala & Dal Makhani, we take pride in using only the freshest ingredients and traditional recipes cooked to perfection.",
                "चाहे आप सुबह की कड़क कैपुचीनो के लिए आएं, शाम के चटपटे बर्गर और मोमोज के लिए, या पनीर बटर मसाला और दाल मखनी के साथ पारिवारिक रात के खाने के लिए – हम हमेशा शुद्ध सामग्री और बेहतरीन स्वाद का वादा करते हैं।"
              )}
            </p>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {features.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <AppearOnScroll key={idx} variant="slide-up" delay={idx * 0.05}>
                    <div className="flex items-start gap-3 card p-3.5 rounded-2xl border border-[#F5D6B3]">
                      <div className="p-2 rounded-xl bg-[#E8751A]/10 text-[#E8751A] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-[#3B2314]">
                          {t(item.titleEn, item.titleHi)}
                        </h4>
                        <p className="text-[11px] text-[#6B4E3D] mt-0.5 leading-snug">
                          {t(item.descEn, item.descHi)}
                        </p>
                      </div>
                    </div>
                  </AppearOnScroll>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
