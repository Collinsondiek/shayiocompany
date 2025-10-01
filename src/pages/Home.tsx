import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Phone, ShoppingCart, Truck, CheckCircle, Clock, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Delivering Goods. Enabling Progress.
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-95">
              Your reliable partner in general goods distribution across Kenya
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button variant="secondary" size="lg" className="text-lg font-semibold w-full sm:w-auto">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Shop Now
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="text-lg font-semibold border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary w-full sm:w-auto">
                  Contact Us
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex items-center justify-center space-x-3 text-lg">
              <Phone className="h-6 w-6 text-accent" />
              <span>Call/WhatsApp:</span>
              <a href="tel:+254728208143" className="font-bold text-accent hover:underline">
                +254 728 208 143
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Welcome to Shayio Company Limited
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are a trusted Kenyan logistics and distribution company committed to delivering 
              all types of goods to businesses — reliably, efficiently, and professionally. From 
              shops and supermarkets to schools, hospitals, and offices — we supply the goods you 
              need, when you need them.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Fast Delivery</h3>
                <p className="text-muted-foreground">
                  Nationwide distribution with reliable, timely delivery to your doorstep
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Quality Assured</h3>
                <p className="text-muted-foreground">
                  Safe handling and professional service for all your goods
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">Trusted Partner</h3>
                <p className="text-muted-foreground">
                  Serving businesses across Kenya with excellence and reliability
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 opacity-95">
            Contact us today and let's discuss how we can serve your business
          </p>
          <Link to="/contact">
            <Button variant="secondary" size="lg" className="text-lg font-semibold">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
