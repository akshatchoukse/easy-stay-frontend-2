import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="gradient-dark text-ivory">
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-display text-2xl tracking-wider mb-6">
              AURUM<span className="text-gold">.</span>
            </h3>
            <p className="font-elegant text-lg text-ivory/60 leading-relaxed">
              Curating extraordinary hospitality experiences across the world's most inspiring destinations.
            </p>
          </div>

          <div>
            <h4 className="font-body text-sm tracking-widest uppercase text-gold mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Our Hotels", path: "/#hotels" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-body text-sm text-ivory/60 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-body text-sm tracking-widest uppercase text-gold mb-6">Contact</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-1 shrink-0" />
                <span className="font-body text-sm text-ivory/60">42 Mayfair Lane, London W1K 2PH, United Kingdom</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span className="font-body text-sm text-ivory/60">+44 20 7946 0958</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" />
                <span className="font-body text-sm text-ivory/60">reservations@aurumhotels.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-body text-sm tracking-widest uppercase text-gold mb-6">Newsletter</h4>
            <p className="font-body text-sm text-ivory/60 mb-4">
              Subscribe for exclusive offers and luxury travel inspiration.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 bg-ivory/5 border border-ivory/10 text-ivory text-sm font-body placeholder:text-ivory/30 focus:outline-none focus:border-gold/50 transition-colors"
              />
              <button className="px-5 py-3 bg-gold text-charcoal font-body text-sm tracking-wider uppercase hover:bg-gold-light transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-ivory/40 tracking-wider">
            © 2026 Aurum Hotels & Resorts. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <span key={item} className="font-body text-xs text-ivory/40 hover:text-gold cursor-pointer transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
