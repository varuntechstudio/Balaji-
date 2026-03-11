import { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import interior from "@/assets/restaurant-interior.jpg";
import heroChef from "@/assets/hero-chef.jpg";
import thali from "@/assets/thali.jpg";

const slides = [
  { image: interior, caption: "Contemporary Elegance" },
  { image: heroChef, caption: "The Art of Preparation" },
  { image: thali, caption: "A Feast for the Senses" },
];

const Atmosphere = () => {
  const [current, setCurrent] = useState(0);
  const ref = useScrollReveal();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden" ref={ref}>
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.caption}
            className={`w-full h-full object-cover ${i === current ? "animate-ken-burns" : ""}`}
            style={{ filter: "saturate(0.85)" }}
            loading="lazy"
          />
        </div>
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-teal/80 via-transparent to-charcoal/30" />

      {/* Caption */}
      <div className="absolute bottom-16 left-6 md:left-16 z-10">
        <p className="font-heading text-primary-foreground text-3xl md:text-5xl font-bold tracking-tight">
          {slides[current].caption}
        </p>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 right-6 md:right-16 flex gap-3 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === current ? "bg-champagne w-8" : "bg-primary-foreground/30"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Atmosphere;
