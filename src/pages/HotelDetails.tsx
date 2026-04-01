import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ImageCarousel from "@/components/ImageCarousel";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";
import { 
  MapPin, 
  Star, 
  Wifi, 
  Waves, 
  Utensils, 
  Car, 
  Dumbbell, 
  Coffee, 
  TreePine, 
  Sparkles, 
  MessageCircle, 
  Loader2, 
  Phone, 
  IndianRupee,
  Navigation,
  Globe,
  Wind
} from "lucide-react";

interface HotelImage {
  url: string;
  public_id: string;
  isCover?: boolean;
}

interface Hotel {
  _id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  whatsappNumber: string;
  mapLink: string;
  images: HotelImage[];
  amenities: string[];
  startingPrice: number;
}

const facilityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi size={20} />,
  Spa: <Sparkles size={20} />,
  Pool: <Waves size={20} />,
  "Fine Dining": <Utensils size={20} />,
  "Valet Parking": <Car size={20} />,
  "Fitness Center": <Dumbbell size={20} />,
  Restaurant: <Coffee size={20} />,
  Gardens: <TreePine size={20} />,
  "Heated Pool": <Waves size={20} />,
  "Infinity Pool": <Waves size={20} />,
  "Private Beach": <Waves size={20} />,
  "Water Sports": <Waves size={20} />,
  "Rooftop Bar": <Coffee size={20} />,
  AC: <Wind size={20} />,
  Luxury: <Sparkles size={20} />,
};

const HotelDetails = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/hotels/${id}`);
        setHotel(data);
      } catch (err: any) {
        console.error("Error fetching hotel details:", err);
        setError("Luxury property not found or system synchronization failed.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchHotel();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-ivory">
        <Loader2 className="h-12 w-12 animate-spin text-gold mb-4" />
        <span className="font-display text-lg tracking-[0.2em] uppercase text-charcoal/40 animate-pulse">Establishing Connection...</span>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory p-8">
        <div className="text-center max-w-md">
           <div className="p-8 rounded-full bg-gold/5 mb-8 inline-block">
            <Globe size={80} strokeWidth={0.5} className="text-gold/30" />
           </div>
          <h1 className="font-display text-4xl text-charcoal mb-4 font-bold">Property Unavailable</h1>
          <p className="font-body text-charcoal/60 mb-8 leading-relaxed">{error || "This exclusive domain is currently offline for architectural refinements."}</p>
          <Link to="/" className="inline-block px-10 py-4 bg-charcoal text-ivory font-bold rounded-full hover:bg-gold hover:text-charcoal transition-all duration-500 shadow-xl shadow-black/10 tracking-widest uppercase text-xs">Return to Portfolio</Link>
        </div>
      </div>
    );
  }

  const whatsappUrl = `https://wa.me/${hotel.whatsappNumber || "441234567890"}?text=${encodeURIComponent(`Hello! I'd like to book an exclusive stay at ${hotel.name}.`)}`;
  const galleryImages = hotel.images?.map(img => img.url) || [];

  return (
    <div className="min-h-screen bg-ivory">
      <Header />

      {/* Hero Carousel */}
      <div className="relative pt-20">
        <ImageCarousel images={galleryImages.length > 0 ? galleryImages : ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80"]} alt={hotel.name} />
      </div>

      {/* Hotel Essence Info */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <p className="font-body text-sm tracking-[0.4em] uppercase text-gold mb-4 font-bold">The Heritage of Luxury</p>
              <h1 className="font-display text-5xl md:text-7xl text-charcoal mb-8 leading-[1.1] font-bold">{hotel.name}</h1>
              <div className="flex flex-wrap items-center gap-6 mb-12">
                <div className="flex items-center gap-3 bg-white/50 backdrop-blur-sm border border-muted px-4 py-2 rounded-full shadow-sm">
                  <MapPin size={16} className="text-gold" />
                  <span className="font-body text-xs font-bold uppercase tracking-widest text-charcoal/60">{hotel.city}, {hotel.state}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="text-gold fill-gold shadow-sm" />
                  ))}
                  <span className="font-body text-sm font-bold text-charcoal/40 ml-2 tracking-widest mt-0.5">ESTABLISHED</span>
                </div>
              </div>
              <div className="space-y-6">
                <p className="font-elegant text-2xl text-charcoal/70 leading-relaxed italic border-l-4 border-gold/30 pl-8 py-2">
                  {hotel.description}
                </p>
                <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 rounded-2xl bg-white border border-muted group-hover:border-gold transition-colors">
                      <Phone size={18} className="text-gold" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/30">Concierge Desk</span>
                      <span className="font-display font-bold text-charcoal">{hotel.phone || "Request only"}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 rounded-2xl bg-white border border-muted group-hover:border-gold transition-colors">
                      <Navigation size={18} className="text-gold" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-charcoal/30">Precise Location</span>
                      <a href={hotel.mapLink} target="_blank" rel="noopener" className="font-display font-bold text-charcoal hover:text-gold transition-colors underline decoration-gold/20 underline-offset-4">View Domain</a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: 30 }} 
               animate={{ opacity: 1, x: 0 }} 
               transition={{ duration: 0.8, delay: 0.2 }}
               className="bg-white rounded-[3rem] p-10 md:p-12 border border-muted shadow-2xl relative overflow-hidden sticky top-32 lg:translate-y-[-100px]"
            >
              <div className="absolute top-0 right-0 p-8 text-gold/5 pointer-events-none">
                 <Sparkles size={150} />
              </div>
              <div className="relative z-10">
                <span className="text-gold font-body text-xs font-black uppercase tracking-[0.3em] mb-4 block">Reservation Inquiry</span>
                <h3 className="font-display text-3xl font-bold text-charcoal mb-8">Secure Your Domain</h3>
                
                <div className="h-[2px] w-full bg-muted/50 mb-8" />
                
                <div className="flex items-end justify-between mb-10">
                  <div>
                    <span className="font-body text-[10px] font-bold text-charcoal/30 uppercase tracking-[0.2em] mb-2 block">Exclusive Access Starts From</span>
                    <div className="flex items-center gap-2">
                      <IndianRupee size={24} className="text-gold" />
                      <span className="font-display text-5xl font-bold text-charcoal">{hotel.startingPrice.toLocaleString()}</span>
                      <span className="font-body text-sm font-bold text-charcoal/40 lowercase tracking-widest mb-1">/night</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full py-5 bg-charcoal text-ivory font-bold rounded-2xl hover:bg-gold hover:text-charcoal transition-all duration-500 shadow-xl shadow-black/10 tracking-widest uppercase text-xs"
                  >
                    <MessageCircle size={18} />
                    Reserve via WhatsApp
                  </a>
                  <Link
                    to="/contact"
                    className="flex bg-white items-center justify-center gap-3 w-full py-5 text-charcoal border-2 border-charcoal/5 font-bold rounded-2xl hover:border-gold hover:text-gold transition-all duration-500 tracking-widest uppercase text-xs"
                  >
                    Request Callback
                  </Link>
                </div>
                
                <p className="text-center text-[10px] text-charcoal/30 font-bold uppercase tracking-widest mt-8">
                  Guaranteed Best Rates for Aurum Members
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Architectural Gallery */}
      {galleryImages.length > 0 && (
        <section className="px-6 pb-32">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-3 font-bold">Visual Portfolio</p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">Domain Aesthetics</h2>
              </div>
              <p className="font-body text-charcoal/40 text-sm max-w-xs italic leading-relaxed">
                Capturing the intersection of heritage architecture and contemporary luxury.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {galleryImages.slice(0, 8).map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`overflow-hidden rounded-[2rem] group border border-muted ${i === 0 ? "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto" : "aspect-square"}`}
                >
                  <img
                    src={img}
                    alt={`${hotel.name} atmosphere ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Distinction & Amenities */}
      {(hotel.amenities && hotel.amenities.length > 0) && (
        <section className="py-32 bg-white border-y border-muted">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="text-center mb-20">
              <p className="font-body text-sm tracking-[0.4em] uppercase text-gold mb-4 font-bold">Refinement Redefined</p>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-charcoal mb-6">World-Class Facilities</h2>
              <div className="h-1 w-24 bg-gold mx-auto rounded-full" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {hotel.amenities.map((a, i) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex flex-col items-center gap-5 p-8 rounded-[2rem] bg-ivory/30 border border-muted hover:border-gold hover:shadow-2xl hover:translate-y-[-5px] transition-all duration-500 group"
                >
                  <div className="p-4 rounded-full bg-white shadow-sm group-hover:shadow-gold/10 transition-shadow">
                    <span className="text-gold">{facilityIcons[a] || <Sparkles size={24} />}</span>
                  </div>
                  <span className="font-body text-[10px] font-black tracking-[0.2em] uppercase text-charcoal/60 text-center">{a}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Precise Location Map */}
      {hotel.mapLink && (
        <section className="py-32">
          <div className="container mx-auto px-6 max-w-6xl">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
               <div className="lg:col-span-1">
                  <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4 font-bold">Positioning</p>
                  <h2 className="font-display text-4xl font-bold text-charcoal mb-6">Strategic Location</h2>
                  <p className="font-body text-charcoal/60 text-sm leading-relaxed mb-8">
                    Discover the perfect vantage point. Our property is strategically positioned within the heart of {hotel.city}, offering unparalleled access to the region's finest experiences.
                  </p>
                  <a 
                    href={hotel.mapLink} 
                    target="_blank" 
                    rel="noopener"
                    className="inline-flex items-center gap-3 font-display font-bold text-charcoal hover:text-gold transition-all group"
                  >
                    Launch Global Navigation <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
               </div>
               <div className="lg:col-span-2">
                 <div className="w-full h-[500px] rounded-[3rem] border border-muted overflow-hidden shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-1000 group">
                    <iframe
                      src={hotel.mapLink}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`${hotel.name} location mapping`}
                    />
                    <div className="absolute inset-0 pointer-events-none border-[12px] border-white/50 rounded-[3rem]" />
                 </div>
               </div>
             </div>
          </div>
        </section>
      )}

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

const ArrowUpRight = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

export default HotelDetails;
