import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Target,
  Eye,
  Zap,
  Shield,
  BarChart3,
  Sparkles,
  CheckCircle2,
  Users,
  Mail,
  Linkedin,
  Twitter,
  Instagram,
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Zap,
      title: "Smart Discovery",
      description:
        "Find ad spaces based on city, visibility, and audience data — no more guesswork.",
    },
    {
      icon: Shield,
      title: "Verified Listings",
      description:
        "All ad spaces on AdSpecta are manually verified for legitimacy and performance.",
    },
    {
      icon: CheckCircle2,
      title: "Instant Bookings",
      description:
        "Compare rates, check availability, and confirm bookings instantly — all in one place.",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description:
        "Razorpay-powered payment system ensures reliability and instant confirmations.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description:
        "Real-time data on impressions, reach, and ROI to help you make better ad decisions.",
    },
    {
      icon: Sparkles,
      title: "AI Matching (Coming Soon)",
      description:
        "AdSpecta will soon use AI to recommend the most effective ad spaces for your campaign goals.",
    },
  ];

  const values = [
    {
      title: "Transparency",
      description: "Every deal, every space, every booking — crystal clear.",
    },
    {
      title: "Innovation",
      description: "We push technology to bring intelligence to outdoor media.",
    },
    {
      title: "Integrity",
      description: "We stand by our partners, users, and their trust in us.",
    },
    {
      title: "Impact",
      description: "We measure success by visibility, not vanity.",
    },
  ];

  const futureFeatures = [
    "AI-driven ad recommendations",
    "Real-time audience heatmaps",
    "Nationwide ad-space discovery",
    "Brand visibility scoring system",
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
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6">
            About <span className="text-gradient">AdSpecta</span>
          </h1>
          <p className="text-2xl md:text-3xl font-heading mb-8 text-muted-foreground">
            Space that Speaks.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            In a world dominated by digital noise, real-world visibility still
            speaks the loudest. AdSpecta bridges the gap between offline reach
            and digital intelligence — helping brands find, book, and manage
            offline advertising spaces with the same simplicity as online ads.
          </p>
        </motion.div>
      </section>

      {/* Who We Are */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-primary" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                Who We Are
              </h2>
            </div>
            <Card className="glass-effect p-8 md:p-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                AdSpecta is an AI-powered offline advertising marketplace
                designed to connect advertisers with verified ad space owners —
                from hoardings and billboards to shop fronts, vehicles, stalls,
                and event zones.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Advertisers,</strong> to
                    discover and book ad spaces based on location, audience, and
                    budget,
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">
                      Ad-Space Owners,
                    </strong>{" "}
                    to list, monetize, and manage their available inventory
                    effortlessly.
                  </p>
                </div>
              </div>
              <p className="text-lg font-semibold mt-8 text-primary">
                What once took weeks of manual searching, calling, and
                negotiating — now happens in minutes.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5" />
        <div className="container mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="glass-effect p-8 md:p-10 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="w-10 h-10 text-primary" />
                  <h2 className="font-heading text-3xl font-bold">
                    Our Mission
                  </h2>
                </div>
                <p className="text-xl font-semibold text-gradient mb-4">
                  "To simplify offline advertising through technology,
                  transparency, and trust."
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We aim to bring structure to the fragmented outdoor
                  advertising industry by providing a unified digital platform
                  that makes visibility measurable, booking seamless, and
                  management effortless.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="glass-effect p-8 md:p-10 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <Eye className="w-10 h-10 text-secondary" />
                  <h2 className="font-heading text-3xl font-bold">
                    Our Vision
                  </h2>
                </div>
                <p className="text-xl font-semibold text-gradient mb-4">
                  "To empower every brand — big or small — to be seen
                  everywhere."
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  AdSpecta envisions a world where every business can advertise
                  confidently, knowing exactly where, how, and why their brand
                  will make an impact in the real world.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              What Makes AdSpecta{" "}
              <span className="text-gradient">Different</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We are redefining offline advertising with technology and trust
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-effect p-6 h-full hover:scale-105 transition-transform">
                  <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 glow-primary">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8 text-center">
              Our <span className="text-gradient">Story</span>
            </h2>
            <Card className="glass-effect p-8 md:p-12">
              <p className="text-xl font-semibold mb-6 text-primary">
                AdSpecta was founded with a simple belief —
              </p>
              <p className="text-2xl font-heading mb-8 text-gradient">
                "Offline visibility should be as smart and measurable as online
                ads."
              </p>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  It started when our founder, <strong className="text-foreground">Rushikesh Dalavi</strong>, realized how
                  inefficient and unorganized the offline advertising industry
                  had become. Brands struggled to find trusted ad spaces, while
                  thousands of verified space owners were underutilized.
                </p>
                <p>
                  What began as a startup project soon evolved into a powerful
                  platform — merging technology, data, and design to make
                  offline advertising transparent, trackable, and impactful.
                </p>
                <p className="text-lg font-semibold text-foreground">
                  Today, AdSpecta is redefining how businesses think about
                  outdoor marketing — one billboard at a time.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Users className="w-8 h-8 text-primary" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                The People Behind AdSpecta
              </h2>
            </div>
            <Card className="glass-effect p-8 md:p-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We are a team of engineers, marketers, designers, and dreamers
                who believe in technology&apos;s power to simplify the complex. From{" "}
                <strong className="text-foreground">Pune, India</strong> — we are building tools
                that empower both brands and business owners to succeed.
              </p>
              <p className="text-lg mb-6 text-foreground">
                If you share our vision to revolutionize how India advertises,
                we&apos;d love to collaborate.
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:connect@adspecta.in"
                  className="flex items-center justify-center gap-2 text-primary hover:underline"
                >
                  <Mail className="w-5 h-5" />
                  connect@adspecta.in
                </a>
                <div className="flex items-center justify-center gap-6">
                  <a
                    href="https://linkedin.com/company/ktech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a
                    href="https://twitter.com/kalitech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Twitter className="w-6 h-6" />
                  </a>
                  <a
                    href="https://instagram.com/kaliyug.technologies"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Values */}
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
              Our <span className="text-gradient">Values</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-effect p-6 h-full text-center hover:scale-105 transition-transform">
                  <h3 className="font-heading text-xl font-bold mb-3 text-primary">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Ahead */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <Sparkles className="w-8 h-8 text-primary" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-center">
                The Future <span className="text-gradient">Ahead</span>
              </h2>
            </div>
            <Card className="glass-effect p-8 md:p-12">
              <p className="text-lg text-muted-foreground mb-6 text-center">
                The next chapter of AdSpecta includes:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {futureFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <p className="text-lg text-center text-foreground">
                We are just getting started — and we are excited to transform how
                India advertises offline.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 blur-3xl" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-effect rounded-3xl p-12 md:p-16 text-center max-w-4xl mx-auto"
          >
            <p className="text-2xl md:text-3xl font-heading font-bold mb-8">
              "AdSpecta is not just a platform —{" "}
              <span className="text-gradient">
                it&apos;s your gateway to the world&apos;s most visible opportunities.
              </span>
              "
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-primary"
            >
              Start Your Journey
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
