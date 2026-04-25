import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import config from "@/config/siteConfig.json";

export default function QualitySection() {
  const qa = config.qualityAssurance;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex(prev => (prev === index ? null : index));
  }

  return (
    <section id="quality-assurance" className="relative py-32 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={qa.backgroundImage}
          alt="Quality Assurance"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-primary mb-6"
          >
            {qa.sectionTitle}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-muted-foreground"
          >
            {qa.description}
          </motion.p>
        </div>

        {/* Expandable cards */}
        <div className="space-y-3">
          {qa.subsections.map((sub, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                className="bg-card/60 backdrop-blur-sm border border-border rounded-2xl overflow-hidden"
                data-testid={`qa-card-${index}`}
              >
                {/* Title row — always visible, clickable */}
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-8 py-6 text-left group hover:bg-card/90 transition-colors"
                  aria-expanded={isOpen}
                  data-testid={`qa-toggle-${index}`}
                >
                  <h3 className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors pr-4">
                    {sub.heading}
                  </h3>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0 text-primary"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.span>
                </button>

                {/* Expanded content — image + text */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 pt-2 border-t border-border/60">
                        <div className="grid md:grid-cols-2 gap-8 items-start">
                          <div className="rounded-xl overflow-hidden">
                            <img
                              src={sub.image}
                              alt={sub.heading}
                              className="w-full h-auto object-cover block"
                            />
                          </div>
                          <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                            {sub.text}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
