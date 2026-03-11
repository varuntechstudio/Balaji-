import { useScrollReveal } from "@/hooks/useScrollReveal";
import thali from "@/assets/thali.jpg";

const Introduction = () => {
  const ref = useScrollReveal();

  return (
    <section id="about" className="relative overflow-hidden" ref={ref}>
      {/* Diagonal split */}
      <div className="relative">
        {/* Top: Image */}
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <img
            src={thali}
            alt="Traditional banana leaf thali - birds eye view"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-32 md:h-48"
            style={{
              background: "linear-gradient(to bottom right, transparent 49.5%, hsl(var(--charcoal)) 50%)",
            }}
          />
        </div>

        {/* Bottom: Text on charcoal */}
        <div className="bg-charcoal section-padding">
          <div className="container-max">
            <div className="max-w-2xl mx-auto text-center reveal">
              {/* Since badge */}
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-2 border-champagne mb-10 -mt-24 relative z-10 bg-charcoal">
                <div className="text-center">
                  <p className="text-champagne font-sub text-[10px] tracking-widest uppercase">Since</p>
                  <p className="text-champagne font-heading text-xl font-bold">1998</p>
                </div>
              </div>

              <p className="font-script text-champagne text-2xl md:text-3xl mb-8 leading-relaxed">
                "Where every meal is a celebration of tradition"
              </p>

              <p className="text-primary-foreground/70 font-body text-base md:text-lg leading-relaxed mb-6">
                Nestled in the heart of Chennai, Balaji Restaurant brings three decades of culinary
                mastery to your table. Our recipes, passed down through generations, honor the rich
                tapestry of South Indian cuisine while embracing contemporary presentation.
              </p>

              <p className="text-primary-foreground/50 font-sub text-sm tracking-widest uppercase">
                Heritage • Flavor • Community
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
