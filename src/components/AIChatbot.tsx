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
  MapPin,
  Clock,
  Phone,
  Utensils,
  CalendarCheck,
  Truck,
  CreditCard,
  Sparkle,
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
    onClickType?: "menu" | "booking" | "whatsapp" | "call" | "maps";
  }[];
}

let msgIdCounter = 1;
function getUniqueId() {
  msgIdCounter += 1;
  return `msg-${msgIdCounter}-${Math.random().toString(36).substring(2, 7)}`;
}

const googleMapsUrl =
  "https://maps.google.com/?q=Main+Market,+Sadar+Bazaar,+Jaunpur,+Uttar+Pradesh,+222002";

function createBotResponse(query: string): ChatMessage {
  const q = query.toLowerCase().trim();
  const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  // 1. Timings, Hours, Operating Schedule
  if (
    q.includes("time") ||
    q.includes("hour") ||
    q.includes("open") ||
    q.includes("close") ||
    q.includes("schedule") ||
    q.includes("morning") ||
    q.includes("evening") ||
    q.includes("night") ||
    q.includes("sunday") ||
    q.includes("breakfast") ||
    q.includes("lunch") ||
    q.includes("dinner") ||
    q.includes("समय") ||
    q.includes("खुलने") ||
    q.includes("बंद") ||
    q.includes("टाइम") ||
    q.includes("रात") ||
    q.includes("सुबह")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "🕒 S.M. Cafe & Restaurant Operating Hours:\n\n" +
        "• Mon – Sun: 10:00 AM – 10:00 PM (Open 7 Days)\n" +
        "• Dine-in & Takeaway: 10:00 AM – 10:00 PM\n" +
        "• Home Delivery Orders: 10:00 AM – 9:30 PM (Last Order)\n\n" +
        "We serve hot South Indian breakfast, lunch, snacks, coffee, and dinner throughout the day!",
      textHi:
        "🕒 एस.एम. कैफे एंड रेस्टोरेंट खुलने का समय:\n\n" +
        "• सोम – रविवारी: सुबह 10:00 बजे – रात 10:00 बजे (सप्ताह के 7 दिन)\n" +
        "• डाइन-इन एवं टेकअवे: सुबह 10:00 बजे – रात 10:00 बजे\n" +
        "• होम डिलीवरी ऑर्डर: सुबह 10:00 बजे – रात 9:30 बजे (अंतिम ऑर्डर)\n\n" +
        "हम पूरे दिन गरमा-गरम साउथ इंडियन नाश्ता, लंच, स्नैक्स, कॉफ़ी और डिनर परोसते हैं!",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📅 Book a Table", labelHi: "📅 टेबल बुक करें", onClickType: "booking" },
        { labelEn: "📞 Call Restaurant", labelHi: "📞 कैफे को कॉल करें", onClickType: "call" },
      ],
    };
  }

  // 2. Location, Address, Landmarks, Parking, Maps, Directions
  if (
    q.includes("location") ||
    q.includes("address") ||
    q.includes("where") ||
    q.includes("map") ||
    q.includes("direction") ||
    q.includes("reach") ||
    q.includes("sadar") ||
    q.includes("jaunpur") ||
    q.includes("parking") ||
    q.includes("landmark") ||
    q.includes("पता") ||
    q.includes("कहाँ") ||
    q.includes("लोकेशन") ||
    q.includes("रास्ता") ||
    q.includes("पार्किंग") ||
    q.includes("जौनपुर") ||
    q.includes("मैप")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "📍 Restaurant Location & Address:\n\n" +
        "Main Market, Sadar Bazaar, Jaunpur, Uttar Pradesh - 222002\n\n" +
        "🚗 Landmarks & Accessibility:\n" +
        "Located right in the heart of Sadar Bazaar main market. Easy auto/cab connectivity and safe vehicle parking space available nearby!",
      textHi:
        "📍 रेस्टोरेंट का पता और स्थान:\n\n" +
        "मुख्य बाजार, सदर बाजार, जौनपुर, उत्तर प्रदेश - 222002\n\n" +
        "🚗 लैंडमार्क और सुविधा:\n" +
        "सदर बाजार के मुख्य बाजार के केंद्र में स्थित। आसान ऑटो/कैब पहुंच और पास में सुरक्षित वाहन पार्किंग की सुविधा उपलब्ध है!",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "🗺️ Open Google Maps", labelHi: "🗺️ गूगल मैप्स खोलें", onClickType: "maps" },
        { labelEn: "📞 Call for Directions", labelHi: "📞 रास्ते के लिए कॉल करें", onClickType: "call" },
      ],
    };
  }

  // 3. Menu, Food, Specialties, Prices
  if (
    q.includes("menu") ||
    q.includes("food") ||
    q.includes("dish") ||
    q.includes("coffee") ||
    q.includes("price") ||
    q.includes("rate") ||
    q.includes("cost") ||
    q.includes("dosa") ||
    q.includes("idli") ||
    q.includes("thali") ||
    q.includes("paneer") ||
    q.includes("biryani") ||
    q.includes("sweet") ||
    q.includes("chai") ||
    q.includes("snack") ||
    q.includes("खा") ||
    q.includes("मेनू") ||
    q.includes("व्यंजन") ||
    q.includes("कीमत") ||
    q.includes("दाम") ||
    q.includes("कॉफ़ी")
  ) {
    const topItems = menuItems.slice(0, 6);
    const itemListEn = topItems.map((i) => `• ${i.nameEn} — ₹${i.price}`).join("\n");
    const itemListHi = topItems.map((i) => `• ${i.nameHi} — ₹${i.price}`).join("\n");

    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        `📜 Top Recommended Dishes & Pricing:\n\n${itemListEn}\n\n` +
        "✨ Items start from just ₹30! We serve South Indian Tiffin, Filter Coffee, Main Courses, Biryani, and Sweets.",
      textHi:
        `📜 लोकप्रिय व्यंजन और दरें:\n\n${itemListHi}\n\n` +
        "✨ व्यंजन केवल ₹30 से शुरू होते हैं! हम साउथ इंडियन टिफिन, फ़िल्टर कॉफ़ी, मुख्य व्यंजन, बिरयानी और मिठाइयाँ परोसते हैं।",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📜 View Full Menu", labelHi: "📜 पूरा मेनू देखें", onClickType: "menu" },
        { labelEn: "🛍️ Order on WhatsApp", labelHi: "🛍️ व्हाट्सएप पर ऑर्डर करें", onClickType: "whatsapp" },
      ],
    };
  }

  // 4. Table Booking, Reservations & Group Seating
  if (
    q.includes("book") ||
    q.includes("table") ||
    q.includes("reserve") ||
    q.includes("seat") ||
    q.includes("booking") ||
    q.includes("party") ||
    q.includes("birthday") ||
    q.includes("celebration") ||
    q.includes("hall") ||
    q.includes("बुक") ||
    q.includes("टेबल") ||
    q.includes("रिजर्व") ||
    q.includes("पार्टी") ||
    q.includes("सीट")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "📅 Table Reservations & Dining Booking:\n\n" +
        "• Reserve a table in under 1 minute directly on our website!\n" +
        "• Select date, preferred time slot, guest count (1 to 20+ people), and indoor/AC seating preferences.\n" +
        "• Instant reservation confirmation and payment deposit via WhatsApp (UPI / Cash).",
      textHi:
        "📅 टेबल बुकिंग एवं डाइनिग आरक्षण:\n\n" +
        "• हमारी वेबसाइट पर 1 मिनट के अंदर सीधे टेबल रिजर्व करें!\n" +
        "• तिथि, समय, मेहमानों की संख्या (1 से 20+ लोग) और इंदौर/एसी सीट चुनें।\n" +
        "• व्हाट्सएप (UPI / कैश) के माध्यम से तुरंत बुकिंग पुष्टि और जमा राशि।",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📅 Book Table Now", labelHi: "📅 अभी टेबल बुक करें", onClickType: "booking" },
        { labelEn: "💬 WhatsApp Confirmation", labelHi: "💬 व्हाट्सएप पुष्टि", onClickType: "whatsapp" },
      ],
    };
  }

  // 5. Delivery, Takeaway, Parcel & Shipping
  if (
    q.includes("delivery") ||
    q.includes("deliver") ||
    q.includes("takeaway") ||
    q.includes("parcel") ||
    q.includes("pack") ||
    q.includes("zomato") ||
    q.includes("swiggy") ||
    q.includes("home delivery") ||
    q.includes("डिलीवरी") ||
    q.includes("होम डिलीवरी") ||
    q.includes("टेकअवे") ||
    q.includes("पार्सल")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "🚚 Direct Home Delivery & Takeaway Services:\n\n" +
        "• Delivery Radius: Across Jaunpur city area\n" +
        "• Estimated Delivery Time: 30 – 45 minutes\n" +
        "• Minimum Delivery Order: ₹150\n" +
        "• Special Offer: FREE Home Delivery on orders above ₹500!\n" +
        "• You can add items to your online cart and order straight via WhatsApp.",
      textHi:
        "🚚 होम डिलीवरी और टेकअवे सेवाएं:\n\n" +
        "• डिलीवरी क्षेत्र: पूरे जौनपुर शहर क्षेत्र में\n" +
        "• अनुमानित डिलीवरी समय: 30 – 45 मिनट\n" +
        "• न्यूनतम ऑर्डर: ₹150\n" +
        "• विशेष ऑफर: ₹500 से अधिक के ऑर्डर पर मुफ़्त होम डिलीवरी!\n" +
        "• आप हमारी वेबसाइट से कार्ट में आइटम जोड़कर सीधे व्हाट्सएप पर ऑर्डर कर सकते हैं।",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "🍽️ Order Food Online", labelHi: "🍽️ ऑनलाइन भोजन ऑर्डर करें", onClickType: "menu" },
        { labelEn: "💬 WhatsApp Delivery Order", labelHi: "💬 व्हाट्सएप डिलीवरी ऑर्डर", onClickType: "whatsapp" },
      ],
    };
  }

  // 6. Veg / Non-Veg / Halal / Special Dietary Requirements
  if (
    q.includes("veg") ||
    q.includes("vegetarian") ||
    q.includes("non veg") ||
    q.includes("non-veg") ||
    q.includes("chicken") ||
    q.includes("halal") ||
    q.includes("jain") ||
    q.includes("pure veg") ||
    q.includes("शाकाहारी") ||
    q.includes("मांसाहारी") ||
    q.includes("चिकन") ||
    q.includes("वेज")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "🥗 Dietary & Food Varieties:\n\n" +
        "• 100% Pure Veg Dishes: Filter Coffee, Crispy Dosa, Idli Sambar, Paneer Butter Masala & Desserts.\n" +
        "• Delicious Non-Veg Specialties: Chettinad Chicken Biryani, Butter Chicken & Chicken Momos.\n" +
        "• All dishes are prepared with strict hygiene, fresh ingredients, and authentic taste!",
      textHi:
        "🥗 भोजन की किस्में एवं शुद्धता:\n\n" +
        "• 100% शुद्ध शाकाहारी विकल्प: फ़िल्टर कॉफ़ी, क्रिस्पी डोसा, इडली सांभर, पनीर बटर मसाला व मिठाइयाँ।\n" +
        "• स्वादिष्ट मांसाहारी व्यंजन: चेट्टिनाड चिकन बिरयानी, बटर चिकन व चिकन मोमोज।\n" +
        "• सभी व्यंजन पूर्ण स्वच्छता, ताज़ी सामग्री और प्रामाणिक स्वाद से बनाए जाते हैं!",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "🍽️ Browse Menu Categories", labelHi: "🍽️ मेनू श्रेणियां देखें", onClickType: "menu" },
      ],
    };
  }

  // 7. Payment Methods (Cash, UPI, Cards, WhatsApp Pay)
  if (
    q.includes("payment") ||
    q.includes("pay") ||
    q.includes("cash") ||
    q.includes("upi") ||
    q.includes("phonepe") ||
    q.includes("gpay") ||
    q.includes("paytm") ||
    q.includes("card") ||
    q.includes("qr") ||
    q.includes("भुगतान") ||
    q.includes("पेमेंट") ||
    q.includes("कैश") ||
    q.includes("यूपीआई")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "💳 Accepted Payment Options:\n\n" +
        "• Cash on Delivery / Counter Cash\n" +
        "• Instant UPI (PhonePe, Google Pay, Paytm, BHIM)\n" +
        "• Direct QR Code scanning for table orders & delivery\n" +
        "• Credit & Debit Cards accepted at counter",
      textHi:
        "💳 स्वीकार्य भुगतान विधियां:\n\n" +
        "• कैश ऑन डिलीवरी / काउंटर कैश\n" +
        "• इंस्टेंट यूपीआई (PhonePe, Google Pay, Paytm, BHIM)\n" +
        "• टेबल ऑर्डर और डिलीवरी के लिए क्यूआर कोड स्कैनिंग\n" +
        "• काउंटर पर क्रेडिट और डेबिट कार्ड स्वीकार्य",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "💬 Order & Pay via WhatsApp", labelHi: "💬 व्हाट्सएप से ऑर्डर व भुगतान", onClickType: "whatsapp" },
      ],
    };
  }

  // 8. Contact Information, Owner Details, Support
  if (
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("call") ||
    q.includes("whatsapp") ||
    q.includes("owner") ||
    q.includes("meraj") ||
    q.includes("email") ||
    q.includes("number") ||
    q.includes("संपर्क") ||
    q.includes("फोन") ||
    q.includes("मालिक") ||
    q.includes("कॉल")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "📞 Restaurant Contact & Owner Info:\n\n" +
        "👤 Owner: Meraj Ahamed\n" +
        "📱 Phone & WhatsApp: +91 7355642621\n" +
        "✉️ Email: smcafe@gmail.com\n" +
        "📍 Address: Main Market, Sadar Bazaar, Jaunpur, Uttar Pradesh 222002",
      textHi:
        "📞 रेस्टोरेंट संपर्क और मालिक का विवरण:\n\n" +
        "👤 मालिक: मिराज अहमद\n" +
        "📱 फोन और व्हाट्सएप: +91 7355642621\n" +
        "✉️ ईमेल: smcafe@gmail.com\n" +
        "📍 पता: मुख्य बाजार, सदर बाजार, जौनपुर, उत्तर प्रदेश 222002",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📞 Call Owner Direct", labelHi: "📞 मालिक को सीधा कॉल करें", onClickType: "call" },
        { labelEn: "💬 Chat on WhatsApp", labelHi: "💬 व्हाट्सएप चैट", onClickType: "whatsapp" },
      ],
    };
  }

  // 9. Amenities, AC, Wi-Fi, Ambiance & Family Facilities
  if (
    q.includes("wifi") ||
    q.includes("wi-fi") ||
    q.includes("ac") ||
    q.includes("air condition") ||
    q.includes("facility") ||
    q.includes("amenity") ||
    q.includes("washroom") ||
    q.includes("clean") ||
    q.includes("atmosphere") ||
    q.includes("ambiance") ||
    q.includes("सुविधा") ||
    q.includes("वाइफाइ") ||
    q.includes("एसी")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "🌟 Restaurant Amenities & Guest Comfort:\n\n" +
        "❄️ 100% Fully Air-Conditioned Dining Space\n" +
        "📶 Free High-Speed Wi-Fi for Customers\n" +
        "👨‍👩‍👧‍👦 Family-Friendly Seating Area\n" +
        "🧼 Clean & Sanitized Restrooms\n" +
        "🎶 Relaxing Ambient Music & Cozy Decor",
      textHi:
        "🌟 सुविधाएं और ग्राहक आराम:\n\n" +
        "❄️ 100% पूरी तरह से वातानुकूलित (AC) डाइनिंग एरिया\n" +
        "📶 ग्राहकों के लिए मुफ़्त हाई-स्पीड वाई-फ़ाई\n" +
        "👨‍👩‍👧‍👦 परिवार के लिए आरामदायक बैठने का स्थान\n" +
        "🧼 साफ़ और सेनेटाइज़्ड रेस्टरूम\n" +
        "🎶 आरामदायक बैकग्राउंड संगीत और सुंदर सजावट",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📅 Reserve Table", labelHi: "📅 टेबल बुक करें", onClickType: "booking" },
      ],
    };
  }

  // 10. Offers, Catering & Bulk Orders
  if (
    q.includes("offer") ||
    q.includes("discount") ||
    q.includes("deal") ||
    q.includes("catering") ||
    q.includes("bulk") ||
    q.includes("event") ||
    q.includes("ऑफ़र") ||
    q.includes("छूट") ||
    q.includes("कैटरिंग")
  ) {
    return {
      id: getUniqueId(),
      sender: "bot",
      textEn:
        "🎉 Special Offers & Event Catering:\n\n" +
        "• FREE Delivery on all orders above ₹500!\n" +
        "• We accept Party Orders & Catering for Birthdays, Anniversaries, Corporate Meetings, and Weddings.\n" +
        "• Special group discounts available for large party orders!",
      textHi:
        "🎉 विशेष ऑफ़र और इवेंट कैटरिंग:\n\n" +
        "• ₹500 से अधिक के सभी ऑर्डर पर मुफ़्त डिलीवरी!\n" +
        "• हम जन्मदिन, सालगिरह और कॉर्पोरेट मीटिंग्स के लिए पार्टी ऑर्डर और कैटरिंग स्वीकार करते हैं।\n" +
        "• बड़े पार्टी ऑर्डर पर विशेष समूह छूट उपलब्ध है!",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "💬 Inquire via WhatsApp", labelHi: "💬 व्हाट्सएप से पूछताछ करें", onClickType: "whatsapp" },
        { labelEn: "📞 Call Direct", labelHi: "📞 सीधा कॉल करें", onClickType: "call" },
      ],
    };
  }

  // 11. Greetings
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
      textEn: "Hello! Welcome to S.M. Cafe & Restaurant! I am your AI assistant. How can I help you today? You can ask about our menu, timings, location, delivery, or book a table!",
      textHi: "नमस्ते! एस.एम. कैफे एंड रेस्टोरेंट में आपका स्वागत है! मैं आपका AI सहायक हूँ। आज मैं आपकी क्या मदद कर सकता हूँ? आप हमारे मेनू, समय, स्थान, डिलीवरी या टेबल बुकिंग के बारे में पूछ सकते हैं!",
      timestamp: timeStr,
      actionButtons: [
        { labelEn: "📜 Browse Menu", labelHi: "📜 मेनू देखें", onClickType: "menu" },
        { labelEn: "📅 Book Table", labelHi: "📅 टेबल बुक करें", onClickType: "booking" },
        { labelEn: "📍 Get Location", labelHi: "📍 स्थान देखें", onClickType: "maps" },
      ],
    };
  }

  // Fallback / Default intelligent response
  return {
    id: getUniqueId(),
    sender: "bot",
    textEn:
      "Thank you for reaching out! I am trained on all details of S.M. Cafe & Restaurant.\n\n" +
      "You can ask me about:\n" +
      "• 📍 Location, Map & Directions (Sadar Bazaar, Jaunpur)\n" +
      "• 🕒 Opening Hours & Timings (10 AM – 10 PM daily)\n" +
      "• 📜 Menu Items & Prices (Coffee, Dosa, Meals, Sweets)\n" +
      "• 📅 Table Reservations & Party Seating\n" +
      "• 🚚 Home Delivery, Minimum Order & Offers\n" +
      "• 💳 Payment Methods (Cash, UPI, Cards)\n" +
      "• 📞 Contacting owner Meraj Ahamed (+91 7355642621)",
    textHi:
      "संपर्क करने के लिए धन्यवाद! मुझे एस.एम. कैफे एंड रेस्टोरेंट की सभी जानकारी पर प्रशिक्षित किया गया है।\n\n" +
      "आप मुझसे इनके बारे में पूछ सकते हैं:\n" +
      "• 📍 स्थान, नक्शा और रास्ता (सदर बाजार, जौनपुर)\n" +
      "• 🕒 खुलने का समय और समय तालिका (सुबह 10 से रात 10 बजे)\n" +
      "• 📜 मेनू व्यंजन और दरें (कॉफ़ी, डोसा, थाली, मिठाइयाँ)\n" +
      "• 📅 टेबल बुकिंग और पार्टी रिजर्वेशन\n" +
      "• 🚚 होम डिलीवरी, न्यूनतम ऑर्डर और ऑफ़र\n" +
      "• 💳 भुगतान की विधियां (कैश, यूपीआई, कार्ड)\n" +
      "• 📞 मालिक मिराज अहमद से संपर्क (+91 7355642621)",
    timestamp: timeStr,
    actionButtons: [
      { labelEn: "📜 Explore Menu", labelHi: "📜 मेनू देखें", onClickType: "menu" },
      { labelEn: "📅 Book Table", labelHi: "📅 टेबल बुक करें", onClickType: "booking" },
      { labelEn: "💬 Chat on WhatsApp", labelHi: "💬 व्हाट्सएप चैट", onClickType: "whatsapp" },
    ],
  };
}

const initialMessages: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "bot",
    textEn:
      "Hello! 👋 Welcome to S.M. Cafe & Restaurant AI Assistant!\n\n" +
      "I am ready to help you with restaurant timings, location & directions, food menu & prices, table booking, or home delivery options.",
    textHi:
      "नमस्ते! 👋 एस.एम. कैफे एंड रेस्टोरेंट AI सहायक में आपका स्वागत है!\n\n" +
      "मैं रेस्टोरेंट के समय, स्थान व रास्ते, मेनू और कीमतों, टेबल बुकिंग या होम डिलीवरी विकल्पों के बारे में आपकी सहायता करने के लिए तैयार हूँ।",
    timestamp: "10:00 AM",
    actionButtons: [
      { labelEn: "🕒 Timings", labelHi: "🕒 समय तालिका", onClickType: "menu" },
      { labelEn: "📍 Location Map", labelHi: "📍 स्थान नक्शा", onClickType: "maps" },
      { labelEn: "📅 Book Table", labelHi: "📅 टेबल बुक करें", onClickType: "booking" },
      { labelEn: "💬 Order on WhatsApp", labelHi: "💬 व्हाट्सएप पर ऑर्डर", onClickType: "whatsapp" },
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
    {
      icon: Clock,
      en: "What are your opening hours & timings?",
      hi: "आपके खुलने का समय क्या है?",
    },
    {
      icon: MapPin,
      en: "Where is the restaurant located in Jaunpur?",
      hi: "जौनपुर में रेस्टोरेंट कहाँ स्थित है?",
    },
    {
      icon: Utensils,
      en: "What are your top food items & prices?",
      hi: "आपके मुख्य भोजन और कीमतें क्या हैं?",
    },
    {
      icon: CalendarCheck,
      en: "How do I reserve a dining table?",
      hi: "मैं डाइनिंग टेबल कैसे रिजर्व कर सकता हूँ?",
    },
    {
      icon: Truck,
      en: "Do you offer home delivery in Jaunpur?",
      hi: "क्या आप जौनपुर में होम डिलीवरी प्रदान करते हैं?",
    },
    {
      icon: CreditCard,
      en: "What payment methods do you accept?",
      hi: "आप कौन सी भुगतान विधियां स्वीकार करते हैं?",
    },
    {
      icon: Phone,
      en: "How can I contact owner Meraj Ahamed?",
      hi: "मालिक मिराज अहमद से कैसे संपर्क करें?",
    },
    {
      icon: Sparkle,
      en: "What amenities (AC, Wi-Fi) do you have?",
      hi: "आपके पास क्या सुविधाएं (AC, Wi-Fi) हैं?",
    },
  ];

  const handleActionClick = (type?: "menu" | "booking" | "whatsapp" | "call" | "maps") => {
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
        "https://wa.me/917355642621?text=Hi%20S.M.%20Cafe%20%26%20Restaurant,%20I%20have%20a%20question!",
        "_blank",
        "noopener,noreferrer"
      );
    } else if (type === "call") {
      window.open("tel:7355642621", "_self");
    } else if (type === "maps") {
      window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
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
    }, 500);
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
        <div className="fixed bottom-20 left-4 sm:left-5 right-4 sm:right-auto w-auto sm:w-[420px] max-w-[calc(100vw-2rem)] z-50 card rounded-[var(--radius-card)] shadow-2xl border border-border flex flex-col overflow-hidden max-h-[85vh] h-[550px] bg-background/95 backdrop-blur-xl animate-in fade-in slide-in-from-bottom duration-300">
          {/* Header */}
          <div className="bg-secondary text-secondary-foreground px-4 py-3.5 flex items-center justify-between border-b border-border/40 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-xs">
                <ChefHat className="w-5 h-5" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-secondary animate-pulse" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm leading-tight flex items-center gap-1.5 text-secondary-foreground">
                  <span>{t("S.M. Cafe AI Assistant", "एस.एम. कैफे एआई सहायक")}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/80 text-primary-foreground font-semibold uppercase tracking-wider">
                    {t("Online", "ऑनलाइन")}
                  </span>
                </h3>
                <p className="text-[11px] text-secondary-foreground/80 font-normal">
                  {t("Smart Restaurant Info • EN & HI", "स्मार्ट रेस्टोरेंट जानकारी • हिंदी एवं अंग्रेजी")}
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

                  <div className="max-w-[88%] space-y-2">
                    <div
                      className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isBot
                          ? "bg-card text-card-foreground border border-border rounded-tl-xs shadow-xs whitespace-pre-line"
                          : "bg-primary text-primary-foreground rounded-tr-xs shadow-xs"
                      }`}
                    >
                      {lang === "hi" ? msg.textHi : msg.textEn}
                      <div
                        className={`text-[9px] mt-1.5 text-right font-medium ${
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
                            className="btn-secondary text-[11px] font-semibold py-1.5 px-3 rounded-full hover:bg-primary hover:text-primary-foreground border border-border transition-all flex items-center gap-1 cursor-pointer shadow-2xs"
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

          {/* Quick Suggestions Chips Bar */}
          <div className="px-3 py-2 bg-card/70 border-t border-border overflow-x-auto flex gap-1.5 no-scrollbar">
            {quickPrompts.map((p, idx) => {
              const IconComp = p.icon;
              return (
                <button
                  key={idx}
                  onClick={() => sendMessage(lang === "hi" ? p.hi : p.en)}
                  className="whitespace-nowrap text-[11px] font-semibold px-3 py-1.5 rounded-full bg-background hover:bg-primary hover:text-primary-foreground text-foreground border border-border transition-all shrink-0 cursor-pointer shadow-2xs flex items-center gap-1.5"
                >
                  <IconComp className="w-3 h-3 text-primary group-hover:text-primary-foreground shrink-0" />
                  <span>{lang === "hi" ? p.hi : p.en}</span>
                </button>
              );
            })}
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
              placeholder={t("Ask about timing, location, menu...", "समय, स्थान, मेनू के बारे में पूछें...")}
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
