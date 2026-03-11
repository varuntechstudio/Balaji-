import { useState } from "react";
import { CalendarDays, Clock, Users, Minus, Plus, Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Reservation = () => {
  const [guests, setGuests] = useState(2);
  const [specialOccasion, setSpecialOccasion] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const ref = useScrollReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="reserve" className="bg-sage/15 section-padding relative" ref={ref}>
      <div className="container-max">
        <div className="max-w-xl mx-auto reveal">
          <div className="text-center mb-12">
            <p className="font-sub text-primary text-sm tracking-[0.3em] uppercase mb-3">Reserve a Table</p>
            <h2 className="font-heading text-foreground text-4xl md:text-5xl font-bold">
              Join Us
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name */}
            <div className="float-label">
              <input type="text" placeholder=" " required />
              <label>Your Name</label>
            </div>

            {/* Email */}
            <div className="float-label">
              <input type="email" placeholder=" " required />
              <label>Email Address</label>
            </div>

            {/* Phone */}
            <div className="float-label">
              <input type="tel" placeholder=" " required />
              <label>Phone Number</label>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-6">
              <div className="float-label">
                <input type="date" placeholder=" " required className="appearance-none" />
                <label className="-top-4 text-xs text-primary">
                  <CalendarDays size={14} className="inline mr-1" />
                  Date
                </label>
              </div>
              <div className="float-label">
                <input type="time" placeholder=" " required className="appearance-none" />
                <label className="-top-4 text-xs text-primary">
                  <Clock size={14} className="inline mr-1" />
                  Time
                </label>
              </div>
            </div>

            {/* Guest selector */}
            <div>
              <label className="text-muted-foreground font-sub text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
                <Users size={14} />
                Number of Guests
              </label>
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-10 h-10 rounded-full border-2 border-primary/30 flex items-center justify-center text-primary hover:border-primary transition-colors"
                  aria-label="Decrease guests"
                >
                  <Minus size={16} />
                </button>
                <span className="font-heading text-3xl font-bold text-foreground w-12 text-center">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests(Math.min(12, guests + 1))}
                  className="w-10 h-10 rounded-full border-2 border-primary/30 flex items-center justify-center text-primary hover:border-primary transition-colors"
                  aria-label="Increase guests"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Special occasion toggle */}
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground font-sub text-sm">Special Occasion?</span>
              <button
                type="button"
                onClick={() => setSpecialOccasion(!specialOccasion)}
                className={`w-14 h-7 rounded-full transition-colors duration-300 relative ${
                  specialOccasion ? "bg-primary" : "bg-muted"
                }`}
                role="switch"
                aria-checked={specialOccasion}
              >
                <span
                  className={`absolute top-0.5 w-6 h-6 rounded-full bg-card shadow transition-transform duration-300 ${
                    specialOccasion ? "translate-x-7" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full btn-primary rounded-lg text-center justify-center flex items-center gap-3 glass bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {submitted ? (
                <>
                  <Check size={20} />
                  Reservation Confirmed!
                </>
              ) : (
                "Reserve Your Table"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
