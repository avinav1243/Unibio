import { motion } from "framer-motion";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import config from "@/config/siteConfig.json";

export default function ResearchPage() {
  const page = config.researchPage;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero — centered dark gradient */}
      <section
        className="relative pt-40 pb-28 flex items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #050a10 0%, #0a1a12 40%, #081510 70%, #050a10 100%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 90% 70% at 50% 55%, rgba(20,100,60,0.18) 0%, rgba(10,60,40,0.10) 40%, transparent 70%)" }}
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative text-center"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white">
            {page.heroTitle}
          </h1>
        </motion.div>
      </section>

      {/* Mission headline + description */}
      <section className="py-20 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 leading-snug">
              {page.missionHeadline}
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base italic">
              {page.missionDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 6 clickable image cards — 2 columns, images shown in full */}
      <section className="py-16 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {page.cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
              >
                <Link
                  href={`/research/${card.slug}`}
                  className="group flex items-center gap-4 bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 h-24"
                  data-testid={`research-card-${index}`}
                >
                  <div className="w-32 h-24 flex-shrink-0 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="py-4 pr-4 text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {card.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
