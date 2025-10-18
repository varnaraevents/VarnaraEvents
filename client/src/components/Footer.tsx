import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import elephantLogo from "@assets/generated_images/Traditional_elephant_logo_3af83fde.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/events", label: "Events" },
    { href: "/services", label: "Services" },
  ];

  const eventTypes = [
    { href: "/events/weddings", label: "Weddings" },
    { href: "/events/corporate", label: "Corporate Events" },
    { href: "/events/birthdays", label: "Birthdays" },
    { href: "/events/concerts", label: "Concerts" },
  ];

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: "#", label: "Facebook" },
    { icon: <Instagram className="h-5 w-5" />, href: "#", label: "Instagram" },
    { icon: <Twitter className="h-5 w-5" />, href: "#", label: "Twitter" },
    { icon: <Linkedin className="h-5 w-5" />, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src={elephantLogo}
                alt="Varnara Events"
                className="h-12 w-12 object-contain"
              />
              <span className="font-accent text-xl font-bold text-accent">
                Varnara Events
              </span>
            </div>
            <p className="text-sm text-sidebar-foreground/80 mb-4">
              Creating bespoke, memorable events with traditional Indian
              elegance and modern excellence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="text-accent hover:text-accent/80 transition-colors hover-elevate rounded-md p-2"
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-accent">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a
                      className="text-sm text-sidebar-foreground/80 hover:text-accent transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-accent">
              Event Services
            </h3>
            <ul className="space-y-2">
              {eventTypes.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a
                      className="text-sm text-sidebar-foreground/80 hover:text-accent transition-colors"
                      data-testid={`link-footer-event-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-accent">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-sidebar-foreground/80">
              <li>
                <span className="block font-medium text-sidebar-foreground">
                  Phone
                </span>
                +91 98765 43210
              </li>
              <li>
                <span className="block font-medium text-sidebar-foreground">
                  Email
                </span>
                info@varnaraevents.com
              </li>
              <li>
                <span className="block font-medium text-sidebar-foreground">
                  Address
                </span>
                Mumbai, Maharashtra, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-sidebar-foreground/70">
            © {currentYear} Varnara Events. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-sidebar-foreground/70">
            <span>Crafted with</span>
            <span className="text-accent">♦</span>
            <span>Traditional Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
