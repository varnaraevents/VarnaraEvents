import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import elephantLogo from "@assets/generated_images/Traditional_elephant_logo_3af83fde.png";

export function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/events", label: "Events" },
    { href: "/services", label: "Services" },
    { href: "/what-we-offer", label: "What We Offer" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || location !== "/"
          ? "bg-card/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link href="/" data-testid="link-home">
            <a className="flex items-center gap-3 hover-elevate rounded-md px-2 py-1">
              <img
                src={elephantLogo}
                alt="Varnara Events Logo"
                className="h-14 w-14 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-accent text-2xl font-bold text-primary">
                  Varnara Events
                </span>
                <span className="text-xs text-muted-foreground">
                  Traditional Excellence
                </span>
              </div>
            </a>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`px-4 py-2 rounded-md font-medium transition-colors hover-elevate ${
                    isActive(link.href)
                      ? "text-primary font-semibold"
                      : "text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </Link>
            ))}
            <Button
              variant="default"
              className="ml-4"
              data-testid="button-contact"
              onClick={() => {
                const event = new CustomEvent("openContactModal");
                window.dispatchEvent(event);
              }}
            >
              Contact Us
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`block px-4 py-3 rounded-md font-medium transition-colors hover-elevate ${
                    isActive(link.href)
                      ? "text-primary font-semibold bg-accent/10"
                      : "text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </Link>
            ))}
            <Button
              variant="default"
              className="w-full"
              data-testid="button-mobile-contact"
              onClick={() => {
                setIsMobileMenuOpen(false);
                const event = new CustomEvent("openContactModal");
                window.dispatchEvent(event);
              }}
            >
              Contact Us
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
