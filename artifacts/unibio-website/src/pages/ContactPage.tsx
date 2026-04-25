import { motion } from "framer-motion";
import { Linkedin, Send } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import config from "@/config/siteConfig.json";

export default function ContactPage() {
  const page = config.contactPage;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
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

      {/* How to reach us + form */}
      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

          {/* LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
              {page.howToReachTitle}
            </h2>
            <a
              href={page.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-4 bg-card border border-border rounded-xl text-foreground font-semibold hover:border-primary/50 hover:text-primary transition-all duration-200 group"
              data-testid="linkedin-link"
            >
              <div className="w-10 h-10 rounded-lg bg-[#0077B5]/10 flex items-center justify-center text-[#0077B5] group-hover:bg-[#0077B5]/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </div>
              {page.linkedinLabel}
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
