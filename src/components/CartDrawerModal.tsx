import React, { useState } from "react";
import { X, Plus, Minus, Trash2, Send, ShoppingBag, Truck, ShoppingBag as BagIcon, Utensils, CreditCard, ShieldCheck } from "lucide-react";
import { useCart, type OrderType } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import Media from "@/components/kit/Media";

export default function CartDrawerModal() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalPrice,
    getWhatsAppOrderUrl,
  } = useCart();

  const { lang, t } = useLanguage();

  const [orderType, setOrderType] = useState<OrderType>("Delivery");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMode, setPaymentMode] = useState<"UPI (GPay / PhonePe / Paytm)" | "QR Code Scan" | "Cash / Card on Delivery">("UPI (GPay / PhonePe / Paytm)");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");

  if (!isCartOpen) return null;

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setFormError(t("Please enter your name and phone number.", "कृपया अपना नाम और फ़ोन नंबर दर्ज करें।"));
      return;
    }
    if (orderType === "Delivery" && !address.trim()) {
      setFormError(t("Please enter your delivery address.", "कृपया अपना डिलीवरी का पता दर्ज करें।"));
      return;
    }

    setFormError("");
    const url = getWhatsAppOrderUrl({
      name,
      phone,
      address,
      orderType,
      paymentMode,
      notes,
    });
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#FFF8EF] h-full flex flex-col shadow-2xl relative overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#3B2314] text-[#FFF8EF] flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#E8751A]" />
            <h3 className="font-bold text-lg">{t("Your Order Cart", "आपकी ऑर्डर कार्ट")}</h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-[#FFF3E0] rounded-full flex items-center justify-center mx-auto text-[#E8751A]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-[#6B4E3D] font-medium text-base">
                {t("Your cart is empty right now.", "आपकी कार्ट अभी खाली है।")}
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#E8751A] text-white text-sm font-semibold hover:bg-[#d46613] transition-colors shadow-md"
              >
                {t("Browse Delicious Menu", "स्वादिष्ट मेनू देखें")}
              </button>
            </div>
          ) : (
            <>
              {/* Order Type Selector */}
              <div>
                <label className="block text-xs font-bold text-[#3B2314] uppercase tracking-wider mb-2">
                  {t("Select Order Type", "ऑर्डर का प्रकार चुनें")}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderType("Delivery")}
                    className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl border transition-all text-xs font-medium cursor-pointer ${
                      orderType === "Delivery"
                        ? "bg-[#E8751A] text-white border-[#E8751A] shadow-sm"
                        : "bg-[#FFF3E0] text-[#3B2314] border-[#F5D6B3] hover:bg-[#FDEBD0]"
                    }`}
                  >
                    <Truck className="w-4 h-4 mb-1" />
                    <span>{t("Delivery", "होम डिलीवरी")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType("Takeaway")}
                    className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl border transition-all text-xs font-medium cursor-pointer ${
                      orderType === "Takeaway"
                        ? "bg-[#E8751A] text-white border-[#E8751A] shadow-sm"
                        : "bg-[#FFF3E0] text-[#3B2314] border-[#F5D6B3] hover:bg-[#FDEBD0]"
                    }`}
                  >
                    <BagIcon className="w-4 h-4 mb-1" />
                    <span>{t("Takeaway", "टेकअवे")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType("Dine-in")}
                    className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl border transition-all text-xs font-medium cursor-pointer ${
                      orderType === "Dine-in"
                        ? "bg-[#E8751A] text-white border-[#E8751A] shadow-sm"
                        : "bg-[#FFF3E0] text-[#3B2314] border-[#F5D6B3] hover:bg-[#FDEBD0]"
                    }`}
                  >
                    <Utensils className="w-4 h-4 mb-1" />
                    <span>{t("Dine-in", "डाइन-इन")}</span>
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#F5D6B3] pb-2">
                  <span className="text-xs font-bold uppercase text-[#3B2314]">
                    {t("Items", "सामग्री")} ({cart.length})
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-xs text-[#b3261e] hover:underline cursor-pointer"
                  >
                    {t("Clear All", "सभी हटाएं")}
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 bg-[#FFF3E0] p-2.5 rounded-xl border border-[#F5D6B3] shadow-xs"
                  >
                    <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-[#F5D6B3]">
                      <Media
                        src={item.imageSrc}
                        alt={lang === "hi" ? item.nameHi : item.nameEn}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            item.isVeg ? "bg-green-600" : "bg-red-600"
                          }`}
                          title={item.isVeg ? "Veg" : "Non-Veg"}
                        />
                        <h4 className="font-semibold text-sm text-[#3B2314] truncate">
                          {lang === "hi" ? item.nameHi : item.nameEn}
                        </h4>
                      </div>
                      <p className="text-xs font-bold text-[#E8751A] mt-0.5">
                        ₹{item.price} x {item.quantity} = ₹{item.price * item.quantity}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 bg-[#FFF8EF] rounded-lg p-1 border border-[#F5D6B3]">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 text-[#3B2314] hover:bg-[#FDEBD0] rounded cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold text-[#3B2314] px-1.5 min-w-[1.25rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 text-[#3B2314] hover:bg-[#FDEBD0] rounded cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-gray-400 hover:text-[#b3261e] transition-colors cursor-pointer"
                      title="Delete item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Checkout Customer Form */}
              <form onSubmit={handleWhatsAppCheckout} className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-[#3B2314] uppercase tracking-wider">
                  {t("Customer & Payment Details", "ग्राहक एवं भुगतान विवरण")}
                </h4>

                {formError && (
                  <p className="text-xs text-[#b3261e] font-semibold bg-red-50 p-2 rounded-lg border border-red-200">
                    {formError}
                  </p>
                )}

                <div>
                  <input
                    type="text"
                    required
                    placeholder={t("Your Name *", "आपका नाम *")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-[#3B2314] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    required
                    placeholder={t("Phone Number (WhatsApp) *", "फ़ोन नंबर (व्हाट्सएप) *")}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-[#3B2314] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                  />
                </div>

                {orderType === "Delivery" && (
                  <div>
                    <textarea
                      rows={2}
                      required
                      placeholder={t("Delivery Address in Jaunpur *", "जौनपुर में डिलीवरी का पता *")}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-[#3B2314] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                    />
                  </div>
                )}

                {orderType === "Dine-in" && (
                  <div>
                    <input
                      type="text"
                      placeholder={t("Table Number (Optional)", "टेबल नंबर (वैकल्पिक)")}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-[#3B2314] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                    />
                  </div>
                )}

                {/* Preferred Payment Method */}
                <div>
                  <label className="block text-[11px] font-bold text-[#3B2314] mb-1 flex items-center gap-1">
                    <CreditCard className="w-3.5 h-3.5 text-[#E8751A]" />
                    <span>{t("Payment Method for WhatsApp:", "व्हाट्सएप भुगतान का माध्यम:")}</span>
                  </label>
                  <select
                    value={paymentMode}
                    onChange={(e) => setPaymentMode(e.target.value as "UPI (GPay / PhonePe / Paytm)" | "QR Code Scan" | "Cash / Card on Delivery")}
                    className="w-full text-xs px-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-[#3B2314] focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                  >
                    <option value="UPI (GPay / PhonePe / Paytm)">UPI (Google Pay / PhonePe / Paytm)</option>
                    <option value="QR Code Scan">WhatsApp QR Code Scan</option>
                    <option value="Cash / Card on Delivery">Cash / Card on Delivery</option>
                  </select>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder={t("Special Instructions (Less spicy, extra cheese, etc.)", "विशेष निर्देश (कम तीखा, एक्स्ट्रा चीज़, आदि)")}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 rounded-xl bg-white border border-[#F5D6B3] text-[#3B2314] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E8751A]"
                  />
                </div>

                {/* Bill Summary */}
                <div className="bg-[#FFF3E0] p-3 rounded-xl border border-[#F5D6B3] space-y-1 text-xs text-[#3B2314] font-medium">
                  <div className="flex justify-between">
                    <span>{t("Subtotal", "उप-योग")}:</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t("Delivery / Packing Fee", "डिलीवरी / पैकिंग शुल्क")}:</span>
                    <span className="text-green-600 font-bold">{t("FREE", "मुफ़्त")}</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-[#3B2314] pt-1 border-t border-[#F5D6B3]">
                    <span>{t("Total Amount Payable", "कुल देय राशि")}:</span>
                    <span className="text-[#E8751A]">₹{totalPrice}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="w-4 h-4 fill-white" />
                  <span>{t(`Proceed to Pay ₹${totalPrice} on WhatsApp`, `व्हाट्सएप पर ₹${totalPrice} का भुगतान करने जाएं`)}</span>
                </button>

                <p className="text-[10px] text-center text-[#6B4E3D] flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{t("Directs to WhatsApp chat with Meraj Ahamed (7355642621)", "मेराज अहमद (7355642621) के साथ व्हाट्सएप चैट में ले जाता है")}</span>
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
