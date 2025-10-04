import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="font-playfair text-2xl md:text-3xl font-bold">
            <span className={`transition-colors ${isScrolled ? "text-gold" : "text-gold"}`}>
              Luxury
            </span>
            <span className="text-gold"> Estates</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`transition-colors hover:text-gold ${
                isScrolled ? "text-gold" : "text-gold"
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`transition-colors hover:text-gold ${
                isScrolled ? "text-gold" : "text-gold"
              }`}
            >
              About
            </Link>
            <Link
              to="/gallery"
              className={`transition-colors hover:text-gold ${
                isScrolled ? "text-gold" : "text-gold"
              }`}
            >
              Gallery
            </Link>
            <Link
              to="/feedback"
              className={`transition-colors hover:text-gold ${
                isScrolled ? "text-gold" : "text-gold"
              }`}
            >
              Feedback
            </Link>
            {location.pathname === "/" && (
              <Button
                variant="hero"
                size="sm"
                onClick={() => scrollToSection("contact")}
              >
                Get Started
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-gold" : "text-gold"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-gold" : "text-gold"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-md border-t border-border">
          <div className="px-4 py-6 space-y-4">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-gold hover:text-gold transition-colors"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-gold hover:text-gold transition-colors"
            >
              About
            </Link>
            <Link
              to="/gallery"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-gold hover:text-gold transition-colors"
            >
              Gallery
            </Link>
            <Link
              to="/feedback"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left py-2 text-gold hover:text-gold transition-colors"
            >
              Feedback
            </Link>
            {location.pathname === "/" && (
              <Button
                variant="hero"
                className="w-full"
                onClick={() => scrollToSection("contact")}
              >
                Get Started
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
