import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const hours = [
  { day: "Mon–Fri", time: "7:00 AM – 11:00 PM" },
  { day: "Saturday", time: "7:00 AM – 11:30 PM" },
  { day: "Sunday", time: "8:00 AM – 10:30 PM" },
];

const Location = () => {
  const ref = useScrollReveal();

  return (
    <section id="contact" className="bg-charcoal section-padding" ref={ref}>
      <div className="container-max">
        <div className="grid md:grid-cols-5 gap-10 md:gap-16 reveal">
          {/* Map placeholder */}
          <div className="md:col-span-3 rounded-xl overflow-hidden min-h-[300px] md:min-h-[400px] bg-primary/20 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0080692193424!2d80.20929507507635!3d13.08563798725085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52640c09e20945%3A0x7d2c37b5c8834ed8!2sAnna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "saturate(0.6) hue-rotate(150deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Balaji Restaurant location"
              className="absolute inset-0"
            />
          </div>

          {/* Contact details */}
          <div className="md:col-span-2 flex flex-col justify-center gap-8">
            <div>
              <p className="font-sub text-champagne text-sm tracking-[0.3em] uppercase mb-3">Find Us</p>
              <h2 className="font-heading text-primary-foreground text-3xl md:text-4xl font-bold">
                Visit Balaji
              </h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-champagne mt-1 flex-shrink-0" size={24} />
                <div>
                  <p className="text-primary-foreground font-sub font-medium">42 Heritage Lane, Anna Nagar</p>
                  <p className="text-primary-foreground/50 font-body text-sm">Chennai, Tamil Nadu 600040</p>
                </div>
              </div>

              <a href="tel:+914423456789" className="flex items-center gap-4 group">
                <Phone className="text-champagne flex-shrink-0" size={24} />
                <span className="text-primary-foreground font-sub font-medium group-hover:text-champagne transition-colors">
                  +91-44-2345-6789
                </span>
              </a>

              <a href="mailto:hello@balaji.restaurant" className="flex items-center gap-4 group">
                <Mail className="text-champagne flex-shrink-0" size={24} />
                <span className="text-primary-foreground font-sub font-medium group-hover:text-champagne transition-colors">
                  hello@balaji.restaurant
                </span>
              </a>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-teal inline-flex items-center gap-2 border-champagne text-champagne hover:bg-champagne hover:text-charcoal rounded-lg text-xs px-6 py-3"
              >
                <Navigation size={16} />
                Get Directions
              </a>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock className="text-champagne" size={20} />
                <p className="font-sub text-primary-foreground font-medium text-sm tracking-widest uppercase">Hours</p>
              </div>
              <div className="space-y-2">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between">
                    <span className="text-primary-foreground/50 font-body text-sm">{h.day}</span>
                    <span className="text-primary-foreground font-sub text-sm">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
