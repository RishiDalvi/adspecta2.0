import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-effect"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
         <Link to="/" className="flex items-center space-x-2">
         <img src="/adlogo.png" alt="AdSpecta Logo" className="w-8 h-8 object-contain rounded-lg" />
         <span className="font-heading font-bold text-xl">AdSpecta</span>
         </Link>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/browse" className="hover:text-primary transition-colors">
              Browse Spaces
            </Link>
            <Link to="/how-it-works" className="hover:text-primary transition-colors">
              How It Works
            </Link>
            <Link to="/pricing" className="hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link to="/about" className="hover:text-primary transition-colors">
              About
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/provider-auth">
              <Button variant="ghost">Provider Login</Button>
            </Link>
            <Link to="/provider-auth">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-primary">
                List Your Space
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-effect"
          >
            <div className="container mx-auto px-4 py-4 space-y-4">
              <Link
                to="/browse"
                className="block py-2 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Browse Spaces
              </Link>
              <Link
                to="/how-it-works"
                className="block py-2 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                How It Works
              </Link>
              <Link
                to="/pricing"
                className="block py-2 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link
                to="/about"
                className="block py-2 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <div className="pt-4 space-y-2">
                <Link to="/provider-auth" className="block" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full">
                    Provider Login
                  </Button>
                </Link>
                <Link to="/provider-auth" className="block" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                    List Your Space
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
