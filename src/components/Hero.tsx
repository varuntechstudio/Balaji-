import { useState } from "react";
import { ArrowRight, Instagram, Facebook, Twitter, Menu, X } from "lucide-react";
import restaurantExterior from "@/assets/restaurant-exterior.jpg";
import MobileMenu from "./MobileMenu";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Full background - restaurant exterior with low opacity */}
      <img
        src={restaurantExterior}
        alt="Balaji Restaurant exterior view at night"
        className="absolute inset-0 w-full h-full object-cover animate-ken-burns opacity-40"
        loading="eager"
      />
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-charcoal/70" />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal/80" />

      {/* Hamburger menu */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-card/10 backdrop-blur-md flex items-center justify-center text-card hover:bg-card/20 transition-all duration-300"
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Kitchen open badge */}
      <div className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full bg-card/10 backdrop-blur-md z-10">
        <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
        <span className="text-card text-xs font-sub tracking-wider uppercase">Kitchen Open</span>
      </div>

      {/* Social icons - left side vertical */}
      <div className="hidden lg:flex flex-col gap-6 absolute left-8 top-1/2 -translate-y-1/2 z-10">
        {[Instagram, Facebook, Twitter].map((Icon, i) => (
          <a
            key={i}
            href="#"
            className="text-primary-foreground/40 hover:text-primary-foreground transition-colors duration-300"
            aria-label={["Instagram", "Facebook", "Twitter"][i]}
          >
            <Icon size={20} />
          </a>
        ))}
      </div>

      {/* Center content - Highlighted restaurant name */}
      <div className="relative z-10 text-center px-6">
        <p className="font-sub text-champagne text-sm md:text-base tracking-[0.4em] uppercase mb-6 animate-fade-in">
          Authentic South Indian Cuisine
        </p>

        <h1 className="font-heading text-primary-foreground text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight mb-2 drop-shadow-2xl"
          style={{ textShadow: "0 4px 40px rgba(0,0,0,0.5), 0 0 80px rgba(201,169,97,0.15)" }}
        >
          BALAJI
        </h1>
        <h2 className="font-heading text-champagne text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[0.2em] uppercase mb-8"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
        >
          RESTAURANT
        </h2>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-16 md:w-24 h-px bg-champagne/50" />
          <span className="text-champagne text-xs font-sub tracking-[0.3em] uppercase">Est. 1998</span>
          <div className="w-16 md:w-24 h-px bg-champagne/50" />
        </div>

        <p className="font-script text-primary-foreground/70 text-xl md:text-2xl mb-10 max-w-lg mx-auto">
          "Where every meal is a celebration of tradition"
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="btn-primary inline-flex items-center gap-3 rounded-none"
          >
            Explore Menu
            <ArrowRight size={18} />
          </a>
          <a
            href="#reserve"
            className="btn-outline-teal border-champagne text-champagne hover:bg-champagne hover:text-charcoal inline-flex items-center gap-3 rounded-none"
          >
            Reserve a Table
          </a>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-primary-foreground/30 text-xs font-sub tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-primary-foreground/20 animate-pulse" />
      </div>

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </section>
  );
};

export default Hero;
