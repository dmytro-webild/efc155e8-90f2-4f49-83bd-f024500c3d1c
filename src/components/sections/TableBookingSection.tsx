import React, { useState } from "react";
import { Calendar, Users, Clock, MessageSquare, CheckCircle2, User, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteForm } from "@/components/kit/submitForm";
import JoesHeader from "@/components/kit/JoesHeader";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export default function TableBookingSection() {
  const { t } = useLanguage();
  const form = useSiteForm();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState("2");
  const [requests, setRequests] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 1. Submit email via platform site form hook
    form.onSubmit(e);

    // 2. Format prefilled WhatsApp message to 7355642621
    const text =
      `*Table Reservation Request - S.M. Cafe & Restaurant*\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      `*Date:* ${date}\n` +
      `*Time:* ${time}\n` +
      `*Number of Guests:* ${guests}\n` +
      (requests ? `*Special Request:* ${requests}\n` : "") +
      `\nPlease confirm our table reservation. Thank you!`;

    const waUrl = `https://wa.me/917355642621?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank");

    setBookingSuccess(true);
  };

  return (
    <section id="booking" className="py-20 bg-background relative">
      <div className="w-[var(--container)] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Side (Sticky Column in reference style) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <JoesHeader
              align="left"
              tag={t("Reserve Your Spot", "अपनी सीट बुक करें")}
              title={t("Book a Table at S.M. Cafe", "एस.एम. कैफे में टेबल बुक करें")}
              description={t(
                "Planning a family dinner, birthday celebration, or cozy coffee date? Reserve your preferred table in advance for guaranteed seating and top-tier hospitality.",
                "पारिवारिक रात्रिभोज, जन्मदिन का जश्न या दोस्त के साथ कॉफ़ी की योजना बना रहे हैं? अपनी पसंदीदा सीट पहले से सुरक्षित करें।"
              )}
            />

            {/* Quick Specs Cards */}
            <div className="space-y-3 pt-2">
              <AppearOnScroll variant="slide-up" delay={0.05}>
                <div className="flex items-center gap-3.5 card p-4 rounded-2xl border border-[#F5D6B3]">
                  <div className="w-10 h-10 rounded-xl bg-[#E8751A]/15 text-[#E8751A] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#3B2314]">
                      {t("Opening Hours", "खुलने का समय")}
                    </h3>
                    <p className="text-xs text-[#6B4E3D] mt-0.5">
                      {t("10:00 AM – 10:00 PM (Everyday)", "सुबह 10:00 से रात 10:00 (प्रतिदिन)")}
                    </p>
                  </div>
                </div>
              </AppearOnScroll>

              <AppearOnScroll variant="slide-up" delay={0.1}>
                <div className="flex items-center gap-3.5 card p-4 rounded-2xl border border-[#F5D6B3]">
                  <div className="w-10 h-10 rounded-xl bg-[#E8751A]/15 text-[#E8751A] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#3B2314]">
                      {t("Capacity & Seating", "क्षमता और व्यवस्था")}
                    </h3>
                    <p className="text-xs text-[#6B4E3D] mt-0.5">
                      {t("Couples, Family Tables & Group Celebrations", "कपल्स, फैमिली टेबल और ग्रुप पार्टी की व्यवस्था")}
                    </p>
                  </div>
                </div>
              </AppearOnScroll>

              <AppearOnScroll variant="slide-up" delay={0.15}>
                <div className="flex items-center gap-3.5 card p-4 rounded-2xl border border-[#F5D6B3]">
                  <div className="w-10 h-10 rounded-xl bg-[#E8751A]/15 text-[#E8751A] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#3B2314]">
                      {t("Direct Phone / WhatsApp", "सीधा फ़ोन / व्हाट्सएप")}
                    </h3>
                    <p className="text-xs text-[#3B2314] font-bold mt-0.5">
                      +91 7355642621 (Meraj Ahamed)
                    </p>
                  </div>
                </div>
              </AppearOnScroll>
            </div>
          </div>

          {/* Form Side in Glass Card */}
          <div className="lg:col-span-7">
            <AppearOnScroll variant="rotate-scale">
              <div className="card p-6 sm:p-10 rounded-3xl border border-[#F5D6B3] shadow-xl relative">
                {form.honeypot}

                <div className="mb-6 pb-4 border-b border-[#F5D6B3]">
                  <h3 className="text-xl font-bold text-[#3B2314]">
                    {t("Table Reservation Form", "टेबल आरक्षण फॉर्म")}
                  </h3>
                  <p className="text-xs text-[#6B4E3D] mt-1">
                    {t("Instant confirmation via WhatsApp & Email", "व्हाट्सएप और ईमेल द्वारा तुरंत पुष्टि")}
                  </p>
                </div>

                {bookingSuccess && (
                  <div className="mb-6 p-4 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-bold">
                        {t("Reservation Sent via WhatsApp!", "व्हाट्सएप द्वारा आरक्षण अनुरोध भेजा गया!")}
                      </p>
                      <p className="mt-0.5">
                        {t("Meraj Ahamed will confirm your table shortly.", "मेराज अहमद शीघ्र ही आपकी टेबल की पुष्टि करेंगे।")}
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                        {t("Full Name *", "पूरा नाम *")}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder={t("John Doe", "रमेश कुमार")}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                        {t("Phone Number (WhatsApp) *", "फ़ोन नंबर (व्हाट्सएप) *")}
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="7355642621"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Date */}
                    <div>
                      <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                        {t("Date *", "तारीख *")}
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          name="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                        />
                      </div>
                    </div>

                    {/* Time */}
                    <div>
                      <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                        {t("Time Slot *", "समय *")}
                      </label>
                      <div className="relative">
                        <Clock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="time"
                          name="time"
                          required
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                        />
                      </div>
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                        {t("Guests *", "सदस्यों की संख्या *")}
                      </label>
                      <div className="relative">
                        <Users className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <select
                          name="guests"
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                        >
                          <option value="1">{t("1 Person", "1 व्यक्ति")}</option>
                          <option value="2">{t("2 Persons (Couple)", "2 व्यक्ति")}</option>
                          <option value="4">{t("4 Persons (Family)", "4 व्यक्ति (परिवार)")}</option>
                          <option value="6">{t("6 Persons (Group)", "6 व्यक्ति")}</option>
                          <option value="8+">{t("8+ Persons (Party)", "8+ व्यक्ति (पार्टी)")}</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Special Request */}
                  <div>
                    <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                      {t("Special Requests / Notes", "विशेष अनुरोध / टिप्पणी")}
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder={t(
                        "Window seat preference, birthday decorations, high chair needed...",
                        "विंडो सीट, जन्मदिन सजावट या विशेष व्यवस्था..."
                      )}
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full btn-primary font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>
                      {form.sending
                        ? t("Submitting...", "सबमिट हो रहा है...")
                        : t("Confirm & Book via WhatsApp", "व्हाट्सएप द्वारा पुष्टि करें एवं बुक करें")}
                    </span>
                  </button>
                </form>
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
