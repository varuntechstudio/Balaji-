import { Star } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  { name: "Priya Sharma", text: "The most authentic dosa I've had outside my grandmother's kitchen. Every visit feels like coming home.", rating: 5 },
  { name: "Rajesh Kumar", text: "Balaji's thali is an experience, not just a meal. The variety and freshness are unmatched in the city.", rating: 5 },
  { name: "Ananya Menon", text: "We hosted our anniversary dinner here. The ambiance combined with incredible food made it unforgettable.", rating: 5 },
  { name: "Vikram Patel", text: "The filter coffee alone is worth the trip. Perfectly brewed every single time, just like in the old days.", rating: 5 },
  { name: "Deepa Iyer", text: "As a food critic, I rarely give 5 stars. Balaji earned every one of them with their biryani and rasam.", rating: 5 },
  { name: "Suresh Nair", text: "Three decades of consistency. That's the real testament to Balaji's commitment to excellence.", rating: 5 },
];

const TestimonialCard = ({ name, text, rating }: typeof testimonials[0]) => (
  <div className="flex-shrink-0 w-80 md:w-96 bg-sage/10 rounded-xl p-8 mx-3 card-hover border border-transparent">
    <div className="flex gap-1 mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} size={14} className="text-coral fill-coral" />
      ))}
    </div>
    <p className="text-foreground/80 font-body text-sm leading-relaxed italic mb-6">"{text}"</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
        <span className="font-heading text-primary text-sm font-bold">{name[0]}</span>
      </div>
      <span className="font-sub text-foreground text-sm font-medium">{name}</span>
    </div>
  </div>
);

const Testimonials = () => {
  const ref = useScrollReveal();

  return (
    <section className="bg-background section-padding overflow-hidden" ref={ref}>
      <div className="container-max mb-12 reveal">
        <div className="text-center">
          <p className="font-sub text-secondary text-sm tracking-[0.3em] uppercase mb-3">What People Say</p>
          <h2 className="font-heading text-foreground text-4xl md:text-5xl font-bold">
            Guest Voices
          </h2>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex animate-marquee">
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
