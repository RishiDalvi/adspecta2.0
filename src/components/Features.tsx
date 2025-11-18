import { motion } from "framer-motion";
import { Target, Shield, TrendingUp, Zap, MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Target,
    title: "Smart Targeting",
    description:
      "AI-powered recommendations to find the perfect ad spaces for your target audience and campaign goals.",
  },
  {
    icon: Shield,
    title: "Verified Spaces",
    description:
      "All advertising spaces are verified and rated by our team to ensure quality and authenticity.",
  },
  {
    icon: TrendingUp,
    title: "Real-Time Analytics",
    description:
      "Track impressions, engagement, and ROI with comprehensive analytics and reporting tools.",
  },
  {
    icon: Zap,
    title: "Instant Booking",
    description:
      "Book and confirm your advertising space in minutes with our streamlined booking system.",
  },
  {
    icon: MapPin,
    title: "Location Intelligence",
    description:
      "Discover high-traffic locations with detailed foot traffic data and visibility metrics.",
  },
  {
    icon: Clock,
    title: "Flexible Duration",
    description:
      "Choose from daily, weekly, or monthly bookings to match your campaign schedule perfectly.",
  },
];

const Features = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-gradient">AdSpecta</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to run successful offline advertising campaigns
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="glass-effect border-primary/20 hover:border-primary/50 transition-all duration-300 group h-full">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 glow-primary">
                    <feature.icon className="text-primary-foreground" size={24} />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
