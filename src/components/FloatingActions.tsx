import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function FloatingActions() {
  const { totalItems, setIsCartOpen, toast } = useCart();

  return (
    <>
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#3B2314] text-[#FFF8EF] px-5 py-2.5 rounded-full shadow-2xl border border-[#E8751A] text-xs font-semibold animate-in fade-in slide-in-from-bottom duration-200 flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-[#E8751A]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Floating Action Buttons Container */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Mobile Cart Trigger */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="lg:hidden relative p-3.5 rounded-full bg-[#E8751A] text-white shadow-xl hover:scale-105 active:scale-95 transition-transform flex items-center justify-center cursor-pointer"
          aria-label="Cart"
        >
          <ShoppingBag className="w-6 h-6" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#3B2314] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
              {totalItems}
            </span>
          )}
        </button>

        {/* Call Button */}
        <a
          href="tel:7355642621"
          className="p-3.5 rounded-full bg-[#3B2314] text-white shadow-xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center group"
          title="Call S.M. Cafe & Restaurant"
          aria-label="Call Us"
        >
          <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/917355642621?text=Hi%20S.M.%20Cafe%20%26%20Restaurant,%20I%20have%20an%20inquiry!"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center group"
          title="Chat on WhatsApp"
          aria-label="WhatsApp Chat"
        >
          <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        </a>
      </div>
    </>
  );
}
