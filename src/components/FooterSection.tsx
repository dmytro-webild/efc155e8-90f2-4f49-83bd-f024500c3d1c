import { UtensilsCrossed, Phone, Mail, MapPin, ArrowUp, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function FooterSection() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#3B2314] text-[#FFF8EF] pt-16 pb-8 border-t border-[#E8751A]">
      <div className="w-[var(--container)] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-[#F5D6B3]/20">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#E8751A] text-white flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-[#FFF8EF]">
                S.M. Cafe & Restaurant
              </span>
            </div>
            <p className="text-xs text-[#FED7AA]/80 leading-relaxed max-w-sm">
              {t(
                "Serving great food and great vibes in Sadar Bazaar, Jaunpur. Join us for handcrafted beverages, delicious fast food, authentic main course feasts, and mouth-watering desserts.",
                "सदर बाजार, जौनपुर में बेहतरीन भोजन और शानदार माहौल का वादा। हमारे साथ कड़क कॉफ़ी, स्वादिष्ट फ़ास्ट फ़ूड, शुद्ध मुख्य व्यंजन और लज़ीज़ मिठाइयों का आनंद लें।"
              )}
            </p>
            <div className="pt-1 text-xs text-[#FED7AA]">
              <span>{t("Owner & Operator:", "मालिक एवं संचालक:")} </span>
              <strong className="text-white">Meraj Ahamed</strong>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-sm text-[#E8751A] uppercase tracking-wider">
              {t("Quick Links", "त्वरित लिंक")}
            </h4>
            <ul className="space-y-2 text-xs text-[#FED7AA]/90">
              <li>
                <a href="#home" className="hover:text-[#E8751A] transition-colors">
                  {t("Home", "मुख्य पृष्ठ")}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#E8751A] transition-colors">
                  {t("Food Menu & Order", "खाद्य मेनू और ऑर्डर")}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#E8751A] transition-colors">
                  {t("Table Booking", "टेबल बुकिंग")}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E8751A] transition-colors">
                  {t("About Us", "हमारे बारे में")}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#E8751A] transition-colors">
                  {t("Photo Gallery", "फ़ोटो गैलरी")}
                </a>
              </li>
              <li>
                <a href="#feedback" className="hover:text-[#E8751A] transition-colors">
                  {t("Customer Reviews", "ग्राहकों की समीक्षाएं")}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="font-bold text-sm text-[#E8751A] uppercase tracking-wider">
              {t("Contact Info", "संपर्क जानकारी")}
            </h4>
            <div className="space-y-2 text-xs text-[#FED7AA]/90">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E8751A] shrink-0 mt-0.5" />
                <span>Main Market, Sadar Bazaar, Jaunpur, Uttar Pradesh, 222002</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E8751A] shrink-0" />
                <a href="tel:7355642621" className="hover:text-white transition-colors">
                  +91 7355642621
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href="https://wa.me/917355642621"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: 7355642621
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E8751A] shrink-0" />
                <a href="mailto:smcafe@gmail.com" className="hover:text-white transition-colors">
                  smcafe@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FED7AA]/60">
          <p>© 2026 S.M. Cafe & Restaurant. {t("All rights reserved.", "सर्वाधिकार सुरक्षित।")}</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-[#FED7AA] hover:text-[#E8751A] transition-colors cursor-pointer"
          >
            <span>{t("Back to Top", "ऊपर जाएं")}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
