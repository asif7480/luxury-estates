import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";
import heroEstate from "@/assets/hero-estate.jpg";

const galleryImages = [
  { id: 1, src: heroEstate, title: "Oceanfront Estate", category: "Estates" },
  { id: 2, src: property1, title: "Modern Villa", category: "Villas" },
  { id: 3, src: property2, title: "Penthouse Suite", category: "Penthouses" },
  { id: 4, src: property3, title: "Luxury Mansion", category: "Mansions" },
  {
    id: 5,
    src: property4,
    title: "Contemporary Residence",
    category: "Estates",
  },
  { id: 6, src: property5, title: "Hillside Villa", category: "Villas" },
  { id: 7, src: property6, title: "Waterfront Property", category: "Estates" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[0] | null
  >(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Estates", "Villas", "Penthouses", "Mansions"];

  const filteredImages =
    activeFilter === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream/20 to-transparent">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-charcoal mb-6">
            Property <span className="text-gold">Gallery</span>
          </h1>
          <p className="text-lg md:text-xl text-charcoal/70 max-w-3xl mx-auto">
            Explore our curated collection of the world's most stunning luxury
            properties
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full transition-all ${
                  activeFilter === category
                    ? "bg-gold text-white"
                    : "bg-cream/30 text-charcoal hover:bg-cream/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="group relative overflow-hidden rounded-lg cursor-pointer aspect-[4/3]"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-playfair text-xl font-bold text-white mb-2">
                      {image.title}
                    </h3>
                    <p className="text-gold text-sm">{image.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <Dialog
        open={!!selectedImage}
        onOpenChange={() => setSelectedImage(null)}
      >
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <div>
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full rounded-lg"
              />
              <div className="mt-4">
                <h3 className="font-playfair text-2xl font-bold text-charcoal mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-gold">{selectedImage.category}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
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

export default Gallery;
