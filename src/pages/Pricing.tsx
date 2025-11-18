import { motion } from "framer-motion";
import { Check, Zap, Building2, Rocket, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Pricing = () => {
  const pricingPlans = [
    {
      name: "Starter",
      price: "₹0",
      period: "/month",
      description: "Perfect for individuals and small brands exploring offline ads for the first time.",
      icon: Zap,
      color: "text-green-400",
      features: [
        "Free access to AdSpecta's ad-space directory",
        "Search & filter by location, type, and budget",
        "Save favorite spaces",
        "Contact space owners directly",
        "Limited campaign tracking (up to 2 active campaigns)",
      ],
      cta: "Start for Free",
      popular: false,
    },
    {
      name: "Professional",
      price: "₹99",
      originalPrice: "₹999",
      period: "/month",
      description: "Best for marketing teams and SMEs that want analytics, automation, and convenience.",
      icon: Building2,
      color: "text-secondary",
      features: [
        "Everything in Starter, plus:",
        "Real-time booking availability",
        "Razorpay-secured online payments",
        "Campaign performance dashboard",
        "Custom booking duration",
        "Email + WhatsApp booking confirmations",
        "Unlimited campaigns",
        "Early access to seasonal deals & ad packages",
      ],
      cta: "Upgrade to Professional",
      popular: true,
      limitedOffer: true,
    },
    {
      name: "Enterprise",
      price: "₹499",
      originalPrice: "₹4,999",
      period: "/month",
      description: "Tailored for agencies, media buyers, and corporate advertisers who manage multiple clients or cities.",
      icon: Rocket,
      color: "text-primary",
      features: [
        "Everything in Professional, plus:",
        "Multi-user team dashboard",
        "API access & analytics export",
        "Priority support + dedicated account manager",
        "AI-driven ad-space recommendations",
        "White-label reporting (with your logo)",
        "Bulk booking support",
        "Custom campaign analytics integration",
        "Offline visibility score reports",
      ],
      cta: "Book a Demo",
      popular: false,
      limitedOffer: true,
    },
  ];

  const addOns = [
    { name: "Ad performance reports by city", price: "₹499 / report" },
    { name: "Audience heatmap access", price: "₹999 / month" },
    { name: "Custom AI targeting suggestions", price: "₹1,499 / month" },
    { name: "Verified listing boost (for space owners)", price: "₹299 / listing" },
  ];

  const comparisonFeatures = [
    { feature: "Access to Directory", starter: true, professional: true, enterprise: true },
    { feature: "Booking System", starter: false, professional: true, enterprise: true },
    { feature: "Analytics Dashboard", starter: false, professional: true, enterprise: true },
    { feature: "Team Access", starter: false, professional: false, enterprise: true },
    { feature: "AI Recommendations", starter: false, professional: false, enterprise: true },
    { feature: "Custom Reports", starter: false, professional: true, enterprise: true },
    { feature: "API Integration", starter: false, professional: false, enterprise: true },
    { feature: "Support", starter: "Email", professional: "Priority", enterprise: "Dedicated Manager" },
  ];

  const whyChoose = [
    "Transparent & fair pricing — no hidden charges",
    "Cancel anytime, no lock-ins",
    "Secure Razorpay checkout",
    "Instant onboarding — get started in minutes",
    "Built for India's offline advertising ecosystem",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6 text-gradient"
          >
            Simple plans for powerful visibility.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Whether you're a growing brand or a media agency — choose a plan that fits your advertising needs. 
            Start exploring ad spaces today with transparent pricing and zero hidden fees.
          </motion.p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Flexible Pricing. Measurable Impact.</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              At AdSpecta, you pay only for what you use. Choose your plan — and start managing your 
              offline ad campaigns with confidence, data, and full control.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {pricingPlans.map((plan, index) => {
              const Icon = plan.icon;
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`relative h-full ${plan.popular ? 'border-primary glow-primary' : ''}`}>
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                        Most Popular
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className={`h-8 w-8 ${plan.color}`} />
                        <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      </div>
                      <div className="mb-4">
                        {plan.originalPrice ? (
                          <div className="flex flex-col gap-1">
                            <div>
                              <span className="line-through text-muted-foreground text-xl mr-2">{plan.originalPrice}</span>
                              <span className="text-4xl font-bold">{plan.price}</span>
                              <span className="text-muted-foreground">{plan.period}</span>
                            </div>
                            <p className="text-sm text-secondary font-medium">Only for first 1000 users</p>
                          </div>
                        ) : (
                          <>
                            <span className="text-4xl font-bold">{plan.price}</span>
                            <span className="text-muted-foreground">{plan.period}</span>
                          </>
                        )}
                      </div>
                      <CardDescription className="text-base">{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                        {plan.cta} →
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">⚡ Optional Add-ons</h2>
            <p className="text-muted-foreground">Add more power to your AdSpecta experience:</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {addOns.map((addon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass-effect">
                  <CardContent className="p-6 flex justify-between items-center">
                    <span className="font-medium">{addon.name}</span>
                    <span className="text-primary font-bold">{addon.price}</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad-Space Owners Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">For Ad-Space Owners</h2>
            <p className="text-xl text-muted-foreground">"List your ad spaces. Get discovered. Earn effortlessly."</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Basic Listing</CardTitle>
                <div className="text-3xl font-bold">Free</div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  List your ad space with location, photos, and pricing.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">List Your Space →</Button>
              </CardFooter>
            </Card>

            <Card className="border-primary glow-primary">
              <CardHeader>
                <CardTitle className="text-2xl">Premium Listing</CardTitle>
                <div className="flex flex-col gap-1">
                  <div className="text-3xl font-bold">
                    <span className="line-through text-muted-foreground text-xl mr-2">₹499</span>
                    ₹49<span className="text-base font-normal text-muted-foreground">/month</span>
                  </div>
                  <p className="text-sm text-secondary font-medium">Only for first 1000 users</p>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Verified badge</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Priority ranking in search results</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Access to owner analytics (views, interest rate)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Auto-approval of recurring bookings</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full">List Your Space →</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Feature Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4">Feature</th>
                  <th className="text-center py-4 px-4">Starter</th>
                  <th className="text-center py-4 px-4">Professional</th>
                  <th className="text-center py-4 px-4">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, index) => (
                  <tr key={index} className="border-b border-border/50">
                    <td className="py-4 px-4 font-medium">{row.feature}</td>
                    <td className="text-center py-4 px-4">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? <Check className="h-5 w-5 text-green-400 mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />
                      ) : (
                        <span className="text-sm">{row.starter}</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {typeof row.professional === 'boolean' ? (
                        row.professional ? <Check className="h-5 w-5 text-green-400 mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />
                      ) : (
                        <span className="text-sm">{row.professional}</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? <Check className="h-5 w-5 text-green-400 mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />
                      ) : (
                        <span className="text-sm">{row.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Choose AdSpecta */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose AdSpecta?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {whyChoose.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-lg glass-effect"
              >
                <Check className="h-6 w-6 text-green-400 shrink-0 mt-1" />
                <span className="text-lg">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Inquiry */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">Need a custom plan or city-wide ad solution?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            We work with enterprises, agencies, and government campaigns to deliver large-scale offline ad visibility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="min-w-[200px]">
              Contact Sales →
            </Button>
            <a href="mailto:enterprise@adspecta.in" className="text-primary hover:underline">
              enterprise@adspecta.in
            </a>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="glass-effect glow-primary border-primary">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">Ready to get your brand seen — everywhere?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join India's smartest offline advertising network today.
              </p>
              <Button size="lg" asChild>
                <Link to="/browse">Start Exploring Spaces →</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
