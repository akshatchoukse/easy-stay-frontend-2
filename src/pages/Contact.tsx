import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const whatsappUrl = `https://wa.me/441234567890?text=${encodeURIComponent("Hello! I'd like to inquire about a booking.")}`;

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative h-[40vh] bg-charcoal flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-charcoal/90" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 text-center px-4">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Get In Touch</p>
          <h1 className="font-display text-5xl md:text-7xl text-ivory">Contact Us</h1>
        </motion.div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Send a Message</p>
              <h2 className="font-display text-3xl text-foreground mb-8">We'd Love to Hear From You</h2>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-2 block">Name</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border border-border font-body text-sm text-foreground focus:outline-none focus:border-gold transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-2 block">Email</label>
                    <input
                      type="email"
                      required
                      maxLength={255}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border border-border font-body text-sm text-foreground focus:outline-none focus:border-gold transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-2 block">Phone</label>
                    <input
                      type="tel"
                      maxLength={20}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-transparent border border-border font-body text-sm text-foreground focus:outline-none focus:border-gold transition-colors"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-2 block">Message</label>
                  <textarea
                    required
                    maxLength={1000}
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border border-border font-body text-sm text-foreground focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Tell us about your ideal stay..."
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all duration-300"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] text-ivory font-body text-sm tracking-widest uppercase hover:bg-[#20BD5A] transition-all duration-300"
                  >
                    <MessageCircle size={16} />
                    Book via WhatsApp
                  </a>
                </div>
              </form>
            </motion.div>

            {/* Info */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Visit Us</p>
              <h2 className="font-display text-3xl text-foreground mb-8">Our Headquarters</h2>

              <div className="flex flex-col gap-8 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-gold/30 shrink-0">
                    <MapPin size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-body text-sm font-semibold uppercase tracking-wider text-foreground mb-1">Address</h4>
                    <p className="font-elegant text-lg text-muted-foreground">42 Mayfair Lane, London W1K 2PH, United Kingdom</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-gold/30 shrink-0">
                    <Phone size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-body text-sm font-semibold uppercase tracking-wider text-foreground mb-1">Phone</h4>
                    <p className="font-elegant text-lg text-muted-foreground">+44 20 7946 0958</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-gold/30 shrink-0">
                    <Mail size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-body text-sm font-semibold uppercase tracking-wider text-foreground mb-1">Email</h4>
                    <p className="font-elegant text-lg text-muted-foreground">reservations@aurumhotels.com</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="w-full h-80 border border-border overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.2!2d-0.148!3d51.5095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzM0LjIiTiAwwrAwOCc1Mi44Ilc!5e0!3m2!1sen!2s!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Aurum Hotels London HQ"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
