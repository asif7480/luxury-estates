import { X, MapPin, Bed, Bath, Maximize, Car } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";

interface PropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: {
    id: number;
    title: string;
    location: string;
    price: string;
    image: string;
    beds: number;
    baths: number;
    sqft: string;
    description: string;
    features: string[];
  } | null;
}

const PropertyModal = ({ isOpen, onClose, property }: PropertyModalProps) => {
  if (!property) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-50 rounded-full bg-charcoal/80 p-2 text-cream hover:bg-charcoal transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-96 overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-overlay p-8">
            <div className="text-gold text-3xl font-bold mb-2">{property.price}</div>
            <h2 className="font-playfair text-4xl font-bold text-cream mb-2">
              {property.title}
            </h2>
            <div className="flex items-center text-cream/90">
              <MapPin className="w-5 h-5 mr-2" />
              <span className="text-lg">{property.location}</span>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pb-8 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="bg-gold/10 p-3 rounded-lg">
                <Bed className="w-6 h-6 text-gold" />
              </div>
              <div>
                <div className="text-2xl font-bold text-charcoal">{property.beds}</div>
                <div className="text-sm text-muted-foreground">Bedrooms</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-gold/10 p-3 rounded-lg">
                <Bath className="w-6 h-6 text-gold" />
              </div>
              <div>
                <div className="text-2xl font-bold text-charcoal">{property.baths}</div>
                <div className="text-sm text-muted-foreground">Bathrooms</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-gold/10 p-3 rounded-lg">
                <Maximize className="w-6 h-6 text-gold" />
              </div>
              <div>
                <div className="text-2xl font-bold text-charcoal">{property.sqft}</div>
                <div className="text-sm text-muted-foreground">Square Feet</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-gold/10 p-3 rounded-lg">
                <Car className="w-6 h-6 text-gold" />
              </div>
              <div>
                <div className="text-2xl font-bold text-charcoal">3</div>
                <div className="text-sm text-muted-foreground">Garage</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-playfair text-2xl font-semibold text-charcoal mb-4">
              Description
            </h3>
            <p className="text-foreground/80 leading-relaxed">{property.description}</p>
          </div>

          <div className="mb-8">
            <h3 className="font-playfair text-2xl font-semibold text-charcoal mb-4">
              Premium Features
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {property.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-foreground/80">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" className="flex-1">
              Schedule Private Viewing
            </Button>
            <Button variant="premium" size="lg" className="flex-1">
              Request Information
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PropertyModal;
