import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Hotels", path: "/#hotels" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleNavClick = (path: string) => {
    if (path === "/#hotels") {
      if (location.pathname === "/") {
        document.getElementById("hotels")?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isDashboard = location.pathname.startsWith("/dashboard");
  const textColor = isDashboard || scrolled ? "text-charcoal" : "text-ivory";
  const textColorMuted = isDashboard || scrolled ? "text-charcoal/60" : "text-ivory/80";
  const borderColor = isDashboard || scrolled ? "border-charcoal/10" : "border-gold/20";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-nav shadow-lg" : isDashboard ? "bg-ivory/80 backdrop-blur-md border-b border-muted" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <span className={`font-display text-2xl tracking-wider ${textColor}`}>
              AURUM<span className="text-gold">.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => handleNavClick(link.path)}
                className={`font-body text-sm tracking-widest uppercase ${textColorMuted} hover:text-gold transition-colors duration-300`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 ml-4">
              <Link
                to="/contact"
                className={`px-6 py-2.5 border ${isDashboard || scrolled ? 'border-charcoal/20 text-charcoal' : 'border-gold/60 text-gold'} text-sm tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all duration-300 font-body`}
              >
                Book Now
              </Link>
              
              {isAuthenticated ? (
                <div className={`flex items-center gap-4 pl-4 border-l ${borderColor}`}>
                  <Link 
                    to="/dashboard"
                    className={`font-body text-xs px-4 py-2 rounded-full ${isDashboard ? 'bg-gold text-charcoal font-bold' : `${textColorMuted} border ${borderColor}`} tracking-widest uppercase hover:text-gold transition-colors`}
                  >
                    Dashboard
                  </Link>
                  <span className={`font-body text-xs tracking-widest uppercase ${isDashboard ? 'text-charcoal/40' : 'text-gold'}`}>
                    {user?.name}
                  </span>
                  <button 
                    onClick={handleLogout}
                    className={`${isDashboard || scrolled ? 'text-charcoal/40' : 'text-ivory/60'} hover:text-destructive transition-colors`}
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-6 py-2.5 bg-gold/10 text-gold border border-gold/30 text-sm tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all duration-300 font-body flex items-center gap-2"
                >
                  <User size={14} />
                  Staff
                </Link>
              )}
            </div>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden ${textColor} p-2`}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden glass-nav border-t ${borderColor}`}
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`font-body text-sm tracking-widest uppercase ${textColorMuted} hover:text-gold transition-colors py-2`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="px-6 py-3 border border-gold/60 text-gold text-sm tracking-widest uppercase text-center hover:bg-gold hover:text-charcoal transition-all duration-300 font-body"
                >
                  Book Now
                </Link>
                
                {isAuthenticated ? (
                  <div className="flex flex-col gap-3 p-4 bg-gold/5 rounded border border-gold/20">
                    <div className="flex items-center justify-between">
                      <span className="font-body text-xs tracking-widest uppercase text-gold">
                        Logged in as: {user?.name}
                      </span>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="px-6 py-3 bg-charcoal text-ivory/80 border border-ivory/10 text-sm tracking-widest uppercase flex items-center justify-center gap-2"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="px-6 py-3 bg-gold/10 text-gold border border-gold/30 text-sm tracking-widest uppercase text-center hover:bg-gold hover:text-charcoal transition-all duration-300 font-body flex items-center justify-center gap-2"
                  >
                    <User size={16} /> Staff Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
