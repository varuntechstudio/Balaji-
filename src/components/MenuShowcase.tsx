import { useState, useRef } from "react";
import { Plus } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import dosa from "@/assets/dosa.jpg";
import idliVada from "@/assets/idli-vada.jpg";
import biryani from "@/assets/biryani.jpg";
import filterCoffee from "@/assets/filter-coffee.jpg";
import dessert from "@/assets/dessert.jpg";
import thali from "@/assets/thali.jpg";

const categories = ["Tiffin", "Mains", "Sides", "Sweets", "Beverages"];

const menuItems = [
  { name: "masala dosa", desc: "Crispy crepe with spiced potato filling", price: "₹180", image: dosa, category: "Tiffin" },
  { name: "idli vada combo", desc: "Steamed rice cakes with crispy lentil fritters", price: "₹150", image: idliVada, category: "Tiffin" },
  { name: "hyderabadi biryani", desc: "Fragrant basmati rice layered with aromatic spices", price: "₹350", image: biryani, category: "Mains" },
  { name: "banana leaf thali", desc: "Complete traditional meal on a fresh banana leaf", price: "₹420", image: thali, category: "Mains" },
  { name: "filter coffee", desc: "Traditional brass tumbler served with frothy decoction", price: "₹80", image: filterCoffee, category: "Beverages" },
  { name: "gulab jamun", desc: "Golden milk dumplings in rose-scented syrup", price: "₹120", image: dessert, category: "Sweets" },
];

const MenuShowcase = () => {
  const [activeCategory, setActiveCategory] = useState("Tiffin");
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useScrollReveal();

  const filtered = activeCategory === "Tiffin"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-charcoal section-padding" ref={sectionRef}>
      <div className="container-max reveal">
        <div className="text-center mb-12">
          <p className="font-sub text-champagne text-sm tracking-[0.3em] uppercase mb-3">Our Offerings</p>
          <h2 className="font-heading text-primary-foreground text-4xl md:text-5xl font-bold">
            The Menu
          </h2>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-sub text-sm tracking-wider px-6 py-2 rounded-full transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-primary-foreground/5 text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Horizontal scroll cards */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {filtered.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-72 md:w-80 snap-center rounded-xl overflow-hidden card-hover bg-primary-foreground/[0.03] border border-transparent"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal/50 to-transparent" />
                {/* Price tag */}
                <div className="absolute top-4 right-4 w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-secondary-foreground text-xs font-heading font-bold">{item.price}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-primary-foreground text-lg mb-1 lowercase">{item.name}</h3>
                <p className="text-primary-foreground/50 text-sm font-body mb-4">{item.desc}</p>
                <button className="btn-icon w-10 h-10" aria-label={`Add ${item.name} to order`}>
                  <Plus size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-8">
          {filtered.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === 0 ? "bg-coral w-6" : "bg-primary-foreground/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuShowcase;
