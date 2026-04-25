import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Bookmark, DollarSign, Shield, FlaskConical, Users } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import config from "@/config/siteConfig.json";

const iconMap: Record<string, React.ReactNode> = {
  trendingUp: <TrendingUp className="w-7 h-7" />,
  bookmark: <Bookmark className="w-7 h-7" />,
  dollarSign: <DollarSign className="w-7 h-7" />,
  handshake: <Users className="w-7 h-7" />,
  flaskConical: <FlaskConical className="w-7 h-7" />,
  shield: <Shield className="w-7 h-7" />
};

export default function ServicesPage() {
  const page = config.servicesPage;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero — centered, dark gradient like original */}
      <section className="relative pt-40 pb-28 flex items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0a0f1e 0%, #0d1a2a 50%, #0a1520 100%)" }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% 60%, rgba(29,136,195,0.12) 0%, transparent 70%)" }} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative text-center"
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white">
            {page.heroTitle}
          </h1>
        </motion.div>
      </section>

      {/* Mission statement */}
      <section className="py-20 bg-card border-y border-border">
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
            <p className="text-lg text-muted-foreground leading-relaxed">
              {page.missionDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 6 summary cards */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {page.summaryCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="bg-card border border-border rounded-2xl p-7 hover:border-primary/40 transition-all duration-300 group"
                data-testid={`service-card-${index}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary/20 transition-colors">
                  {iconMap[card.icon] ?? <Shield className="w-7 h-7" />}
                </div>
                <h3 className="text-base font-bold text-foreground mb-3 leading-snug">{card.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed sections */}
      <section className="py-12 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {page.detailedSections.map((section, index) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 * index }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 pb-4 border-b border-border">
                {section.title}
              </h2>
              <div className="space-y-4 mb-6">
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed">{para}</p>
                ))}
              </div>
              {section.bullets.length > 0 && (
                <ul className="space-y-4 mt-6">
                  {section.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-foreground/90 leading-relaxed">
                        <strong className="text-foreground">{bullet.term}:</strong>{" "}
                        {bullet.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{page.ctaTitle}</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">{page.ctaDescription}</p>
            <Link
              href={page.ctaButtonHref}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-md hover:bg-primary/90 transition-colors"
              data-testid="cta-contact-us"
            >
              {page.ctaButtonLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
