import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Feedback = () => {
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.feedback ||
      rating === 0
    ) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields and provide a rating.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Thank You!",
      description: "Your feedback has been submitted successfully.",
    });

    // Reset form
    setFormData({ name: "", email: "", feedback: "" });
    setRating(0);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream/20 to-transparent">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-charcoal mb-6">
            Your <span className="text-gold">Feedback</span>
          </h1>
          <p className="text-lg md:text-xl text-charcoal/70 max-w-3xl mx-auto">
            We value your opinion and strive to continuously improve our service
          </p>
        </div>
      </section>

      {/* Feedback Form */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-cream/20 p-8 rounded-lg border border-gold/20"
          >
            <div className="mb-6">
              <Label htmlFor="name" className="text-charcoal mb-2 block">
                Your Name
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full"
                placeholder="John Doe"
              />
            </div>

            <div className="mb-6">
              <Label htmlFor="email" className="text-charcoal mb-2 block">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full"
                placeholder="john@example.com"
              />
            </div>

            <div className="mb-6">
              <Label className="text-charcoal mb-2 block">
                Rate Your Experience
              </Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= (hoveredRating || rating)
                          ? "fill-gold text-gold"
                          : "text-charcoal/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <Label htmlFor="feedback" className="text-charcoal mb-2 block">
                Your Feedback
              </Label>
              <Textarea
                id="feedback"
                value={formData.feedback}
                onChange={(e) =>
                  setFormData({ ...formData, feedback: e.target.value })
                }
                className="w-full min-h-[150px]"
                placeholder="Share your experience with us..."
              />
            </div>

            <Button type="submit" variant="hero" className="w-full">
              Submit Feedback
            </Button>
          </form>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cream/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-12 text-center">
            What Our Clients Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-6 rounded-lg border border-gold/20">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-charcoal/70 mb-4">
                "Exceptional service and stunning properties. The team went
                above and beyond to find our dream home."
              </p>
              <p className="font-playfair font-bold text-charcoal">
                - Sarah M.
              </p>
            </div>
            <div className="bg-background p-6 rounded-lg border border-gold/20">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-charcoal/70 mb-4">
                "Professional, knowledgeable, and incredibly helpful throughout
                the entire process."
              </p>
              <p className="font-playfair font-bold text-charcoal">
                - Michael R.
              </p>
            </div>
            <div className="bg-background p-6 rounded-lg border border-gold/20">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-charcoal/70 mb-4">
                "The best luxury real estate experience we've ever had. Highly
                recommended!"
              </p>
              <p className="font-playfair font-bold text-charcoal">
                - Jennifer L.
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

export default Feedback;
