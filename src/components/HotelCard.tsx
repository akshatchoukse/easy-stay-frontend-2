import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Star, IndianRupee } from "lucide-react";

interface HotelImage {
  url: string;
  isCover?: boolean;
}

interface Hotel {
  _id: string;
  name: string;
  description: string;
  city: string;
  state: string;
  startingPrice: number;
  images: HotelImage[];
  amenities: string[];
}

interface HotelCardProps {
  hotel: Hotel;
  index: number;
}

const HotelCard = ({ hotel, index }: HotelCardProps) => {
  const isReversed = index % 2 !== 0;
  const coverImage = hotel.images.find(img => img.isCover)?.url || hotel.images[0]?.url || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} gap-0 bg-white shadow-2xl rounded-[3rem] overflow-hidden group border border-muted hover:shadow-gold/10 transition-shadow duration-500`}
    >
      <div className="lg:w-3/5 relative overflow-hidden">
        <img
          src={coverImage}
          alt={hotel.name}
          loading="lazy"
          className="w-full h-72 lg:h-[550px] object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-10 left-10">
          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={16}
                className="text-gold fill-gold shadow-lg"
              />
            ))}
            <span className="text-ivory/80 text-xs font-bold uppercase tracking-[0.2em] ml-4 mt-0.5">ESTABLISHED LUXURY</span>
          </div>
          <div className="flex items-center gap-3 bg-gold/20 backdrop-blur-md border border-gold/30 px-6 py-2 rounded-full">
             <MapPin size={16} className="text-gold" />
             <span className="text-ivory font-display text-sm tracking-widest uppercase font-bold">{hotel.city}, {hotel.state}</span>
          </div>
        </div>
      </div>

      <div className="lg:w-2/5 p-10 lg:p-16 flex flex-col justify-center bg-white relative">
        <div className="absolute top-0 right-0 p-12 text-gold/5 pointer-events-none group-hover:text-gold/10 transition-colors duration-500">
          <Star size={150} strokeWidth={0.5} />
        </div>
        
        <p className="font-body text-[10px] font-black tracking-[0.4em] uppercase text-gold mb-6">
           Aurum Collection
        </p>
        <h3 className="font-display text-4xl lg:text-5xl font-bold text-charcoal mb-8 leading-tight">
          {hotel.name}
        </h3>
        
        <p className="font-elegant text-xl text-charcoal/60 leading-relaxed mb-10 border-l-2 border-gold/20 pl-6 py-1 italic">
          {hotel.description}
        </p>

        <div className="flex flex-wrap gap-3 mb-12">
          {hotel.amenities?.slice(0, 4).map((h) => (
            <span
              key={h}
              className="px-4 py-2 bg-ivory border border-muted rounded-full text-[10px] font-bold tracking-widest uppercase text-charcoal/40 hover:border-gold hover:text-gold transition-all duration-300 shadow-sm"
            >
              {h}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto pt-8 border-t border-muted">
          <div className="flex flex-col gap-1">
            <span className="font-body text-[10px] font-black text-charcoal/30 uppercase tracking-[0.2em]">Exclusivity From</span>
            <div className="flex items-center gap-2">
               <IndianRupee size={24} className="text-gold" />
               <p className="font-display text-4xl font-bold text-charcoal">{hotel.startingPrice.toLocaleString()}</p>
               <span className="text-[10px] text-charcoal/40 font-bold uppercase tracking-widest mb-1.5 ml-1">/night</span>
            </div>
          </div>
          <Link
            to={`/hotel/${hotel._id}`}
            className="px-10 py-5 bg-charcoal text-ivory font-bold text-xs tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all duration-500 rounded-2xl shadow-xl shadow-black/10"
          >
            Explore Domain
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default HotelCard;
