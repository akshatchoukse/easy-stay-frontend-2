import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury hotel exterior at golden hour"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/70" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-sm tracking-[0.4em] uppercase text-gold mb-6"
        >
          Welcome to Aurum Hotels & Resorts
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-ivory text-shadow-luxury max-w-5xl leading-tight"
        >
          Experience Luxury
          <br />
          <span className="font-elegant italic text-gold">&amp; Comfort</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-elegant text-xl md:text-2xl text-ivory/70 mt-6 max-w-2xl"
        >
          Discover extraordinary destinations where timeless elegance meets modern sophistication
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 mt-10"
        >
          <Link
            to="/contact"
            className="px-10 py-4 bg-gold text-charcoal font-body text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300"
          >
            Book Now
          </Link>
          <a
            href="#hotels"
            className="px-10 py-4 border border-ivory/40 text-ivory font-body text-sm tracking-widest uppercase hover:border-gold hover:text-gold transition-all duration-300"
          >
            Explore Hotels
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a href="#hotels">
          <ChevronDown size={32} className="text-gold animate-float" />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
