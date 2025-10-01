import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Shield, DollarSign, Users, Briefcase, Map } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Fast & Reliable Delivery",
      description: "We pride ourselves on punctuality and consistency. Your goods arrive when promised, every time."
    },
    {
      icon: Shield,
      title: "Safe Handling of Goods",
      description: "Professional packaging, careful transport, and secure delivery ensure your products reach their destination in perfect condition."
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      description: "No hidden fees, no surprises. Our pricing is clear, competitive, and fair for the value we deliver."
    },
    {
      icon: Users,
      title: "Professional Drivers & Staff",
      description: "Our team is trained, experienced, and committed to providing excellent customer service at every touchpoint."
    },
    {
      icon: Briefcase,
      title: "Business-Centered Logistics",
      description: "We understand business needs. Our solutions are designed specifically for B2B operations and commercial requirements."
    },
    {
      icon: Map,
      title: "Kenya-Wide Coverage",
      description: "From Nairobi to the coast, from major cities to remote areas — we deliver across Kenya with the same level of excellence."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Why Choose Us</h1>
          <p className="text-xl text-center opacity-90">
            The Shayio Company Limited advantage
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                What Sets Us Apart
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                When you partner with Shayio Company Limited, you're choosing more than a logistics 
                provider — you're choosing a committed partner in your business success.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="border-2 hover:shadow-lg transition-shadow h-full">
                  <CardHeader>
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                      <benefit.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-primary">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial/Trust Section */}
      <section className="py-16 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Trusted by Businesses Across Kenya
            </h2>
            <p className="text-lg mb-8 opacity-95 leading-relaxed">
              From small shops to large institutions, businesses across Kenya rely on Shayio Company 
              Limited for their supply and distribution needs. Join our growing network of satisfied clients 
              and experience the difference that professional, reliable logistics can make for your business.
            </p>
            <a href="/contact" className="inline-block">
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-md font-semibold text-lg transition-colors">
                Become a Partner
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WhyChooseUs;
