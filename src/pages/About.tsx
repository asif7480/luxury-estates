import { Building2, Award, Users, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream/20 to-transparent">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-charcoal mb-6">
            About <span className="text-gold">Luxury Estates</span>
          </h1>
          <p className="text-lg md:text-xl text-charcoal/70 max-w-3xl mx-auto">
            Redefining luxury real estate with unparalleled service and
            exclusive access to the world's most prestigious properties.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Our Mission
              </h2>
              <p className="text-charcoal/70 mb-4 leading-relaxed">
                At Luxury Estates, we believe that finding the perfect home is
                more than just a transaction—it's about discovering a lifestyle.
                With over 25 years of experience in the luxury real estate
                market, we've built our reputation on trust, expertise, and an
                unwavering commitment to excellence.
              </p>
              <p className="text-charcoal/70 leading-relaxed">
                Our team of seasoned professionals specializes in connecting
                discerning clients with extraordinary properties that match
                their unique vision and aspirations.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-cream/30 p-6 rounded-lg border border-gold/20">
                <Building2 className="w-12 h-12 text-gold mb-4" />
                <h3 className="font-playfair text-2xl font-bold text-charcoal mb-2">
                  500+
                </h3>
                <p className="text-charcoal/70">Premium Properties</p>
              </div>
              <div className="bg-cream/30 p-6 rounded-lg border border-gold/20">
                <Award className="w-12 h-12 text-gold mb-4" />
                <h3 className="font-playfair text-2xl font-bold text-charcoal mb-2">
                  25+
                </h3>
                <p className="text-charcoal/70">Years Experience</p>
              </div>
              <div className="bg-cream/30 p-6 rounded-lg border border-gold/20">
                <Users className="w-12 h-12 text-gold mb-4" />
                <h3 className="font-playfair text-2xl font-bold text-charcoal mb-2">
                  1000+
                </h3>
                <p className="text-charcoal/70">Satisfied Clients</p>
              </div>
              <div className="bg-cream/30 p-6 rounded-lg border border-gold/20">
                <TrendingUp className="w-12 h-12 text-gold mb-4" />
                <h3 className="font-playfair text-2xl font-bold text-charcoal mb-2">
                  $2B+
                </h3>
                <p className="text-charcoal/70">Sales Volume</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-gold" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">
                Excellence
              </h3>
              <p className="text-charcoal/70">
                We maintain the highest standards in every interaction, ensuring
                exceptional service that exceeds expectations.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gold" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">
                Integrity
              </h3>
              <p className="text-charcoal/70">
                Trust and transparency are the foundation of our relationships
                with clients and partners.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-gold" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-charcoal mb-3">
                Innovation
              </h3>
              <p className="text-charcoal/70">
                We leverage cutting-edge technology and market insights to
                deliver superior results.
              </p>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-charcoal text-cream py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="font-playfair text-3xl font-bold mb-4">
            Luxury <span className="text-gold">Estates</span>
          </div>
          <p className="text-cream/70 mb-6">
            Your gateway to extraordinary living
          </p>
          <p className="text-cream/50 text-sm">
            © 2025 Luxury Estates. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;
