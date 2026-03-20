import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Process', href: '#process' },
      { name: 'Technology', href: '#technology' },
      { name: 'Contact', href: '#contact' },
    ],
    services: [
      { name: 'Futures Trading', href: '#expertise' },
      { name: 'Options Strategies', href: '#expertise' },
      { name: 'Crypto Trading', href: '#expertise' },
      { name: 'Research', href: '#strategies' },
    ],
    legal: [
      { name: 'Risk Disclosure', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/5" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Top Section */}
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#00E599] flex items-center justify-center">
                  <span className="text-black font-bold text-xl font-['Outfit']">F</span>
                </div>
                <div>
                  <span className="text-white font-bold text-2xl font-['Outfit'] block leading-tight">FOSCC</span>
                  <span className="text-muted-foreground text-xs uppercase tracking-widest">Capital & Research</span>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-sm">
                Algorithmic trading and quantitative research firm specializing in 
                systematic strategies across global financial markets.
              </p>
              {/* Social Links */}
              <div className="flex items-center gap-4">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 text-muted-foreground hover:text-[#00E599] hover:bg-white/10 transition-all"
                  data-testid="footer-linkedin"
                >
                  <Linkedin size={18} />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 text-muted-foreground hover:text-[#00E599] hover:bg-white/10 transition-all"
                  data-testid="footer-twitter"
                >
                  <Twitter size={18} />
                </a>
                <a 
                  href="mailto:info@foscc.com"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 text-muted-foreground hover:text-[#00E599] hover:bg-white/10 transition-all"
                  data-testid="footer-email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-bold font-['Outfit'] mb-4 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-bold font-['Outfit'] mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-white font-bold font-['Outfit'] mb-4 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass rounded-xl p-6 mb-12"
        >
          <h5 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">Important Disclaimer</h5>
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-[#EF4444]">Risk Warning:</strong> Trading in financial instruments carries a high level of risk and may not be suitable for all investors. 
            Past performance is not indicative of future results. The information provided on this website is for educational and informational purposes only and 
            should not be considered as investment advice. You should carefully consider your investment objectives, level of experience, and risk appetite before 
            trading. Never invest money you cannot afford to lose. FOSCC Capital & Research Pvt Ltd does not guarantee any specific results or returns.
          </p>
        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © {currentYear} FOSCC Capital & Research Pvt Ltd. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with precision in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
