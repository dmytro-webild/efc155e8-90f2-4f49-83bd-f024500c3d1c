import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="S.M. cafe & Restaurant"
          cta={{
            text: "Reserve Table",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="S.M. cafe & Restaurant"
          phone="+91 80 4123 8890"
          email=""
          address={[
            "12th Main Rd, 3rd Block, Koramangala",
            "Bengaluru, Karnataka 560034"
          ]}
          columns={[
            {
              title: "Dining",
              links: [
                {
                  text: "Signature Menu",
                  href: "#statement"
                },
                {
                  text: "Dining Options",
                  href: "#services"
                },
                {
                  text: "Special Packages",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Visit",
              links: [
                {
                  text: "Guest Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Helpful Details",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Reserve Table",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Order Takeaway",
                  href: "#contact-plum-form"
                }
              ]
            }
          ]}
          legal="S.M. cafe & Restaurant 2026. All rights reserved."
          toTopText="To top"
        />
      </footer>
    </div>
  );
}
