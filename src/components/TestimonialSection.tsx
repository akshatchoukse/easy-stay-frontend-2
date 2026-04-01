import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Victoria Ashworth",
    role: "Travel Journalist",
    text: "Aurum Hotels redefines what luxury hospitality means. Every detail, from the thread count to the turndown service, speaks of an unwavering commitment to excellence.",
    rating: 5,
  },
  {
    name: "James Chen",
    role: "CEO, Meridian Capital",
    text: "Castle Inn was nothing short of magical. The blend of historic charm and modern amenities created an experience our family will treasure forever.",
    rating: 5,
  },
  {
    name: "Sophie Laurent",
    role: "Interior Designer",
    text: "The attention to design detail at every Aurum property is remarkable. As a designer myself, I found endless inspiration in their spaces.",
    rating: 5,
  },
];

const TestimonialSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground gold-underline inline-block">
            Guest Experiences
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="p-8 bg-background border border-border hover:border-gold/30 transition-all duration-500"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="font-elegant text-lg text-muted-foreground leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-body text-sm font-semibold text-foreground">{t.name}</p>
                <p className="font-body text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
