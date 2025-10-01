import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Truck, MapPin, RefreshCcw, Smartphone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Services = () => {
  const services = [
    {
      icon: Building2,
      title: "Business-to-Business Distribution",
      description: "Supplying goods directly to retailers, wholesalers, and institutions. We understand B2B needs and deliver accordingly."
    },
    {
      icon: Truck,
      title: "Bulk Goods Delivery",
      description: "Timely delivery of large or frequent orders to your premises. Perfect for businesses that need consistent supply."
    },
    {
      icon: MapPin,
      title: "Last-Mile Distribution",
      description: "Ensuring goods reach even the most remote business locations across Kenya. We go where others don't."
    },
    {
      icon: RefreshCcw,
      title: "Reverse Logistics",
      description: "Handling returns and restocking efficiently. We make the reverse supply chain as smooth as the forward one."
    },
    {
      icon: Smartphone,
      title: "Digital Ordering & Tracking",
      description: "Seamless order placement and real-time updates via phone or platform. Stay informed every step of the way."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Our Services</h1>
          <p className="text-xl text-center opacity-90">
            Comprehensive distribution solutions for your business
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="border-2 hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ready to Streamline Your Supply Chain?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Whether you need regular deliveries, bulk orders, or specialized logistics solutions, 
              Shayio Company Limited has the expertise and infrastructure to support your business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+254728208143" className="inline-block">
                <button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 rounded-md font-semibold text-lg transition-colors">
                  Call Us Now
                </button>
              </a>
              <a href="/contact" className="inline-block">
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-md font-semibold text-lg transition-colors">
                  Request a Quote
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
