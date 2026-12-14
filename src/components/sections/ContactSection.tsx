import { MapPin, Phone, Mail, Clock, ExternalLink, MessageCircle, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import JoesHeader from "@/components/kit/JoesHeader";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export default function ContactSection() {
  const { t } = useLanguage();

  const googleMapsUrl =
    "https://maps.google.com/?q=Main+Market,+Sadar+Bazaar,+Jaunpur,+Uttar+Pradesh,+222002";

  return (
    <section id="contact" className="py-20 bg-background relative">
      <div className="w-[var(--container)] mx-auto px-4 space-y-12">
        {/* Joes Header */}
        <JoesHeader
          tag={t("Get in Touch", "हमसे जुड़ें")}
          title={t("Visit or Contact S.M. Cafe", "संपर्क करें या कैफे आएं")}
          description={t(
            "We'd love to host you! Call us, drop a message on WhatsApp, or stop by at Sadar Bazaar.",
            "हम आपकी मेज़बानी करने के लिए उत्सुक हैं! हमें कॉल करें, व्हाट्सएप पर संदेश भेजें या सदर बाजार आएं।"
          )}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Owner Card */}
              <AppearOnScroll variant="slide-up" delay={0.05}>
                <div className="card p-5 rounded-2xl border border-[#F5D6B3] space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#E8751A] text-white flex items-center justify-center shadow-xs">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-[#6B4E3D]">
                      {t("Cafe Owner", "कैफे मालिक")}
                    </h3>
                    <p className="font-extrabold text-base text-[#3B2314] mt-0.5">Meraj Ahamed</p>
                  </div>
                </div>
              </AppearOnScroll>

              {/* Phone / WhatsApp Card */}
              <AppearOnScroll variant="slide-up" delay={0.1}>
                <div className="card p-5 rounded-2xl border border-[#F5D6B3] space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-xs">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-[#6B4E3D]">
                      {t("Phone & WhatsApp", "फ़ोन एवं व्हाट्सएप")}
                    </h3>
                    <a
                      href="tel:7355642621"
                      className="font-extrabold text-base text-[#3B2314] hover:text-[#E8751A] block mt-0.5 transition-colors"
                    >
                      +91 7355642621
                    </a>
                  </div>
                </div>
              </AppearOnScroll>

              {/* Email Card */}
              <AppearOnScroll variant="slide-up" delay={0.15}>
                <div className="card p-5 rounded-2xl border border-[#F5D6B3] space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#3B2314] text-[#FFF8EF] flex items-center justify-center shadow-xs">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-[#6B4E3D]">
                      {t("Email Address", "ईमेल पता")}
                    </h3>
                    <a
                      href="mailto:smcafe@gmail.com"
                      className="font-bold text-sm text-[#3B2314] hover:text-[#E8751A] block mt-0.5 transition-colors"
                    >
                      smcafe@gmail.com
                    </a>
                  </div>
                </div>
              </AppearOnScroll>

              {/* Address Card */}
              <AppearOnScroll variant="slide-up" delay={0.2}>
                <div className="card p-5 rounded-2xl border border-[#F5D6B3] space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#E8751A] text-white flex items-center justify-center shadow-xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase font-bold text-[#6B4E3D]">
                      {t("Location", "स्थान")}
                    </h3>
                    <p className="font-semibold text-xs text-[#3B2314] mt-0.5 leading-snug">
                      Main Market, Sadar Bazaar, Jaunpur, Uttar Pradesh, 222002
                    </p>
                  </div>
                </div>
              </AppearOnScroll>
            </div>

            {/* Quick Action Buttons */}
            <AppearOnScroll variant="slide-up" delay={0.25}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://wa.me/917355642621"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm shadow-md flex items-center gap-2 transition-all cursor-pointer active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t("Chat on WhatsApp", "व्हाट्सएप पर चैट करें")}</span>
                </a>

                <a
                  href="tel:7355642621"
                  className="btn-secondary flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#E8751A]" />
                  <span>{t("Call Now (7355642621)", "अभी कॉल करें (7355642621)")}</span>
                </a>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full card text-[#3B2314] border border-[#F5D6B3] font-bold text-sm shadow-xs flex items-center gap-2 transition-all hover:bg-[#FDEBD0] cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-[#E8751A]" />
                  <span>{t("Open in Google Maps", "गूगल मैप्स में खोलें")}</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-70" />
                </a>
              </div>
            </AppearOnScroll>
          </div>

          {/* Opening Hours Table & Map Card */}
          <div className="lg:col-span-5">
            <AppearOnScroll variant="rotate-scale" delay={0.2}>
              <div className="card p-6 sm:p-8 rounded-3xl border border-[#F5D6B3] shadow-lg space-y-6">
                <div className="flex items-center gap-3 border-b border-[#F5D6B3] pb-4">
                  <Clock className="w-6 h-6 text-[#E8751A]" />
                  <div>
                    <h3 className="font-bold text-lg text-[#3B2314]">
                      {t("Operating Hours", "खुलने का समय तालिका")}
                    </h3>
                    <p className="text-xs text-[#6B4E3D]">
                      {t("Open 7 days a week", "सप्ताह के 7 दिन खुला है")}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-[#3B2314]">
                  <div className="flex justify-between items-center py-2 border-b border-[#F5D6B3]/60 font-medium">
                    <span>{t("Monday – Sunday", "सोमवार – रविवार")}:</span>
                    <span className="font-bold text-[#E8751A] card px-3 py-1 rounded-full border border-[#F5D6B3]">
                      10:00 AM – 10:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#F5D6B3]/60 font-medium">
                    <span>{t("Dine-in Service", "डाइन-इन सेवा")}:</span>
                    <span className="font-semibold text-emerald-700">10:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#F5D6B3]/60 font-medium">
                    <span>{t("Home Delivery", "होम डिलीवरी")}:</span>
                    <span className="font-semibold text-emerald-700">10:00 AM – 9:30 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 font-medium">
                    <span>{t("Takeaway Service", "टेकअवे सेवा")}:</span>
                    <span className="font-semibold text-emerald-700">10:00 AM – 10:00 PM</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-primary font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>{t("Get Directions on Google Maps", "गूगल मैप्स पर रास्ता देखें")}</span>
                  </a>
                </div>
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
