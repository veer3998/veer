import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      className="py-24 md:py-32 relative bg-[#0A0A0A] overflow-hidden"
      data-testid="cta-section"
    >
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00E599]/5 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00E599]/10 rounded-full blur-[150px] opacity-30" />
      </div>
      
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] text-white mb-6">
            Ready to Start Your{' '}
            <span className="gradient-text">Quant Journey?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Partner with FOSCC Research Capital to explore systematic trading opportunities. 
            Let's discuss how quantitative strategies can work for your goals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={scrollToContact}
              className="btn-primary flex items-center gap-2 text-sm"
              data-testid="cta-partner-button"
            >
              Partner With Us
              <ArrowRight size={18} />
            </Button>
            <Button
              onClick={scrollToContact}
              variant="outline"
              className="btn-secondary text-sm"
              data-testid="cta-learn-button"
            >
              Learn More
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
