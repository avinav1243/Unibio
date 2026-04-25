import { motion } from "framer-motion";
import config from "@/config/siteConfig.json";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >
            <h1 className="text-7xl md:text-9xl font-extrabold tracking-tight mb-4">
              <span className="text-primary">{config.hero.headlineNumber}</span>{" "}
              <span className="text-foreground">{config.hero.brandName}</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto md:mx-0 font-light leading-relaxed">
              {config.hero.subtitle}
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center md:justify-end"
          >
            <img 
              src={config.hero.logoGraphicUrl} 
              alt="UniBio Graphic" 
              className="w-64 h-64 md:w-96 md:h-96 object-contain"
            />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 overflow-x-auto pb-4 hide-scrollbar"
        >
          <div className="flex items-center space-x-8 min-w-max border-b border-border/50 pb-4">
            {config.hero.sectionTabs.map((tab, i) => (
              <a 
                key={i} 
                href={`#${tab.id}`}
                className="text-sm uppercase tracking-wider font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                {tab.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
