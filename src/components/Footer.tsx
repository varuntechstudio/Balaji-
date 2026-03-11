import { Instagram, Facebook, Twitter } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-max py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <span className="font-heading text-foreground text-2xl font-bold tracking-wider">BALAJI</span>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {["about", "menu", "reserve", "contact"].map((link) => (
              <a
                key={link}
                href={`#${link}`}
                className="font-sub text-muted-foreground text-sm lowercase link-underline hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label={["Instagram", "Facebook", "Twitter"][i]}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="Subscribe to our newsletter"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-muted rounded-full px-6 py-3 text-sm font-body outline-none focus:ring-2 focus:ring-primary/30 w-full sm:w-80 text-foreground placeholder:text-muted-foreground"
          />
          <button className="btn-primary rounded-full px-8 py-3 text-xs whitespace-nowrap">
            Subscribe
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-muted-foreground text-xs font-body">
            © {new Date().getFullYear()} Balaji Restaurant. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
