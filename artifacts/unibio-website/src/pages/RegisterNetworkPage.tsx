import { motion } from "framer-motion";
import { CheckCircle, Network } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import config from "@/config/siteConfig.json";

export default function RegisterNetworkPage() {
  const page = config.registerNetworkPage;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    networkName: "",
    institution: "",
    country: "",
    networkType: "",
    researchAreas: [] as string[],
    contactName: "",
    contactTitle: "",
    contactEmail: "",
    contactPhone: "",
    description: "",
    agreeTerms: false
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value
    }));
  }

  function handleResearchArea(area: string) {
    setFormData(prev => ({
      ...prev,
      researchAreas: prev.researchAreas.includes(area)
        ? prev.researchAreas.filter(a => a !== area)
        : [...prev.researchAreas, area]
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-4">
              Registration
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              {page.heroTitle}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
              {page.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-14 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {page.benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4"
                data-testid={`benefit-${index}`}
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-card border border-border rounded-2xl p-8 md:p-12"
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Network className="w-9 h-9 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Registration Submitted!</h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  Thank you for registering your Network. Our team will review your application and reach out to discuss collaboration opportunities within 3-5 business days.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-foreground mb-2">{page.formTitle}</h2>
                <p className="text-muted-foreground mb-8">{page.formSubtitle}</p>

                <form onSubmit={handleSubmit} className="space-y-8" data-testid="network-registration-form">
                  {/* Network Info */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-5 pb-2 border-b border-border">Network / Institution Information</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Network / Institution Name <span className="text-primary">*</span>
                        </label>
                        <input
                          name="networkName"
                          type="text"
                          required
                          value={formData.networkName}
                          onChange={handleChange}
                          placeholder="Your network or institution name"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                          data-testid="input-network-name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Parent Institution
                        </label>
                        <input
                          name="institution"
                          type="text"
                          value={formData.institution}
                          onChange={handleChange}
                          placeholder="University, hospital, or organization"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                          data-testid="input-institution"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Country <span className="text-primary">*</span>
                        </label>
                        <input
                          name="country"
                          type="text"
                          required
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="Country"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                          data-testid="input-country"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Network Type <span className="text-primary">*</span>
                        </label>
                        <select
                          name="networkType"
                          required
                          value={formData.networkType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-colors"
                          data-testid="select-network-type"
                        >
                          <option value="">Select type</option>
                          {page.networkTypes.map((type, i) => (
                            <option key={i} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Research Areas */}
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-foreground mb-3">Research Areas of Interest</label>
                      <div className="flex flex-wrap gap-2">
                        {page.researchAreas.map((area, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleResearchArea(area)}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                              formData.researchAreas.includes(area)
                                ? "bg-primary text-white border-primary"
                                : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                            }`}
                            data-testid={`area-${i}`}
                          >
                            {area}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium text-foreground mb-2">Network Description</label>
                      <textarea
                        name="description"
                        rows={4}
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Briefly describe your network, research focus, and collaboration interests..."
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                        data-testid="textarea-description"
                      />
                    </div>
                  </div>

                  {/* Contact */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-5 pb-2 border-b border-border">Primary Contact</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name <span className="text-primary">*</span>
                        </label>
                        <input
                          name="contactName"
                          type="text"
                          required
                          value={formData.contactName}
                          onChange={handleChange}
                          placeholder="Contact person name"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                          data-testid="input-contact-name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Title / Position</label>
                        <input
                          name="contactTitle"
                          type="text"
                          value={formData.contactTitle}
                          onChange={handleChange}
                          placeholder="e.g. Principal Investigator, Director"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                          data-testid="input-contact-title"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address <span className="text-primary">*</span>
                        </label>
                        <input
                          name="contactEmail"
                          type="email"
                          required
                          value={formData.contactEmail}
                          onChange={handleChange}
                          placeholder="you@institution.com"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                          data-testid="input-contact-email"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                        <input
                          name="contactPhone"
                          type="tel"
                          value={formData.contactPhone}
                          onChange={handleChange}
                          placeholder="+1 (000) 000-0000"
                          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                          data-testid="input-contact-phone"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-3">
                    <input
                      name="agreeTerms"
                      type="checkbox"
                      required
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 rounded border-border accent-primary"
                      data-testid="checkbox-terms"
                    />
                    <label className="text-sm text-muted-foreground">
                      I agree to the 195 UniBio <span className="text-primary underline cursor-pointer">Terms of Service</span> and confirm that the information provided is accurate. I understand that my application will be reviewed before approval.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 px-10 py-4 bg-primary text-white font-semibold rounded-md hover:bg-primary/90 transition-colors"
                    data-testid="button-submit"
                  >
                    <Network className="w-4 h-4" />
                    Submit Network Registration
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
