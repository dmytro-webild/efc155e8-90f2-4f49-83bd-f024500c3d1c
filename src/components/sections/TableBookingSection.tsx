import React, { useState } from "react";
import {
  Calendar,
  Users,
  Clock,
  User,
  Phone,
  CreditCard,
  Sparkles,
  CheckCircle2,
  Cake,
  GlassWater,
  PartyPopper,
  ShieldCheck,
  ChevronRight,
  Send,
  Coffee,
  Heart,
  Briefcase,
  Utensils
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteForm } from "@/components/kit/submitForm";
import JoesHeader from "@/components/kit/JoesHeader";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export type BookingType = "standard" | "birthday" | "romantic" | "vip" | "business";

export default function TableBookingSection() {
  const { t } = useLanguage();
  const form = useSiteForm();

  // Form states
  const [bookingType, setBookingType] = useState<BookingType>("standard");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState("2");
  const [seating, setSeating] = useState("indoor");
  const [addCake, setAddCake] = useState(false);
  const [addWelcomeDrinks, setAddWelcomeDrinks] = useState(false);
  const [paymentMode, setPaymentMode] = useState<"upi" | "qr" | "cash">("upi");
  const [requests, setRequests] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState<{
    bookingId: string;
    waUrl: string;
    depositAmount: number;
  } | null>(null);

  // Time slot options
  const timeSlots = [
    "11:00 AM",
    "01:00 PM",
    "03:00 PM",
    "06:00 PM",
    "07:30 PM",
    "09:00 PM",
  ];

  // Pricing & deposit calculations
  const baseDeposit = 200; // Refundable/Deductible advance table hold fee
  const cakePrice = addCake ? 350 : 0;
  const drinksPrice = addWelcomeDrinks ? 199 : 0;
  const totalDeposit = baseDeposit + cakePrice + drinksPrice;

  const bookingTypeDetails = {
    standard: {
      titleEn: "Standard Table Reservation",
      titleHi: "साधारण टेबल आरक्षण",
      descEn: "Perfect for family lunches, cozy coffee dates & casual meetups.",
      descHi: "फैमिली लंच, कॉफ़ी डेट और दोस्तों के साथ मुलाकात के लिए उत्तम।",
      icon: Coffee,
      badge: "Popular",
    },
    birthday: {
      titleEn: "Birthday & Party Celebration",
      titleHi: "जन्मदिन एवं पार्टी सेलिब्रेशन",
      descEn: "Includes balloon table setup & celebratory music.",
      descHi: "बैलून टेबल सजावट और म्यूज़िक सेटअप के साथ।",
      icon: PartyPopper,
      badge: "Celebration",
    },
    romantic: {
      titleEn: "Candle Light & Romantic Date",
      titleHi: "कैंडल लाइट रोमांटिक डिनर",
      descEn: "Special ambient lighting, flower petals & reserved cozy booth.",
      descHi: "स्पेशल लाइटिंग, फूलों की सजावट और प्राइवेट कॉर्नर।",
      icon: Heart,
      badge: "Romantic",
    },
    vip: {
      titleEn: "Private VIP Lounge",
      titleHi: "प्राइवेट वीआईपी लाउंज",
      descEn: "Exclusive private seating area with personal staff service.",
      descHi: "पर्सनल वेटर सर्विस के साथ एक्सक्लूसिव वीआईपी सीटिंग।",
      icon: Sparkles,
      badge: "VIP Premium",
    },
    business: {
      titleEn: "Business & High-Tea Meeting",
      titleHi: "बिजनेस एवं मीटिंग बुकिंग",
      descEn: "Quiet, comfortable space with high-speed Wi-Fi and power outlets.",
      descHi: "शांत माहौल, वाई-फ़ाई और पावर सॉकेट के साथ।",
      icon: Briefcase,
      badge: "Corporate",
    },
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !date) {
      alert(t("Please fill in all required fields.", "कृपया सभी आवश्यक विवरण भरें।"));
      return;
    }

    // Submit platform site form
    form.onSubmit(e);

    const bookingId = `SMB-${Math.floor(1000 + Math.random() * 9000)}`;

    const seatingNames: Record<string, string> = {
      indoor: t("Indoor Main Dining", "मुख्य इंडोर डाइनिंग"),
      window: t("Window View Corner", "विंडो कॉर्नर सीट"),
      terrace: t("Outdoor Terrace", "आउटडोर टेरेस"),
      vip: t("Private VIP Section", "प्राइवेट वीआईपी सेक्शन"),
    };

    const paymentNames: Record<string, string> = {
      upi: t("UPI (GPay / PhonePe / Paytm)", "यूपीआई (गूगल पे / फोनपे / पेटीएम)"),
      qr: t("Scan Payment QR Code", "क्यूआर कोड स्कैन"),
      cash: t("Pay Cash on Arrival", "आगमन पर नकद भुगतान"),
    };

    // Format prefilled WhatsApp payment message sent to owner Meraj Ahamed (7355642621)
    let waText = `*ONLINE BOOKING & PAYMENT REQUEST*\n`;
    waText += `*S.M. Cafe & Restaurant*\n`;
    waText += `--------------------------------\n`;
    waText += `🔖 *Booking Reference:* ${bookingId}\n`;
    waText += `👤 *Customer Name:* ${name}\n`;
    waText += `📞 *WhatsApp Phone:* ${phone}\n`;
    waText += `🎉 *Booking Type:* ${bookingTypeDetails[bookingType].titleEn}\n`;
    waText += `👥 *Number of Guests:* ${guests} Persons\n`;
    waText += `📅 *Date & Time:* ${date} at ${time}\n`;
    waText += `📍 *Seating Preference:* ${seatingNames[seating] || seating}\n`;

    if (addCake || addWelcomeDrinks) {
      waText += `🎂 *Add-on Services:* ${addCake ? "Celebration Cake (₹350) " : ""}${addWelcomeDrinks ? "Welcome Drinks Pitcher (₹199)" : ""}\n`;
    }

    if (requests) {
      waText += `💬 *Special Request:* ${requests}\n`;
    }

    waText += `--------------------------------\n`;
    waText += `💳 *Advance Deposit Payable:* ₹${totalDeposit} (Deductible in final bill)\n`;
    waText += `📲 *Payment Option Selected:* ${paymentNames[paymentMode]}\n`;
    waText += `--------------------------------\n`;
    waText += `Hello Meraj Ahamed! I am ready to complete my booking payment of ₹${totalDeposit}. Please share payment UPI ID / QR code on WhatsApp to confirm my table reservation. Thank you!`;

    const waUrl = `https://wa.me/917355642621?text=${encodeURIComponent(waText)}`;

    // Set success state
    setBookingSuccess({
      bookingId,
      waUrl,
      depositAmount: totalDeposit,
    });

    // Automatically open WhatsApp in new tab for payment
    window.open(waUrl, "_blank");
  };

  return (
    <section id="booking" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#E8751A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-[var(--container)] mx-auto px-4 relative z-10 space-y-12">
        {/* Section Header */}
        <JoesHeader
          tag={t("Online Table & Party Booking System", "ऑनलाइन टेबल एवं पार्टी बुकिंग सिस्टम")}
          title={t("Reserve & Pay on WhatsApp in Minutes", "व्हाट्सएप पर तुरंत टेबल रिजर्व और पेमेंट करें")}
          description={t(
            "Book your dining table or special party celebration online. Choose your preferences, calculate deposit, and direct instantly to WhatsApp for easy payment confirmation.",
            "अपनी डाइनिंग टेबल या पार्टी सेलिब्रेशन ऑनलाइन बुक करें। अपनी पसंद चुनें, एडवांस डिपॉजिट देखें और पेमेंट की पुष्टि के लिए व्हाट्सएप पर सीधे जुड़ें।"
          )}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Information, Guarantees & Step Guide */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            {/* Experience Category Card */}
            <AppearOnScroll variant="slide-up">
              <div className="card p-6 rounded-3xl border border-[#F5D6B3] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8751A] text-white flex items-center justify-center font-bold shrink-0">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#3B2314]">
                      {t("Why Pre-Book Online?", "ऑनलाइन प्री-बुकिंग क्यों करें?")}
                    </h3>
                    <p className="text-xs text-[#6B4E3D]">
                      {t("Guaranteed VIP seating with no waiting time.", "बिना किसी वेटिंग टाइम के गारंटीड सीट।")}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-[#F5D6B3]">
                  <li className="flex items-start gap-2.5 text-xs text-[#3B2314]">
                    <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                    <span>
                      {t(
                        "100% Adjustable Deposit: Your ₹200 advance payment is fully credited towards your final food bill.",
                        "100% एडजस्टेबल डिपॉजिट: आपका ₹200 एडवांस आपके फाइनल बिल में जोड़ दिया जाएगा।"
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs text-[#3B2314]">
                    <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                    <span>
                      {t(
                        "Instant WhatsApp Confirmation directly from Meraj Ahamed (+91 7355642621).",
                        "मेराज अहमद (+91 7355642621) द्वारा व्हाट्सएप पर तुरंत पुष्टि।"
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs text-[#3B2314]">
                    <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                    <span>
                      {t(
                        "Complimentary table decor & ambient lighting for birthday & anniversary bookings.",
                        "जन्मदिन और एनिवर्सरी बुकिंग पर टेबल सजावट मुफ़्त।"
                      )}
                    </span>
                  </li>
                </ul>
              </div>
            </AppearOnScroll>

            {/* Direct Contact Card */}
            <AppearOnScroll variant="slide-up" delay={0.1}>
              <div className="bg-[#3B2314] text-[#FFF8EF] p-6 rounded-3xl border border-[#E8751A]/30 space-y-4 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#E8751A]/20 rounded-full blur-2xl" />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center font-bold">
                      <Phone className="w-5 h-5 fill-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#FFF8EF]">
                        {t("Need Instant Help?", "तुरंत मदद चाहिए?")}
                      </h4>
                      <p className="text-xs text-[#FED7AA]/80">
                        {t("Call or WhatsApp Manager", "कॉल या व्हाट्सएप करें")}
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/917355642621"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold transition-all shadow-md"
                  >
                    WhatsApp
                  </a>
                </div>
                <p className="text-xs text-[#FED7AA]/90 border-t border-white/10 pt-3 relative z-10">
                  {t(
                    "Direct Contact: +91 7355642621 (Meraj Ahamed, Owner)",
                    "सीधा संपर्क: +91 7355642621 (मेराज अहमद, मालिक)"
                  )}
                </p>
              </div>
            </AppearOnScroll>
          </div>

          {/* Right Column: Online Booking Interactive Form */}
          <div className="lg:col-span-7">
            <AppearOnScroll variant="rotate-scale">
              <div className="card p-6 sm:p-8 rounded-3xl border border-[#F5D6B3] shadow-xl relative bg-white/90">
                {form.honeypot}

                {/* Header inside form */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#F5D6B3]">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#3B2314]">
                      {t("Online Table Reservation Form", "ऑनलाइन टेबल आरक्षण फॉर्म")}
                    </h3>
                    <p className="text-xs text-[#6B4E3D] mt-0.5">
                      {t("Fill details & proceed to WhatsApp for payment", "विवरण भरें और भुगतान के लिए व्हाट्सएप पर जाएं")}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#E8751A]/10 text-[#E8751A] text-xs font-bold border border-[#E8751A]/30">
                    Step 1 of 2
                  </span>
                </div>

                {/* Modal / Banner when booking is successfully submitted */}
                {bookingSuccess && (
                  <div className="mb-6 p-5 rounded-2xl bg-[#DCF8C6] border border-[#25D366] text-[#075E54] space-y-3 animate-in fade-in duration-300">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#25D366] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">
                          {t("Booking Created! Complete Payment on WhatsApp", "बुकिंग दर्ज की गई! व्हाट्सएप पर भुगतान पूरा करें")}
                        </h4>
                        <p className="text-xs mt-1 text-[#075E54]/90">
                          {t(
                            `Booking Ref #${bookingSuccess.bookingId}. We have directed you to WhatsApp to complete your ₹${bookingSuccess.depositAmount} advance payment with Meraj Ahamed.`,
                            `बुकिंग आईडी #${bookingSuccess.bookingId}। मेराज अहमद के साथ अपना ₹${bookingSuccess.depositAmount} अग्रिम भुगतान पूरा करने के लिए हम आपको व्हाट्सएप पर ले जा रहे हैं।`
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-2">
                      <a
                        href={bookingSuccess.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4 fill-white" />
                        <span>{t("Click to Pay on WhatsApp Now", "अभी व्हाट्सएप पर भुगतान करें")}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setBookingSuccess(null)}
                        className="px-4 py-2.5 rounded-full bg-white text-[#075E54] font-semibold text-xs border border-[#25D366] hover:bg-gray-50 cursor-pointer"
                      >
                        {t("Modify Reservation", "संशोधन करें")}
                      </button>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step A: Select Experience Type */}
                  <div>
                    <label className="block text-xs font-bold text-[#3B2314] uppercase tracking-wider mb-2.5">
                      {t("1. Select Occasion / Booking Type *", "1. अवसर / बुकिंग प्रकार चुनें *")}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(Object.keys(bookingTypeDetails) as BookingType[]).map((key) => {
                        const item = bookingTypeDetails[key];
                        const Icon = item.icon;
                        const isSelected = bookingType === key;
                        return (
                          <div
                            key={key}
                            onClick={() => setBookingType(key)}
                            className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                              isSelected
                                ? "bg-[#FFF3E0] border-[#E8751A] ring-2 ring-[#E8751A]/30 shadow-sm"
                                : "bg-white border-[#F5D6B3] hover:border-[#E8751A]/50 hover:bg-[#FFF8EF]"
                            }`}
                          >
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? "bg-[#E8751A] text-white"
                                  : "bg-[#FFF3E0] text-[#E8751A]"
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="text-xs font-bold text-[#3B2314] truncate">
                                  {t(item.titleEn, item.titleHi)}
                                </h4>
                              </div>
                              <p className="text-[11px] text-[#6B4E3D] mt-0.5 line-clamp-2">
                                {t(item.descEn, item.descHi)}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step B: Customer Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F5D6B3]">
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
                          placeholder={t("e.g. Meraj Ahamed", "उदा. राहुल वर्मा")}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                        {t("WhatsApp Phone Number *", "व्हाट्सएप फ़ोन नंबर *")}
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

                  {/* Step C: Date, Time & Guests */}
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
                        {t("Time Slot *", "समय की स्लोट *")}
                      </label>
                      <div className="relative">
                        <Clock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          name="time"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                        >
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                        {t("Guests *", "सदस्यों की संख्या *")}
                      </label>
                      <div className="relative">
                        <Users className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          name="guests"
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                        >
                          <option value="1">{t("1 Person", "1 व्यक्ति")}</option>
                          <option value="2">{t("2 Persons (Couple)", "2 व्यक्ति (कपल्स)")}</option>
                          <option value="4">{t("4 Persons (Family)", "4 व्यक्ति (परिवार)")}</option>
                          <option value="6">{t("6 Persons (Group)", "6 व्यक्ति (ग्रुप)")}</option>
                          <option value="8+">{t("8+ Persons (Party)", "8+ व्यक्ति (पार्टी)")}</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Step D: Seating Preference & Optional Addons */}
                  <div className="space-y-3 pt-2 border-t border-[#F5D6B3]">
                    <label className="block text-xs font-bold text-[#3B2314] uppercase tracking-wider">
                      {t("Seating Preference", "बैठने की जगह की वरीयता")}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: "indoor", labelEn: "Main Dining", labelHi: "मुख्य डाइनिंग" },
                        { id: "window", labelEn: "Window Seat", labelHi: "विंडो सीट" },
                        { id: "terrace", labelEn: "Terrace", labelHi: "टेरेस आउटडोर" },
                        { id: "vip", labelEn: "VIP Lounge", labelHi: "वीआईपी लाउंज" },
                      ].map((item) => (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => setSeating(item.id)}
                          className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                            seating === item.id
                              ? "bg-[#3B2314] text-[#FFF8EF] border-[#3B2314] shadow-xs"
                              : "bg-[#FFF3E0] text-[#3B2314] border-[#F5D6B3] hover:bg-[#FDEBD0]"
                          }`}
                        >
                          {t(item.labelEn, item.labelHi)}
                        </button>
                      ))}
                    </div>

                    {/* Pre-order Celebration Add-ons */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-bold text-[#3B2314] block">
                        {t("Pre-order Celebration Add-ons (Optional)", "उत्सव के लिए स्पेशल ऐड-ऑन (वैकल्पिक)")}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <label
                          className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                            addCake
                              ? "bg-[#FFF3E0] border-[#E8751A]"
                              : "bg-white border-[#F5D6B3]"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={addCake}
                            onChange={(e) => setAddCake(e.target.checked)}
                            className="w-4 h-4 accent-[#E8751A] rounded"
                          />
                          <div className="flex items-center gap-2 min-w-0">
                            <Cake className="w-4 h-4 text-[#E8751A] shrink-0" />
                            <div className="text-xs">
                              <p className="font-bold text-[#3B2314]">
                                {t("Celebration Cake", "सेलिब्रेशन केक")} (+₹350)
                              </p>
                              <p className="text-[10px] text-[#6B4E3D]">
                                {t("Fresh chocolate cake", "ताज़ा चॉकलेट केक")}
                              </p>
                            </div>
                          </div>
                        </label>

                        <label
                          className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                            addWelcomeDrinks
                              ? "bg-[#FFF3E0] border-[#E8751A]"
                              : "bg-white border-[#F5D6B3]"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={addWelcomeDrinks}
                            onChange={(e) => setAddWelcomeDrinks(e.target.checked)}
                            className="w-4 h-4 accent-[#E8751A] rounded"
                          />
                          <div className="flex items-center gap-2 min-w-0">
                            <GlassWater className="w-4 h-4 text-[#E8751A] shrink-0" />
                            <div className="text-xs">
                              <p className="font-bold text-[#3B2314]">
                                {t("Welcome Drinks Pitcher", "वेलकम ड्रिंक्स की बोतल")} (+₹199)
                              </p>
                              <p className="text-[10px] text-[#6B4E3D]">
                                {t("Fresh Mint Mojito / Cooler", "फ्रेश मोहीतो कूलर")}
                              </p>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Step E: Payment Method Selection */}
                  <div className="space-y-3 pt-2 border-t border-[#F5D6B3]">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#3B2314] uppercase tracking-wider flex items-center gap-1.5">
                        <CreditCard className="w-4 h-4 text-[#E8751A]" />
                        <span>{t("Select Payment Gateway Mode", "भुगतान का तरीका चुनें")}</span>
                      </label>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {t("WhatsApp Payment", "व्हाट्सएप पेमेंट")}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMode("upi")}
                        className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                          paymentMode === "upi"
                            ? "bg-[#3B2314] text-[#FFF8EF] border-[#3B2314] shadow-sm"
                            : "bg-[#FFF3E0] text-[#3B2314] border-[#F5D6B3] hover:bg-[#FDEBD0]"
                        }`}
                      >
                        <p className="font-bold">{t("UPI Direct", "यूपीआई पेमेंट")}</p>
                        <p className="text-[10px] opacity-80 mt-0.5">Google Pay / PhonePe / Paytm</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMode("qr")}
                        className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                          paymentMode === "qr"
                            ? "bg-[#3B2314] text-[#FFF8EF] border-[#3B2314] shadow-sm"
                            : "bg-[#FFF3E0] text-[#3B2314] border-[#F5D6B3] hover:bg-[#FDEBD0]"
                        }`}
                      >
                        <p className="font-bold">{t("Scan QR Code", "क्यूआर कोड स्कैन")}</p>
                        <p className="text-[10px] opacity-80 mt-0.5">WhatsApp QR scan</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMode("cash")}
                        className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                          paymentMode === "cash"
                            ? "bg-[#3B2314] text-[#FFF8EF] border-[#3B2314] shadow-sm"
                            : "bg-[#FFF3E0] text-[#3B2314] border-[#F5D6B3] hover:bg-[#FDEBD0]"
                        }`}
                      >
                        <p className="font-bold">{t("Pay at Cafe", "रेस्टोरेंट पर नकद")}</p>
                        <p className="text-[10px] opacity-80 mt-0.5">Subject to table availability</p>
                      </button>
                    </div>
                  </div>

                  {/* Special Notes */}
                  <div>
                    <label className="block text-xs font-bold text-[#3B2314] mb-1.5">
                      {t("Special Request / Notes (Optional)", "विशेष अनुरोध / टिप्पणी (वैकल्पिक)")}
                    </label>
                    <textarea
                      name="message"
                      rows={2}
                      placeholder={t(
                        "e.g. Birthday banner setup, less spicy food preference, high chair needed...",
                        "उदा. जन्मदिन सजावट, कम तीखा खाना, विशेष व्यवस्था..."
                      )}
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      className="w-full p-3 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                    />
                  </div>

                  {/* Payment Summary Box */}
                  <div className="bg-[#FFF3E0] p-4 rounded-2xl border border-[#F5D6B3] space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#3B2314]">
                      <span>{t("Table Reservation Hold Deposit", "टेबल एडवांस डिपॉजिट")}:</span>
                      <span className="font-semibold">₹{baseDeposit}</span>
                    </div>

                    {(addCake || addWelcomeDrinks) && (
                      <div className="flex items-center justify-between text-xs text-[#3B2314]">
                        <span>{t("Pre-ordered Add-ons", "प्री-ऑर्डर ऐड-ऑन")}:</span>
                        <span className="font-semibold">₹{cakePrice + drinksPrice}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-emerald-800 font-medium">
                      <span>{t("Deposit Credited in Final Bill", "डिपॉजिट फाइनल बिल में क्रेडिट होगा")}:</span>
                      <span>100% {t("Deductible", "कटौती योग्य")}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm font-bold text-[#3B2314] pt-2 border-t border-[#F5D6B3]">
                      <span>{t("Total Advance Amount to Pay", "भुगतान की जाने वाली कुल अग्रिम राशि")}:</span>
                      <span className="text-[#E8751A] text-base">₹{totalDeposit}</span>
                    </div>
                  </div>

                  {/* Submit Button to WhatsApp */}
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full py-4 px-6 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-base flex items-center justify-center gap-3 shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer active:scale-95"
                  >
                    <Send className="w-5 h-5 fill-white" />
                    <span>
                      {form.sending
                        ? t("Processing Booking...", "बुकिंग प्रोसेस हो रही है...")
                        : t(
                            `Proceed to Pay ₹${totalDeposit} via WhatsApp`,
                            `व्हाट्सएप पर ₹${totalDeposit} का भुगतान करने जाएं`
                          )}
                    </span>
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <p className="text-[11px] text-center text-[#6B4E3D] flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#25D366]" />
                    <span>
                      {t(
                        "Secured WhatsApp Gateway. Instant confirmation by Meraj Ahamed.",
                        "सुरक्षित व्हाट्सएप गेटवे। मेराज अहमद द्वारा तुरंत पुष्टि।"
                      )}
                    </span>
                  </p>
                </form>
              </div>
            </AppearOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
