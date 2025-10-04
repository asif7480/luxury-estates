import { MapPin, Bed, Bath, Maximize } from "lucide-react";
import { Card } from "./ui/card";

interface PropertyCardProps {
  id: number;
  title: string;
  location: string;
  price: string;
  image: string;
  beds: number;
  baths: number;
  sqft: string;
  category: string;
  onClick: () => void;
}

const PropertyCard = ({ 
  title, 
  location, 
  price, 
  image, 
  beds, 
  baths, 
  sqft,
  onClick 
}: PropertyCardProps) => {
  return (
    <Card 
      className="group overflow-hidden cursor-pointer border-0 shadow-card-luxury hover:shadow-hover-luxury transition-all duration-500 animate-scale-in"
      onClick={onClick}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4 bg-gold text-charcoal px-4 py-2 rounded-md font-semibold shadow-lg">
          {price}
        </div>
      </div>
      
      <div className="p-6 bg-card">
        <h3 className="font-playfair text-2xl font-semibold text-charcoal mb-2 group-hover:text-gold transition-colors">
          {title}
        </h3>
        <div className="flex items-center text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        
        <div className="flex items-center gap-6 text-sm text-foreground pt-4 border-t border-border">
          <div className="flex items-center gap-1">
            <Bed className="w-4 h-4 text-gold" />
            <span>{beds} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4 text-gold" />
            <span>{baths} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="w-4 h-4 text-gold" />
            <span>{sqft} sqft</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PropertyCard;
