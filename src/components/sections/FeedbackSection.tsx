import React, { useState } from "react";
import { Star, Send, CheckCircle2, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteForm } from "@/components/kit/submitForm";
import JoesHeader from "@/components/kit/JoesHeader";
import AppearOnScroll from "@/components/animation/AppearOnScroll";

export default function FeedbackSection() {
  const { t } = useLanguage();
  const form = useSiteForm();

  const [reviewerName, setReviewerName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const reviews = [
    {
      name: "Amit Srivastava",
      roleEn: "Sadar Bazaar Resident",
      roleHi: "सदर बाजार निवासी",
      commentEn: "S.M. Cafe is our go-to evening spot in Jaunpur! Special Cappuccino and Cheese Burst Burger are absolute perfection.",
      commentHi: "एस.एम. कैफे जौनपुर में हमारा पसंदीदा शाम का ठिकाना है! स्पेशल कैपुचीनो और चीज़ बर्स्ट बर्गर बेहतरीन हैं।",
      stars: 5,
    },
    {
      name: "Pooja Verma",
      roleEn: "Family Diner",
      roleHi: "फैमिली गेस्ट",
      commentEn: "The Paneer Butter Masala and Butter Naan were piping hot and delicious. Warm hospitality by Meraj Ahamed & team!",
      commentHi: "पनीर बटर मसाला और बटर नान बहुत ही स्वादिष्ट थे। मेराज अहमद और उनकी टीम का व्यवहार बहुत ही आत्मीय था।",
      stars: 5,
    },
    {
      name: "Rahul Tiwari",
      roleEn: "Regular Guest",
      roleHi: "नियमित ग्राहक",
      commentEn: "Super fast WhatsApp ordering service. Ordered momos and cold coffee, delivered to home fresh and crisp in 25 mins!",
      commentHi: "व्हाट्सएप ऑर्डर सेवा बहुत ही तेज़ है। मोमोज और कोल्ड कॉफ़ी का ऑर्डर दिया, 25 मिनट में घर पर डिलीवरी मिल गई!",
      stars: 5,
    },
  ];

  const handleReviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    form.onSubmit(e);
    setSubmitted(true);
  };

  return (
    <section id="feedback" className="py-20 bg-background relative border-t border-[#F5D6B3]">
      <div className="w-[var(--container)] mx-auto px-4 space-y-12">
        {/* Joes Header */}
        <JoesHeader
          tag={t("Guest Experiences", "ग्राहकों की राय")}
          title={t("What Our Customers Say", "हमारे मेहमान क्या कहते हैं")}
          description={t(
            "Read genuine stories from our food lovers in Jaunpur and share your own feedback with us!",
            "जौनपुर के भोजन प्रेमियों के अनुभव पढ़ें और अपनी राय भी हमारे साथ साझा करें!"
          )}
        />

        {/* Reviews Cards Grid (Reference Glass Card Styling) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <AppearOnScroll key={idx} variant="slide-up" delay={idx * 0.08}>
              <div className="card p-6 rounded-3xl border border-[#F5D6B3] shadow-md flex flex-col justify-between space-y-4 hover:shadow-lg transition-shadow h-full">
                <div className="space-y-3">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(rev.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#E8751A] text-[#E8751A]" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-xs sm:text-sm text-[#3B2314] italic leading-relaxed">
                    "{t(rev.commentEn, rev.commentHi)}"
                  </p>
                </div>

                {/* User Details */}
                <div className="flex items-center gap-3 pt-3 border-t border-[#F5D6B3]">
                  <div className="w-9 h-9 rounded-full bg-[#E8751A]/15 text-[#E8751A] font-bold flex items-center justify-center text-sm shrink-0">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-[#3B2314]">{rev.name}</h3>
                    <span className="text-[10px] text-[#6B4E3D]">
                      {t(rev.roleEn, rev.roleHi)}
                    </span>
                  </div>
                </div>
              </div>
            </AppearOnScroll>
          ))}
        </div>

        {/* Interactive Feedback Form in Reference Glass Container */}
        <AppearOnScroll variant="rotate-scale" delay={0.15}>
          <div className="max-w-2xl mx-auto card p-6 sm:p-8 rounded-3xl border border-[#F5D6B3] shadow-xl">
            {form.honeypot}

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-[#3B2314]">
                {t("Leave Your Feedback", "अपनी राय साझा करें")}
              </h3>
              <p className="text-xs text-[#6B4E3D] mt-1">
                {t(
                  "We cherish every suggestion! Let us know how your visit or delivery was.",
                  "हम आपके हर सुझाव की कद्र करते हैं! हमें बताएं कि आपका अनुभव कैसा रहा।"
                )}
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-base">
                  {t("Thank You for Your Review!", "समीक्षा के लिए धन्यवाद!")}
                </h4>
                <p className="text-xs">
                  {t(
                    "Your feedback has been received and shared with Meraj Ahamed.",
                    "आपकी प्रतिक्रिया प्राप्त हो गई है और मेराज अहमद तक पहुँचा दी गई है।"
                  )}
                </p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B2314] mb-1">
                    {t("Your Name *", "आपका नाम *")}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={t("Enter your name", "अपना नाम लिखें")}
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B2314] mb-1">
                    {t("Rating", "रेटिंग")}
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 text-2xl transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating
                              ? "fill-[#E8751A] text-[#E8751A]"
                              : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B2314] mb-1">
                    {t("Your Experience / Comments *", "आपकी राय / अनुभव *")}
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    placeholder={t(
                      "Tell us what you loved about our food or service...",
                      "बताएं कि आपको हमारा भोजन या सेवा कैसी लगी..."
                    )}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-[#F5D6B3] text-xs text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={form.sending}
                  className="w-full btn-secondary font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E8751A]" />
                  <span>
                    {form.sending
                      ? t("Submitting...", "सबमिट हो रहा है...")
                      : t("Submit Review", "समीक्षा सबमिट करें")}
                  </span>
                </button>
              </form>
            )}
          </div>
        </AppearOnScroll>
      </div>
    </section>
  );
}
