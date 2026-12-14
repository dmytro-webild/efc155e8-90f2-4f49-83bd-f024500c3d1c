import { Outlet } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import HeaderNavbar from "@/components/HeaderNavbar";
import CartDrawerModal from "@/components/CartDrawerModal";
import FloatingActions from "@/components/FloatingActions";
import AIChatbot from "@/components/AIChatbot";
import FooterSection from "@/components/FooterSection";

export default function Layout() {
  return (
    <LanguageProvider>
      <CartProvider>
        <div className="relative isolate min-h-svh flex flex-col bg-[#FFF8EF] text-[#3B2314] font-sans">
          <HeaderNavbar />
          <main className="flex-grow">
            <Outlet />
          </main>
          <CartDrawerModal />
          <FloatingActions />
          <AIChatbot />
          <FooterSection />
        </div>
      </CartProvider>
    </LanguageProvider>
  );
}
