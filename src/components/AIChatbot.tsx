import { useState, useRef, useEffect } from "react";
import {
  Bot,
  Sparkles,
  X,
  Send,
  RotateCcw,
  ChefHat,
  ChevronRight,
  Smile,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { menuItems } from "@/data/menuData";

export interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  textEn: string;
  textHi: string;
  timestamp: string;
  actionButtons?: {
    labelEn: string;
    labelHi: string;
    onClickType?: "menu" | "booking" | "whatsapp" | "call";
  }[];
}

let msgIdCounter = 1;
function getUniqueId() {
  msgIdCounter += 1;
  return `msg-${msgIdCounter}-${Math.random().toString(36).substring(2, 7)}`;
}

function createBotResponse(query: string): ChatMessage {
  const q = query.toLowerCase().trim();
  const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  // 1. Menu & Food Queries
  if (
    q.includes("menu") ||
    q.includes("food") ||
    q.includes("dish") ||
    q.includes("coffee") ||
    q.includes("price") ||
    q.includes("burger") ||
    q.includes("pizza") ||
    q.includes("momos") ||
    q.includes("biryani") ||
    q.includes("paneer") ||
    q.includes("dessert") ||
    q.includes("sweet") ||
    q.includes("खा") ||
    q.includes("मेनू") ||
    q.includes("व्यंजन")
  ) {
    const topItems = menuItems.slice(0, 5);
    const itemListEn = topItems.map((i) => `• ${i.nameEn} - ₹${i.price}`).join("\n");
    const itemListHi = topItems.map((i) => `• ${i.nameHi} - ₹${i.price}`).join("\n");

    return {
      id: getUniqueId(),
      sender: "bot",
      textEn: `Here are some of our popular delicious offerings at S.M. Cafe & Restaurant:\n\n${itemListEn}\n\nWe serve Beverages, Snacks, Main Course, and Sweets!`,
      textHi: `एस.एम. कैफे एंड रेस्टोरेंट में हमारे कुछ लोकप्रिय व्यंजन यहाँ हैं:\n\n${itemListHi}\n\nहम पेय पदार्थ, स्नैक्स, मुख्य व्यंजन और मिठाइयाँ परोसते हैं!`,
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📜 View Full Menu", labelHi: "📜 पूरा मेनू देखें", onClickType: "menu" },
        { labelEn: "🛍️ Order via WhatsApp", labelHi: "🛍️ व्हाट्सएप द्वारा ऑर्डर करें", onClickType: "whatsapp" },
      ],
    };
  }

  // 2. Table Booking Queries
  if (
    q.includes("book") ||
    q.includes("table") ||
    q.includes("reserve") ||
    q.includes("seat") ||
    q.includes("booking") ||
    q.includes("बुक") ||
    q.includes("टेबल") ||
    q.includes("रिजर्व")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "You can reserve a table online in seconds! Select your date, time, number of guests, and seating preference. Payment/deposit is completed securely via WhatsApp (UPI / QR Code / Cash).",
      textHi:
        "आप कुछ ही सेकंड में ऑनलाइन टेबल बुक कर सकते हैं! अपनी तारीख, समय, मेहमानों की संख्या और बैठने की पसंद चुनें। भुगतान/डिपॉजिट व्हाट्सएप (UPI / QR कोड / कैश) के माध्यम से सुरक्षित रूप से पूरा किया जाता है।",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📅 Open Table Booking Form", labelHi: "📅 टेबल बुकिंग फॉर्म खोलें", onClickType: "booking" },
      ],
    };
  }

  // 3. Timings, Delivery, Hours Queries
  if (
    q.includes("time") ||
    q.includes("hour") ||
    q.includes("open") ||
    q.includes("close") ||
    q.includes("delivery") ||
    q.includes("takeaway") ||
    q.includes("समय") ||
    q.includes("खुलने") ||
    q.includes("डिलीवरी")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "🕒 Operating Hours: Open 7 days a week, 10:00 AM to 10:00 PM.\n🚀 Services: Dine-in, Takeaway, Home Delivery, and Table Booking available!",
      textHi:
        "🕒 समय: सप्ताह के 7 दिन, सुबह 10:00 बजे से रात 10:00 बजे तक।\n🚀 सेवाएं: डाइन-इन, टेकअवे, होम डिलीवरी और टेबल बुकिंग उपलब्ध है!",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📞 Call Us Now", labelHi: "📞 अभी कॉल करें", onClickType: "call" },
        { labelEn: "💬 Order on WhatsApp", labelHi: "💬 व्हाट्सएप पर ऑर्डर करें", onClickType: "whatsapp" },
      ],
    };
  }

  // 4. Address, Location, Contact Queries
  if (
    q.includes("location") ||
    q.includes("address") ||
    q.includes("where") ||
    q.includes("map") ||
    q.includes("jaunpur") ||
    q.includes("sadar") ||
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("owner") ||
    q.includes("meraj") ||
    q.includes("पता") ||
    q.includes("कहाँ") ||
    q.includes("लोकेशन") ||
    q.includes("संपर्क")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "📍 Location: Main Market, Sadar Bazaar, Jaunpur, Uttar Pradesh 222002\n👤 Owner: Meraj Ahamed\n📞 Phone & WhatsApp: +91 7355642621\n✉️ Email: smcafe@gmail.com",
      textHi:
        "📍 स्थान: मुख्य बाजार, सदर बाजार, जौनपुर, उत्तर प्रदेश 222002\n👤 मालिक: मिराज अहमद\n📞 फोन और व्हाट्सएप: +91 7355642621\n✉️ ईमेल: smcafe@gmail.com",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📞 Call Direct", labelHi: "📞 सीधा कॉल करें", onClickType: "call" },
        { labelEn: "💬 WhatsApp Chat", labelHi: "💬 व्हाट्सएप चैट", onClickType: "whatsapp" },
      ],
    };
  }

  // 5. Veg / Non-Veg Queries
  if (
    q.includes("veg") ||
    q.includes("vegetarian") ||
    q.includes("non veg") ||
    q.includes("chicken") ||
    q.includes("शाकाहारी") ||
    q.includes("मांसाहारी")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "🥗 We serve 100% fresh Veg dishes (Filter Coffee, Masala Dosa, Idli Sambar, Paneer Butter Masala, Desserts) as well as delicious Non-Veg options (Chettinad Chicken Biryani, Butter Chicken, Chicken Momos).",
      textHi:
        "🥗 हम 100% ताज़ा शाकाहारी व्यंजन (फ़िल्टर कॉफ़ी, मसाला डोसा, इडली सांभर, पनीर बटर मसाला, डेज़र्ट) के साथ-साथ स्वादिष्ट मांसाहारी विकल्प (चेट्टिनाड चिकन बिरयानी, बटर चिकन) भी परोसते हैं।",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "🍽️ View Menu", labelHi: "🍽️ मेनू देखें", onClickType: "menu" },
      ],
    };
  }

  // 6. Greetings
  if (
    q.includes("hi") ||
    q.includes("hello") ||
    q.includes("hey") ||
    q.includes("namaste") ||
    q.includes("नमस्ते") ||
    q.includes("हेलो")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn: "Hello! Welcome to S.M. Cafe & Restaurant! How can I make your experience special today?",
      textHi: "नमस्ते! एस.एम. कैफे एंड रेस्टोरेंट में आपका स्वागत है! आज मैं आपके अनुभव को और खास कैसे बना सकता हूँ?",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "🍽️ View Menu", labelHi: "🍽️ मेनू देखें", onClickType: "menu" },
        { labelEn: "📅 Book a Table", labelHi: "📅 टेबल बुक करें", onClickType: "booking" },
      ],
    };
  }

  // Default Fallback Response
  return {
    id: getUniqueId(),
    sender: "bot",
    textEn:
      "Thank you for asking! I am trained on S.M. Cafe & Restaurant details. You can ask me about our food menu, table bookings, location in Jaunpur, or contact owner Meraj Ahamed at 7355642621.",
    textHi:
      "पूछने के लिए धन्यवाद! मुझे एस.एम. कैफे एंड रेस्टोरेंट के विवरण पर प्रशिक्षित किया गया है। आप मुझसे हमारे भोजन मेनू, टेबल बुकिंग, जौनपुर में स्थान या मालिक मिराज अहमद से 7355642621 पर संपर्क के बारे में पूछ सकते हैं।",
    timestamp: timeStr,
    actionButtons: [
      { labelEn: "🍽️ Browse Menu", labelHi: "🍽️ मेनू ब्राउज़ करें", onClickType: "menu" },
      { labelEn: "💬 Chat on WhatsApp", labelHi: "💬 व्हाट्सएप पर चैट करें", onClickType: "whatsapp" },
    ],
  };
}

const initialMessages: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "bot",
    textEn:
      "Hello! 👋 Welcome to S.M. Cafe & Restaurant AI Assistant. How can I assist you today? Ask me about our menu, special dishes, table reservations, or timings!",
    textHi:
      "नमस्ते! 👋 एस.एम. कैफे एंड रेस्टोरेंट AI सहायक में आपका स्वागत है। आज मैं आपकी क्या सहायता कर सकता हूँ? मुझसे हमारे मेनू, व्यंजनों, टेबल बुकिंग या समय के बारे में पूछें!",
    timestamp: "10:00 AM",
    actionButtons: [
      { labelEn: "🍽️ Explore Menu", labelHi: "🍽️ मेनू देखें", onClickType: "menu" },
      { labelEn: "📅 Book a Table", labelHi: "📅 टेबल बुक करें", onClickType: "booking" },
      { labelEn: "💬 Chat on WhatsApp", labelHi: "💬 व्हाट्सएप पर चैट करें", onClickType: "whatsapp" },
    ],
  },
];

export default function AIChatbot() {
  const { lang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const quickPrompts = [
    { en: "What are your top dishes & prices?", hi: "आपके प्रमुख व्यंजन और कीमतें क्या हैं?" },
    { en: "How do I book a dining table?", hi: "मैं डाइनिंग टेबल कैसे बुक कर सकता हूँ?" },
    { en: "What are your opening hours & address?", hi: "आपके खुलने का समय और पता क्या है?" },
    { en: "Do you offer veg & non-veg options?", hi: "क्या आपके पास वेज और नॉन-वेज विकल्प हैं?" },
  ];

  const handleActionClick = (type?: "menu" | "booking" | "whatsapp" | "call") => {
    if (!type) return;
    if (type === "menu") {
      const el = document.getElementById("menu");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.assign("#menu");
      }
    } else if (type === "booking") {
      const el = document.getElementById("booking");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.assign("#booking");
      }
    } else if (type === "whatsapp") {
      window.open(
        "https://wa.me/917355642621?text=Hi%20S.M.%20Cafe%20%26%20Restaurant,%20I%20have%20an%20inquiry!",
        "_blank",
        "noopener,noreferrer"
      );
    } else if (type === "call") {
      window.open("tel:7355642621", "_self");
    }
  };

  const sendMessage = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: getUniqueId(),
      sender: "user",
      textEn: text,
      textHi: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = createBotResponse(text);
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 600);
  };

  const clearChat = () => {
    setMessages(initialMessages);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 left-5 z-40 px-4 py-3 rounded-full btn-primary shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border-2 border-background cursor-pointer group backdrop-blur-md"
        aria-label="Toggle AI Chatbot"
        title={t("S.M. AI Assistant", "एस.एम. एआई सहायक")}
      >
        <div className="relative flex items-center justify-center">
          <Bot className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <Sparkles className="w-3 h-3 text-amber-200 absolute -top-1.5 -right-2 animate-pulse" />
        </div>
        <span className="text-xs font-bold tracking-wide whitespace-nowrap">
          {t("Chat AI", "एआई चैट")}
        </span>
      </button>

      {/* Chat Window Drawer / Modal */}
      {isOpen && (
        <div className="fixed bottom-20 left-4 sm:left-5 right-4 sm:right-auto w-auto sm:w-[410px] max-w-[calc(100vw-2rem)] z-50 card rounded-[var(--radius-card)] shadow-2xl border border-border flex flex-col overflow-hidden max-h-[82vh] h-[530px] bg-background/95 backdrop-blur-xl animate-in fade-in slide-in-from-bottom duration-300">
          {/* Header */}
          <div className="bg-secondary text-secondary-foreground px-4 py-3.5 flex items-center justify-between border-b border-border/40 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-xs">
                <ChefHat className="w-5 h-5" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-secondary" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm leading-tight flex items-center gap-1.5 text-secondary-foreground">
                  <span>{t("S.M. Cafe AI", "एस.एम. कैफे एआई")}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/80 text-primary-foreground font-semibold uppercase tracking-wider">
                    {t("Online", "ऑनलाइन")}
                  </span>
                </h3>
                <p className="text-[11px] text-secondary-foreground/75 font-normal">
                  {t("Ask anything • English & Hindi", "कुछ भी पूछें • हिंदी और अंग्रेजी")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                title={t("Reset Chat", "चैट रीसेट करें")}
                className="p-1.5 rounded-lg text-secondary-foreground/80 hover:text-secondary-foreground hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title={t("Close", "बंद करें")}
                className="p-1.5 rounded-lg text-secondary-foreground/80 hover:text-secondary-foreground hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/40">
            {messages.map((msg) => {
              const isBot = msg.sender === "bot";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${isBot ? "items-start" : "items-end justify-end"}`}
                >
                  {isBot && (
                    <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs shadow-xs">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className="max-w-[85%] space-y-2">
                    <div
                      className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isBot
                          ? "bg-card text-card-foreground border border-border rounded-tl-xs shadow-xs whitespace-pre-line"
                          : "bg-primary text-primary-foreground rounded-tr-xs shadow-xs"
                      }`}
                    >
                      {lang === "hi" ? msg.textHi : msg.textEn}
                      <div
                        className={`text-[9px] mt-1 text-right font-medium ${
                          isBot ? "text-muted-foreground" : "text-primary-foreground/80"
                        }`}
                      >
                        {msg.timestamp}
                      </div>
                    </div>

                    {/* Action buttons if available */}
                    {isBot && msg.actionButtons && msg.actionButtons.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.actionButtons.map((btn, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleActionClick(btn.onClickType)}
                            className="btn-secondary text-[11px] font-semibold py-1 px-3 rounded-full hover:bg-primary hover:text-primary-foreground border border-border transition-all flex items-center gap-1 cursor-pointer shadow-2xs"
                          >
                            <span>{lang === "hi" ? btn.labelHi : btn.labelEn}</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {!isBot && (
                    <div className="w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center flex-shrink-0 text-xs shadow-xs">
                      <Smile className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-2.5 items-start">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs shadow-xs">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-card border border-border rounded-tl-xs flex items-center gap-1.5 shadow-xs">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Pills */}
          <div className="px-3 py-2 bg-card/60 border-t border-border overflow-x-auto flex gap-1.5 no-scrollbar">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => sendMessage(lang === "hi" ? p.hi : p.en)}
                className="whitespace-nowrap text-[11px] font-medium px-3 py-1.5 rounded-full bg-background hover:bg-primary hover:text-primary-foreground text-foreground border border-border transition-all shrink-0 cursor-pointer shadow-2xs"
              >
                {lang === "hi" ? p.hi : p.en}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-card border-t border-border flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("Ask me anything about S.M. Cafe...", "एस.एम. कैफे के बारे में कुछ भी पूछें...")}
              className="flex-1 bg-background text-foreground placeholder:text-muted-foreground text-xs sm:text-sm px-4 py-2.5 rounded-full border border-input focus:outline-none focus:ring-2 focus:ring-ring transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2.5 rounded-full btn-primary disabled:opacity-40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:cursor-not-allowed shrink-0 shadow-xs"
              title={t("Send Message", "संदेश भेजें")}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
