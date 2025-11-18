import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Search,
  BarChart3,
  CreditCard,
  LineChart,
  Target,
  Building2,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      color: "primary",
      icon: Search,
      title: "Find the Perfect Ad Space",
      description:
        "Explore thousands of verified offline advertising spaces — from hoardings and buses to event stalls and shop boards. Filter by location, category, and budget to find exactly what your campaign needs.",
      visual: "🗺️",
    },
    {
      number: "02",
      color: "secondary",
      icon: BarChart3,
      title: "Compare, Analyze & Choose Smartly",
      description:
        "Get detailed insights — estimated impressions, visibility scores, and pricing analytics to make data-backed ad decisions.",
      visual: "📊",
    },
    {
      number: "03",
      color: "accent",
      icon: CreditCard,
      title: "Book and Pay Securely",
      description:
        "Use Razorpay-powered checkout to confirm your booking instantly. Generate invoices and receive confirmation in your inbox.",
      visual: "💳",
    },
    {
      number: "04",
      color: "primary",
      icon: LineChart,
      title: "Track Campaign Performance",
      description:
        "Stay informed with campaign reports, visibility insights, and reach analysis right inside your advertiser dashboard.",
      visual: "📈",
    },
  ];

  const timelineSteps = [
    { label: "Discover", icon: Search },
    { label: "Analyze", icon: BarChart3 },
    { label: "Book", icon: CreditCard },
    { label: "Track", icon: LineChart },
    { label: "Grow", icon: Target },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto text-center relative z-10"
        >
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
            How <span className="text-gradient">AdSpecta</span> Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From discovery to deployment — your complete guide to offline
            advertising made simple, smart, and scalable.
          </p>
        </motion.div>
      </section>

      {/* Steps Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="space-y-32">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-12`}
              >
                {/* Content */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="text-6xl font-bold text-muted-foreground/20">
                      {step.number}
                    </div>
                    <div className={`p-3 rounded-xl bg-${step.color}/10 glow-${step.color}`}>
                      <step.icon className={`w-8 h-8 text-${step.color}`} />
                    </div>
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold">
                    {step.title}
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Visual */}
                <div className="flex-1">
                  <Card className="glass-effect p-12 text-center">
                    <div className="text-9xl mb-4">{step.visual}</div>
                    <div className="text-sm text-muted-foreground">
                      Step {step.number}
                    </div>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Flow Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              For Advertisers & <span className="text-gradient">Ad Owners</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Two powerful platforms, one seamless experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* For Advertisers */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-effect p-8 h-full hover:scale-105 transition-transform">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-primary/10 glow-primary">
                    <Target className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold">
                    For Advertisers
                  </h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Discover and book verified ad spaces",
                    "Pay securely and manage campaigns",
                    "Track performance with analytics dashboard",
                    "Get detailed ROI insights",
                    "24/7 customer support",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/browse">
                  <Button className="w-full mt-8 bg-gradient-to-r from-primary to-secondary hover:opacity-90 group">
                    Explore Spaces
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </Card>
            </motion.div>

            {/* For Space Owners */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-effect p-8 h-full hover:scale-105 transition-transform">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-secondary/10 glow-secondary">
                    <Building2 className="w-10 h-10 text-secondary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold">
                    For Space Owners
                  </h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "List your space in minutes",
                    "Approve bookings & manage availability",
                    "Earn revenue from verified advertisers",
                    "Automated payment processing",
                    "Built-in messaging system",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/provider-auth">
                  <Button className="w-full mt-8 bg-gradient-to-r from-secondary to-primary hover:opacity-90 group">
                    List Your Space
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Your Journey with <span className="text-gradient">AdSpecta</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Five simple steps to offline advertising success
            </p>
          </motion.div>

          {/* Desktop Timeline */}
          <div className="hidden md:block relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary transform -translate-y-1/2" />
            <div className="flex justify-between items-center relative">
              {timelineSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-20 h-20 rounded-full glass-effect flex items-center justify-center mb-4 glow-primary hover:scale-110 transition-transform">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <span className="font-semibold">{step.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden space-y-6">
            {timelineSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-16 h-16 rounded-full glass-effect flex items-center justify-center glow-primary flex-shrink-0">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-semibold text-lg">{step.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 blur-3xl" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-effect rounded-3xl p-12 md:p-16 text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Let Your Brand Be Seen —{" "}
              <span className="text-gradient">Everywhere</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              AdSpecta helps your message reach real people in the real world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/browse">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-primary group"
                >
                  Explore Spaces
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/provider-auth">
                <Button size="lg" variant="outline" className="glass-effect">
                  List Your Space
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 px-4 border-t border-border/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center space-y-6"
          >
            <h3 className="font-heading text-2xl font-bold">
              Get updates about top advertising spots near you
            </h3>
            <div className="flex gap-2 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="glass-effect"
              />
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Join 10,000+ advertisers staying updated with the best spaces
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorks;
