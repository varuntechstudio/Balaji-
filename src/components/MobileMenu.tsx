import { X } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = [
  { label: "about", href: "#about" },
  { label: "menu", href: "#menu" },
  { label: "experience", href: "#experience" },
  { label: "reserve", href: "#reserve" },
  { label: "contact", href: "#contact" },
];

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center animate-fade-in">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
        aria-label="Close menu"
      >
        <X size={32} />
      </button>

      <nav className="flex flex-col items-center gap-8">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onClose}
            className="font-heading text-primary-foreground text-4xl md:text-5xl font-bold tracking-wider lowercase hover:text-champagne transition-colors duration-300"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="absolute bottom-12 text-primary-foreground/40 font-sub text-sm tracking-widest">
        +91-44-2345-6789
      </div>
    </div>
  );
};

export default MobileMenu;
