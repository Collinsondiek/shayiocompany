import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, TrendingUp, Users, RefreshCw, Smartphone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const channels = [
    {
      icon: TrendingUp,
      title: "Direct Distribution",
      description: "Straight from our source to your business"
    },
    {
      icon: Users,
      title: "Indirect Distribution",
      description: "Through our network of agents and partners"
    },
    {
      icon: RefreshCw,
      title: "Hybrid Model",
      description: "A combination of both, for maximum coverage"
    },
    {
      icon: RefreshCw,
      title: "Reverse Distribution",
      description: "For exchanges and returns"
    },
    {
      icon: Smartphone,
      title: "Digital Access",
      description: "Place and track your orders with ease"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">About Us</h1>
          <p className="text-xl text-center opacity-90">Learn more about Shayio Company Limited</p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">
              Who We Are
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-6">
              SHAYIO COMPANY LIMITED is a trusted Kenyan logistics and distribution company committed 
              to delivering all types of goods to businesses — reliably, efficiently, and professionally.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-center mb-6">
              From shops and supermarkets to schools, hospitals, and offices — we supply the goods you 
              need, when you need them.
            </p>
            <p className="text-xl font-semibold text-center text-primary">
              We're not just a delivery company — we're your supply and distribution partner.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl text-primary">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To provide reliable, efficient, and professional distribution services that connect 
                  businesses to the goods they need — enabling smooth operations, growth, and 
                  sustainability across diverse sectors.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader>
                <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-2xl text-accent">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To be Kenya's leading distribution company, recognized for excellence, trust, and 
                  innovation in delivering goods that power business success.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Distribution Channels */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Our Distribution Channels
          </h2>
          <p className="text-center text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            To make sure goods get to your business the right way, we use multiple distribution strategies
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {channels.map((channel, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-2">
                <CardContent className="pt-6 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <channel.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{channel.title}</h3>
                  <p className="text-muted-foreground">{channel.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-xl font-semibold text-primary mt-12">
            No matter the channel — SHAYIO delivers
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
