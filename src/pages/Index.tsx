import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PropertyFilters from "@/components/PropertyFilters";
import PropertyCard from "@/components/PropertyCard";
import PropertyModal from "@/components/PropertyModal";
import ContactForm from "@/components/ContactForm";

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

const properties = [
  {
    id: 1,
    title: "Ocean Vista Residence",
    location: "Malibu, California",
    price: "$24.5M",
    image: property1,
    beds: 6,
    baths: 8,
    sqft: "12,500",
    category: "Beachfront",
    description: "Experience unparalleled luxury in this stunning oceanfront masterpiece. Floor-to-ceiling windows frame breathtaking Pacific views, while the open-concept design seamlessly blends indoor and outdoor living spaces.",
    features: [
      "Private beach access",
      "Infinity edge pool",
      "Wine cellar",
      "Home theater",
      "Smart home automation",
      "Gourmet chef's kitchen",
      "Spa and wellness center",
      "Guest house"
    ]
  },
  {
    id: 2,
    title: "Alpine Summit Estate",
    location: "Aspen, Colorado",
    price: "$18.9M",
    image: property2,
    beds: 5,
    baths: 6,
    sqft: "9,800",
    category: "Mountain",
    description: "A rare mountain retreat offering ski-in/ski-out access and panoramic views of the Rockies. This architectural gem combines rustic elegance with modern luxury.",
    features: [
      "Ski-in/ski-out access",
      "Heated driveway",
      "Stone fireplace",
      "Mountain views",
      "Hot tub deck",
      "Game room",
      "Home gym",
      "Sauna"
    ]
  },
  {
    id: 3,
    title: "Metropolitan Penthouse",
    location: "Manhattan, New York",
    price: "$32.7M",
    image: property3,
    beds: 4,
    baths: 5,
    sqft: "8,500",
    category: "Urban",
    description: "Crowning jewel of Manhattan's skyline. This ultra-luxury penthouse offers 360-degree views, impeccable design, and unmatched sophistication in the heart of the city.",
    features: [
      "Private elevator",
      "360-degree views",
      "Rooftop terrace",
      "Concierge service",
      "Smart building",
      "Library",
      "Chef's kitchen",
      "Master suite terrace"
    ]
  },
  {
    id: 4,
    title: "Château de Provence",
    location: "Provence, France",
    price: "$15.2M",
    image: property4,
    beds: 8,
    baths: 7,
    sqft: "15,000",
    category: "Countryside",
    description: "Timeless French elegance meets modern comfort in this historic château. Set among lavender fields and vineyards, this estate embodies the romance of Provence.",
    features: [
      "Historic architecture",
      "Vineyard",
      "Formal gardens",
      "Tennis court",
      "Pool house",
      "Wine cellar",
      "Chef's kitchen",
      "Staff quarters"
    ]
  },
  {
    id: 5,
    title: "Desert Oasis Villa",
    location: "Dubai, UAE",
    price: "$21.3M",
    image: property5,
    beds: 7,
    baths: 9,
    sqft: "14,200",
    category: "Urban",
    description: "A modern masterpiece in the heart of Dubai. This villa combines contemporary Arabian architecture with world-class amenities and stunning desert views.",
    features: [
      "Private courtyard",
      "Infinity pool",
      "Home automation",
      "Security system",
      "Staff quarters",
      "Cinema room",
      "Spa facilities",
      "Landscaped gardens"
    ]
  },
  {
    id: 6,
    title: "Tropical Paradise Estate",
    location: "Bora Bora, French Polynesia",
    price: "$19.8M",
    image: property6,
    beds: 5,
    baths: 6,
    sqft: "8,900",
    category: "Beachfront",
    description: "Your private island sanctuary. This overwater villa offers direct lagoon access, pristine white sand beaches, and unobstructed views of Mount Otemanu.",
    features: [
      "Private beach",
      "Overwater deck",
      "Lagoon access",
      "Boat dock",
      "Outdoor shower",
      "Thatched roof",
      "Open-air living",
      "Coral reef views"
    ]
  }
];

const Index = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProperty, setSelectedProperty] = useState<typeof properties[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProperties = properties.filter(
    (property) => activeFilter === "All" || property.category === activeFilter
  );

  const handlePropertyClick = (property: typeof properties[0]) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      
      <section id="properties" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Featured Collection
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Curated selection of the world's most prestigious properties
            </p>
          </div>

          <PropertyFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                {...property}
                onClick={() => handlePropertyClick(property)}
              />
            ))}
          </div>
        </div>
      </section>

      <ContactForm />

      <PropertyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        property={selectedProperty}
      />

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

export default Index;
