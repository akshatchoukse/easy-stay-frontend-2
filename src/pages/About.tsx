import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from "framer-motion";
import ownerPortrait from "@/assets/owner-portrait.jpg";
import lobbyImage from "@/assets/hotel-lobby.jpg";

const milestones = [
  { year: "1998", title: "Founded", desc: "Aurum Hotels established in London with a vision for exceptional hospitality." },
  { year: "2004", title: "Castle Inn", desc: "Acquisition and restoration of our first heritage property in the Scottish Highlands." },
  { year: "2010", title: "Global Expansion", desc: "Azure Coastal Resort opens, marking our entry into tropical luxury destinations." },
  { year: "2016", title: "Alpine Collection", desc: "Alpine Retreat & Spa joins the portfolio, completing our seasonal offering." },
  { year: "2022", title: "Urban Luxury", desc: "The Metropolitan Grand launches, redefining city hotel experiences." },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <img src={lobbyImage} alt="Aurum Hotels lobby" className="w-full h-full object-cover" width={1280} height={860} />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Story</p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory">About Aurum</h1>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">The Aurum Legacy</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-8 gold-underline inline-block">
              A Tradition of Excellence
            </h2>
            <p className="font-elegant text-xl text-muted-foreground leading-relaxed mb-6">
              For over two decades, Aurum Hotels & Resorts has been synonymous with the finest in luxury hospitality. Born from a passion for exceptional experiences, we have curated a collection of four extraordinary properties, each occupying a unique place in the world's most inspiring destinations.
            </p>
            <p className="font-elegant text-xl text-muted-foreground leading-relaxed">
              Our philosophy is simple: every guest deserves to feel not merely accommodated, but truly celebrated. From the Scottish Highlands to the Maldivian shores, from the Swiss Alps to the Manhattan skyline, each Aurum property tells its own story while upholding our unwavering standards of service, design, and care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="p-10 bg-background border border-border">
              <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Vision</p>
              <h3 className="font-display text-2xl text-foreground mb-4">Redefining Luxury</h3>
              <p className="font-elegant text-lg text-muted-foreground leading-relaxed">
                To be the world's most cherished collection of luxury hotels, where every property is a destination in itself—a place where architecture, nature, cuisine, and heartfelt service converge to create moments that last a lifetime.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="p-10 bg-background border border-border">
              <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Mission</p>
              <h3 className="font-display text-2xl text-foreground mb-4">Extraordinary Experiences</h3>
              <p className="font-elegant text-lg text-muted-foreground leading-relaxed">
                To craft deeply personal hospitality experiences that honor local culture and heritage, while providing the sophisticated comfort and impeccable service that discerning travelers deserve.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="lg:w-2/5">
              <div className="relative">
                <img src={ownerPortrait} alt="Alexander Hartwell, Founder" loading="lazy" width={800} height={860} className="w-full max-w-sm mx-auto object-cover" />
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold/30 -z-10" />
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="lg:w-3/5">
              <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">The Founder</p>
              <h3 className="font-display text-3xl text-foreground mb-2">Alexander Hartwell</h3>
              <p className="font-body text-sm text-muted-foreground mb-6">Founder & Chairman, Aurum Hotels</p>
              <p className="font-elegant text-lg text-muted-foreground leading-relaxed mb-4">
                With over three decades in luxury hospitality, Alexander Hartwell founded Aurum Hotels with a singular belief: that the world's finest hotels should feel less like accommodations and more like homecomings.
              </p>
              <p className="font-elegant text-lg text-muted-foreground leading-relaxed">
                A graduate of the École hôtelière de Lausanne, Alexander spent fifteen years learning from the masters of European hospitality before launching his own vision. Today, his personal touch remains evident in every property—from the selection of artwork to the training of staff—ensuring that the Aurum experience remains deeply personal and consistently extraordinary.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Journey</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground gold-underline inline-block">Milestones</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gold/20" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-center mb-12 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div className={`w-1/2 ${i % 2 === 0 ? "pr-12 text-right" : "pl-12 text-left"}`}>
                  <p className="font-display text-2xl text-gold mb-1">{m.year}</p>
                  <h4 className="font-body text-sm font-semibold uppercase tracking-wider text-foreground mb-2">{m.title}</h4>
                  <p className="font-elegant text-base text-muted-foreground">{m.desc}</p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold border-2 border-background" />
                <div className="w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;
