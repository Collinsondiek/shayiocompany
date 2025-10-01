import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Contact Us</h1>
          <p className="text-xl text-center opacity-90">
            Get in touch with Shayio Company Limited
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                We're Here to Help
              </h2>
              <p className="text-lg text-muted-foreground">
                Reach out to us through any of the channels below
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Phone className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-center text-primary">Phone</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-2">Call or WhatsApp us:</p>
                  <a
                    href="tel:+254728208143"
                    className="text-lg font-semibold text-accent hover:underline"
                  >
                    +254 728 208 143
                  </a>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Mail className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="text-xl text-center text-accent">Email</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-2">Send us an email:</p>
                  <a
                    href="mailto:shayiocompanyltd@gmail.com"
                    className="text-lg font-semibold text-accent hover:underline break-all"
                  >
                    shayiocompanyltd@gmail.com
                  </a>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-center text-primary">Location</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-2">Find us at:</p>
                  <p className="text-lg font-semibold">Nairobi, Kenya</p>
                  <p className="text-sm text-muted-foreground mt-2">Delivering Nationwide</p>
                </CardContent>
              </Card>
            </div>

            {/* Social Media Section */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-foreground">
                  Connect With Us on Social Media
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                  <a
                    href="https://www.facebook.com/ShayioCompanyLimited"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-primary hover:text-accent transition-colors"
                  >
                    <Facebook className="h-8 w-8" />
                    <span className="font-semibold">Shayio Company Limited</span>
                  </a>

                  <a
                    href="https://www.instagram.com/shayio_company_ltd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-primary hover:text-accent transition-colors"
                  >
                    <Instagram className="h-8 w-8" />
                    <span className="font-semibold">@shayio_company_ltd</span>
                  </a>

                  <a
                    href="https://www.tiktok.com/@shayiocompanyltd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-primary hover:text-accent transition-colors"
                  >
                    <svg className="h-8 w-8 fill-current" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                    <span className="font-semibold">@shayiocompanyltd</span>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="mt-12 text-center bg-muted/30 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Ready to Partner With Us?
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Contact us today to discuss your distribution needs and get a custom quote
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+254728208143">
                  <button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 rounded-md font-semibold text-lg transition-colors w-full sm:w-auto">
                    Call Now
                  </button>
                </a>
                <a href="https://wa.me/254728208143" target="_blank" rel="noopener noreferrer">
                  <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-md font-semibold text-lg transition-colors w-full sm:w-auto">
                    WhatsApp Us
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
