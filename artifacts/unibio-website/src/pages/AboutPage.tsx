import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import config from "@/config/siteConfig.json";

export default function AboutPage() {
  const page = config.aboutPage;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero — centered dark gradient matching original */}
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
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white">
            {page.heroTitle}
          </h1>
        </motion.div>
      </section>

      {/* Innovation headline + description */}
      <section className="py-20 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 leading-snug">
              {page.innovationHeadline}
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base">
              {page.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-background border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">{page.missionTitle}</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">{page.missionText}</p>
          </motion.div>
        </div>
      </section>

      {/* CTA highlight */}
      <section className="py-20 bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">{page.ctaHeadline}</h2>
            <p className="text-muted-foreground leading-relaxed text-lg max-w-3xl mx-auto">{page.ctaText}</p>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-14 text-center"
          >
            {page.teamTitle}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {page.team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
                data-testid={`team-member-${index}`}
              >
                <div className="w-40 h-40 rounded-full overflow-hidden mb-5 border-2 border-border">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{member.title}</p>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                    data-testid={`linkedin-${index}`}
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
