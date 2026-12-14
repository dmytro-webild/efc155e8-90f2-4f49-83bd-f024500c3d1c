import { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, Globe, UtensilsCrossed, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

export default function HeaderNavbar() {
  const { lang, toggleLang, t } = useLanguage();
  const { totalItems, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", labelEn: "Home", labelHi: "होम" },
    { href: "#menu", labelEn: "Menu", labelHi: "मेनू" },
    { href: "#order", labelEn: "Order", labelHi: "ऑर्डर करें" },
    { href: "#booking", labelEn: "Book Table", labelHi: "टेबल बुक करें" },
    { href: "#about", labelEn: "About", labelHi: "हमारे बारे में" },
    { href: "#gallery", labelEn: "Gallery", labelHi: "गैलरी" },
    { href: "#feedback", labelEn: "Reviews", labelHi: "समीक्षाएं" },
    { href: "#contact", labelEn: "Contact", labelHi: "संपर्क करें" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFF8EF]/95 backdrop-blur-md shadow-md py-3"
          : "bg-[#FFF8EF] py-4 border-b border-[#F5D6B3]"
      }`}
    >
      <div className="w-[var(--container)] mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-[#E8751A] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <UtensilsCrossed className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-lg md:text-xl text-[#3B2314] tracking-tight block leading-none">
              S.M. Cafe & Restaurant
            </span>
            <span className="text-[0.7rem] text-[#E8751A] font-medium tracking-wider block mt-0.5">
              {t("Great Food. Great Vibes.", "स्वादिष्ट भोजन। शानदार माहौल।")}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-full text-sm font-medium text-[#3B2314] hover:text-[#E8751A] hover:bg-[#FFF3E0] transition-colors"
            >
              {t(link.labelEn, link.labelHi)}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF3E0] hover:bg-[#FDEBD0] text-[#3B2314] text-xs font-semibold border border-[#F5D6B3] transition-colors cursor-pointer"
            title="Toggle Language / भाषा बदलें"
          >
            <Globe className="w-3.5 h-3.5 text-[#E8751A]" />
            <span>{lang === "en" ? "हिंदी" : "English"}</span>
          </button>

          {/* Quick Table Booking CTA */}
          <a
            href="#booking"
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3B2314] text-[#FFF8EF] hover:bg-[#E8751A] text-xs font-semibold transition-colors shadow-sm"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{t("Book Table", "टेबल बुक करें")}</span>
          </a>

          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-full bg-[#E8751A] text-white hover:bg-[#d46613] transition-colors shadow-sm cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#3B2314] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#3B2314] hover:bg-[#FFF3E0] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFF8EF] border-b border-[#F5D6B3] px-6 py-4 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text.base font-medium text-[#3B2314] hover:text-[#E8751A] hover:pl-2 transition-all border-b border-[#FFF3E0] last:border-0"
            >
              {t(link.labelEn, link.labelHi)}
            </a>
          ))}
          <div className="pt-2 flex items-center gap-3">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-full bg-[#E8751A] text-white font-semibold text-sm shadow-md"
            >
              {t("Book a Table Now", "अभी टेबल बुक करें")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
