import { BookingForm } from "./components/BookingForm.tsx";
import { Contacts } from "./components/Contacts.tsx";
import { Faq } from "./components/Faq.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { Hero } from "./components/Hero.tsx";
import { HowItWorks } from "./components/HowItWorks.tsx";
import { Reviews } from "./components/Reviews.tsx";
import { Services } from "./components/Services.tsx";
import { StickyCta } from "./components/StickyCta.tsx";
import { WhyUs } from "./components/WhyUs.tsx";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-brass focus:px-4 focus:py-2 focus:text-brass-ink"
      >
        К содержанию
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <WhyUs />
        <HowItWorks />
        <Reviews />
        <Contacts />
        <Faq />
        <BookingForm />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
