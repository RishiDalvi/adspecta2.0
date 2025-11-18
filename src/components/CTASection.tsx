import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <div className="glass-effect rounded-3xl p-12 md:p-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your
              <br />
              <span className="text-gradient">Advertising Journey?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of brands and businesses using AdSpecta to reach
              their audience through strategic offline advertising.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/browse">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-primary group"
                >
                  Explore Spaces
                  <ArrowRight
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                    size={20}
                  />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="glass-effect">
                List Your Space
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              No credit card required • Free to explore • 24/7 support
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
