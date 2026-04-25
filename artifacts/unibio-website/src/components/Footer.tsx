import config from "@/config/siteConfig.json";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between mb-12 gap-12 md:gap-8">
          <div className="md:w-1/3">
            <Link href="/">
              <img 
                src={config.footer.logoUrl} 
                alt="195 UniBio Logo" 
                className="h-16 w-auto cursor-pointer mb-6"
              />
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              {config.hero.subtitle}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 md:w-2/3">
            <div>
              <h4 className="text-foreground font-semibold uppercase tracking-wider mb-6">Company</h4>
              <ul className="space-y-4">
                {config.footer.companyLinks.map((link, index) => (
                  <li key={index}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-foreground font-semibold uppercase tracking-wider mb-6">Links</h4>
              <ul className="space-y-4">
                {config.footer.otherLinks.map((link, index) => (
                  <li key={index}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} 195 UniBio. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
