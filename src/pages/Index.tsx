import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import MenuShowcase from "@/components/MenuShowcase";
import BentoGrid from "@/components/BentoGrid";
import Atmosphere from "@/components/Atmosphere";
import Testimonials from "@/components/Testimonials";
import Reservation from "@/components/Reservation";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <a href="#menu" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded">
        Skip to content
      </a>
      <Hero />
      <Introduction />
      <MenuShowcase />
      <BentoGrid />
      <Atmosphere />
      <Testimonials />
      <Reservation />
      <Location />
      <Footer />
    </main>
  );
};

export default Index;
