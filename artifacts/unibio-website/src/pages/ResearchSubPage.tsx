import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import config from "@/config/siteConfig.json";
import NotFound from "@/pages/not-found";

export default function ResearchSubPage() {
  const params = useParams<{ slug: string }>();
  const subPage = config.researchSubPages.find(p => p.slug === params.slug);

  if (!subPage) return <NotFound />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="pt-32 pb-12 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <Link
              href="/research"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              data-testid="back-to-research"
            >
              <ArrowLeft className="w-4 h-4" />
              Research &amp; Education
            </Link>
          </motion.div>

          {/* Tag + Title */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-primary text-xs font-semibold tracking-widest uppercase mb-4">
              {subPage.tag}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-10 leading-tight">
              {subPage.title}
            </h1>
          </motion.div>

          {/* Full image — no cropping */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden mb-10 border border-border"
          >
            <img
              src={subPage.image}
              alt={subPage.title}
              className="w-full h-auto block"
            />
          </motion.div>

          {/* Intro paragraph */}
          {subPage.intro && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-muted-foreground leading-relaxed mb-8 text-base"
            >
              {subPage.intro}
            </motion.p>
          )}

          {/* Bullet points */}
          {subPage.bullets.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="space-y-5"
            >
              {subPage.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-foreground/90 leading-relaxed">
                    <strong className="text-foreground">{bullet.term}:</strong>{" "}
                    {bullet.detail}
                  </span>
                </li>
              ))}
            </motion.ul>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
