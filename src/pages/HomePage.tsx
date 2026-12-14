import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="S.M. cafe & Restaurant"
          script="Koramangala"
          labelLeft="Authentic Taste"
          labelRight="South Indian"
          marquee={[
            "Dine-In",
            "Takeaway",
            "Traditional"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-appetizing-ramadan-meal_23-2151182545.jpg?_wi=1"
          imageAlt="ramadan meal spread"
          cta={{
            text: "Reserve Table",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="Our Specialties"
          title="Experience hand-crafted South Indian signature recipes made with authentic spices in Koramangala."
          description="Explore our curated selection of crisp dosas, aromatic filter coffee, and traditional South Indian thalis."
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Dine-in Service",
              description: "Enjoy a warm, authentic South Indian dining atmosphere with family.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-young-friends-restaurant_23-2148395397.jpg",
              imageAlt: "friends dining at a restaurant"
            },
            {
              title: "Takeaway Service",
              description: "Order fresh South Indian meals packed safely to enjoy at home.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-potato-with-vegetables-onions_141793-4652.jpg?_wi=1",
              imageAlt: "potato dish with vegetables"
            },
            {
              title: "Private Events",
              description: "Host gatherings with customized traditional South Indian group menus.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-appetizing-ramadan-meal_23-2151182545.jpg?_wi=2",
              imageAlt: "ramadan meal spread"
            },
            {
              title: "Online Booking",
              description: "Reserve your preferred table quickly for family or business meals.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-couple-eating-cafe_171337-16818.jpg",
              imageAlt: "couple dining at a restaurant"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/medium-shot-young-girl-with-coffee-cup_23-2148773525.jpg"
          imageAlt="Medium shot young girl with coffee cup"
          cta={{
            text: "Reserve Table",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Dining Sets"
          script="taste"
          items={[
            {
              name: "Classic Thali",
              price: "₹350",
              period: "per person",
              description: "Authentic meal with traditional sambar, rasam, seasonal curries, crisp papad, and sweet payasam.",
              specs: [
                {
                  label: "Course",
                  value: "5 Dishes"
                },
                {
                  label: "Type",
                  value: "Vegetarian"
                },
                {
                  label: "Serving",
                  value: "1 Person"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-potato-with-vegetables-onions_141793-4652.jpg?_wi=2",
              imageAlt: "potato dish with vegetables",
              cta: {
                text: "Book a Table",
                href: "#contact-plum-form"
              }
            },
            {
              name: "S.M. Special Feast",
              price: "₹650",
              period: "per person",
              description: "Elaborate multi-course spread featuring signature regional curries, dosas, rasam, and filter coffee.",
              specs: [
                {
                  label: "Course",
                  value: "8 Dishes"
                },
                {
                  label: "Type",
                  value: "Chef Special"
                },
                {
                  label: "Serving",
                  value: "1 Person"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-food-table_23-2150857788.jpg",
              imageAlt: "Delicious food on table",
              cta: {
                text: "Book a Table",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Family Meal",
              price: "₹1800",
              period: "per family",
              description: "Generous platter for four with crisp dosas, idlis, variety rice, gravies, chutneys, and dessert.",
              specs: [
                {
                  label: "Course",
                  value: "10 Dishes"
                },
                {
                  label: "Type",
                  value: "Family Set"
                },
                {
                  label: "Serving",
                  value: "4 Persons"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/lohri-celebration-india_23-2151099088.jpg",
              imageAlt: "lohri celebration sweets",
              cta: {
                text: "Book a Table",
                href: "#contact-plum-form"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Absolutely the best dosa I have had in Koramangala. Crisp ghee roast with perfect coconut chutney.",
              name: "Priya Henderson",
              role: "Regular Diner"
            },
            {
              quote: "The authentic South Indian thali and filter coffee are soul satisfying. Outstanding service every time.",
              name: "Caleb Coleman",
              role: "Koramangala Resident"
            },
            {
              quote: "Wonderful ambiance for family dinners. Fresh ingredients and traditional recipes served with warmth.",
              name: "Grace Carter",
              role: "Local Foodie"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/breakfast-set-table_140725-9329.jpg"
          imageAlt="breakfast set on a table"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Helpful Information"
          script="FAQ"
          ariaLabel="Frequently Asked Questions"
          items={[
            {
              title: "DO YOU ACCEPT ONLINE TABLE RESERVATIONS?",
              description: "Yes, you can easily reserve your table in advance using our online booking form for lunch or dinner."
            },
            {
              title: "IS THE RESTAURANT LGBTQ+ FRIENDLY?",
              description: "Yes, S.M. cafe & Restaurant is proud to be an inclusive and welcoming dining destination for everyone in Koramangala."
            },
            {
              title: "WHAT ARE YOUR DAILY OPERATING HOURS?",
              description: "We are open every day of the week, serving guests for both dine-in and takeaway until 11:30 PM."
            },
            {
              title: "WHERE IS THE RESTAURANT LOCATED?",
              description: "Find us at 12th Main Rd, 3rd Block, Koramangala 3 Block, Bengaluru, Karnataka 560034."
            }
          ]}
          cta={{
            text: "Reserve a Table",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Reserve or Order"
          script="reserve"
          options={[
            "Table Reservation",
            "Takeaway Order",
            "Private Catering"
          ]}
          submitText="Send Request"
          labels={{
            name: "Your Name",
            email: "Email Address",
            enquiry: "Request Type",
            message: "Special Requests",
            sending: "Submitting...",
            sent: "Received!",
            error: "Please try again.",
            thanks: "Thank you! We will confirm your request shortly."
          }}
        />
      </div>
    </>
  );
}
