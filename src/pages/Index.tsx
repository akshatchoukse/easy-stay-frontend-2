import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HotelCard from "@/components/HotelCard";
import TestimonialSection from "@/components/TestimonialSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";
import { Loader2, Sparkles, Globe } from "lucide-react";
import lobbyImage from "@/assets/hotel-lobby.jpg";

interface Hotel {
  _id: string;
  name: string;
  description: string;
  city: string;
  state: string;
  startingPrice: number;
  images: { url: string; isCover?: boolean }[];
  amenities: string[];
}

const Index = () => {
  const [hotelsList, setHotelsList] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const { data } = await api.get('/hotels');
        setHotelsList(data);
      } catch (error) {
        console.error('Error fetching hotels:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  return (
    <div className="min-h-screen bg-ivory">
      <Header />
      <HeroSection />

      {/* Exceptional Properties Collection */}
      <section id="hotels" className="py-24 md:py-40">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <p className="font-body text-sm tracking-[0.4em] uppercase text-gold mb-6 font-bold">The Aurum Collection</p>
            <h2 className="font-display text-5xl md:text-7xl text-charcoal font-bold leading-tight">
              Exceptional Domains
            </h2>
            <div className="h-1 w-32 bg-gold mx-auto my-12 rounded-full" />
            <p className="font-elegant text-2xl text-charcoal/50 max-w-3xl mx-auto leading-relaxed italic">
              Each of our curated properties offers a distinct character, unified by an unwavering commitment to extraordinary hospitality.
            </p>
          </motion.div>

          {loading ? (
             <div className="flex flex-col items-center justify-center py-40 bg-white/50 border-2 border-dashed border-muted rounded-[3rem]">
                <Loader2 className="h-12 w-12 animate-spin text-gold mb-4" />
                <span className="text-charcoal/30 font-display text-lg tracking-widest uppercase animate-pulse">Establishing Connection to the Portfolio</span>
             </div>
          ) : (
            <div className="flex flex-col gap-24">
              <AnimatePresence mode="popLayout">
                {hotelsList.length > 0 ? (
                  hotelsList.map((hotel, i) => (
                    <HotelCard key={hotel._id} hotel={hotel} index={i} />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[3rem] border border-muted shadow-sm">
                    <Globe size={100} strokeWidth={0.5} className="text-gold/20 mb-8" />
                    <h2 className="text-2xl font-display font-bold text-charcoal/40 mb-2">No active properties found in the database.</h2>
                    <p className="text-charcoal/30 text-center max-w-sm mb-8">Our architects are currently refining the portfolio. Please check back later.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Experience Banner (Aurum Promise) */}
      <section className="relative h-[80vh] overflow-hidden">
        <img
          src={lobbyImage}
          alt="Luxury hotel lobby architecture"
          loading="lazy"
          className="w-full h-full object-cover grayscale brightness-50 contrast-125"
        />
        <div className="absolute inset-0 bg-charcoal/40" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex justify-center mb-8">
               <Sparkles size={80} className="text-gold/30" />
            </div>
            <p className="font-body text-xs tracking-[0.5em] uppercase text-gold mb-6 font-bold">Refined Excellence</p>
            <h2 className="font-display text-5xl md:text-7xl text-ivory mb-12 font-bold leading-tight">
              Where Every Moment is Architecturally Curated
            </h2>
            <div className="h-[2px] w-48 bg-gold/10 mx-auto mb-12" />
            <p className="font-elegant text-2xl text-ivory/70 max-w-2xl mx-auto leading-relaxed border-l-2 border-gold/20 pl-8 py-4 italic">
              From the initial warmth of your welcome to the lingering comfort of your departure, every interaction is precision-designed.
            </p>
          </motion.div>
        </div>
      </section>

      <TestimonialSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
