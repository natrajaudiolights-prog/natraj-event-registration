import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Experience from "@/components/landing/Experience";
import Audience from "@/components/landing/Audience";
import EventVenue from "@/components/landing/EventVenue";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";
import MobileRegisterBar from
  "@/components/landing/MobileRegisterBar";

export default function Home() {

  return (
    <>
      <Header />

      <main>

        <Hero />

        <Experience />

        <Audience />

        <EventVenue />

        <FinalCTA />

      </main>

      <Footer />

      <MobileRegisterBar />

    </>
  );
}