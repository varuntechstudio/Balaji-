import { useEffect, useState } from "react";
import { Leaf, Star } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import chefPortrait from "@/assets/chef-portrait.jpg";
import spices from "@/assets/spices.jpg";
import filterCoffee from "@/assets/filter-coffee.jpg";

const Counter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const step = Math.ceil(target / 60);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [started, target]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    const el = document.getElementById(`counter-${target}`);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span id={`counter-${target}`} className="font-heading text-4xl md:text-5xl font-extrabold">
      {count}{suffix}
    </span>
  );
};

const BentoGrid = () => {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="bg-background section-padding" ref={ref}>
      <div className="container-max">
        <div className="text-center mb-14 reveal">
          <p className="font-sub text-secondary text-sm tracking-[0.3em] uppercase mb-3">Our Story</p>
          <h2 className="font-heading text-foreground text-4xl md:text-5xl font-bold">
            The Balaji Experience
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 reveal">
          {/* Chef portrait - large box */}
          <div className="col-span-2 row-span-2 relative rounded-xl overflow-hidden group min-h-[300px] md:min-h-[400px]">
            <img
              src={chefPortrait}
              alt="Head Chef at Balaji Restaurant"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-primary-foreground font-sub text-sm tracking-widest uppercase mb-1 text-champagne">Head Chef</p>
              <h3 className="text-primary-foreground font-heading text-2xl font-bold">Master Rajan</h3>
              <p className="text-primary-foreground/60 font-body text-sm mt-1">30 years of culinary excellence</p>
            </div>
          </div>

          {/* Spices */}
          <div className="relative rounded-xl overflow-hidden group min-h-[180px]">
            <img
              src={spices}
              alt="Fresh spices and ingredients"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-charcoal/30" />
          </div>

          {/* Farm to table */}
          <div className="rounded-xl bg-sage/10 p-6 flex flex-col items-center justify-center text-center min-h-[180px] card-hover border border-transparent">
            <Leaf className="text-sage mb-3" size={32} />
            <h4 className="font-heading text-foreground font-bold text-lg mb-1">Farm to Table</h4>
            <p className="text-muted-foreground text-xs font-body">Locally sourced, seasonally fresh</p>
          </div>

          {/* Rating */}
          <div className="rounded-xl bg-champagne/10 p-6 flex flex-col items-center justify-center text-center min-h-[180px] card-hover border border-transparent">
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-coral fill-coral" />
              ))}
            </div>
            <span className="font-heading text-foreground text-4xl font-extrabold">4.9</span>
            <p className="text-muted-foreground text-xs font-body mt-1">Google Reviews</p>
          </div>

          {/* Counter */}
          <div className="rounded-xl bg-primary/5 p-6 flex flex-col items-center justify-center text-center min-h-[180px] card-hover border border-transparent">
            <Counter target={500} suffix="+" />
            <p className="text-muted-foreground text-xs font-body mt-2">Happy Diners Daily</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
