import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  MapPin,
  Palette,
  UtensilsCrossed,
  Mic2,
  Megaphone,
  CheckCircle,
  BarChart3,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Calendar className="h-12 w-12 text-accent" />,
      title: "Event Planning",
      description: "Comprehensive planning from concept to execution, ensuring every detail aligns with your vision and budget.",
      features: [
        "Initial consultation and vision mapping",
        "Budget planning and management",
        "Timeline creation and milestone tracking",
        "Vendor coordination and management",
      ],
    },
    {
      icon: <MapPin className="h-12 w-12 text-accent" />,
      title: "Venue Management",
      description: "Perfect location scouting and complete venue coordination for seamless event experiences.",
      features: [
        "Venue research and recommendations",
        "Site visits and evaluation",
        "Contract negotiation",
        "On-site logistics coordination",
      ],
    },
    {
      icon: <Palette className="h-12 w-12 text-accent" />,
      title: "Design & Décor",
      description: "Stunning visual concepts that blend traditional Indian aesthetics with modern elegance.",
      features: [
        "Custom theme development",
        "Floral arrangements and installations",
        "Lighting design and execution",
        "Stage and backdrop creation",
      ],
    },
    {
      icon: <UtensilsCrossed className="h-12 w-12 text-accent" />,
      title: "Catering Coordination",
      description: "Curated culinary experiences featuring authentic Indian cuisine and international favorites.",
      features: [
        "Menu design and customization",
        "Catering vendor selection",
        "Food tasting sessions",
        "Service style coordination",
      ],
    },
    {
      icon: <Mic2 className="h-12 w-12 text-accent" />,
      title: "Audio-Visual Setup",
      description: "State-of-the-art technical production for crystal-clear presentations and entertainment.",
      features: [
        "Sound system design",
        "Visual projection and screens",
        "Lighting and special effects",
        "Technical crew management",
      ],
    },
    {
      icon: <Megaphone className="h-12 w-12 text-accent" />,
      title: "Marketing & Promotion",
      description: "Strategic promotion to ensure maximum attendance and engagement for your event.",
      features: [
        "Event branding and identity",
        "Digital marketing campaigns",
        "Invitation design and distribution",
        "Social media management",
      ],
    },
    {
      icon: <CheckCircle className="h-12 w-12 text-accent" />,
      title: "On-Site Execution",
      description: "Professional event management ensuring flawless execution and memorable experiences.",
      features: [
        "Event day coordination",
        "Vendor supervision",
        "Timeline management",
        "Guest services and hospitality",
      ],
    },
    {
      icon: <BarChart3 className="h-12 w-12 text-accent" />,
      title: "Post-Event Analysis",
      description: "Comprehensive evaluation and insights to measure success and gather valuable feedback.",
      features: [
        "Performance metrics analysis",
        "Guest feedback collection",
        "Budget reconciliation",
        "Success report preparation",
      ],
    },
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">
            Our Services
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            End-to-end event solutions designed to bring your vision to life with
            meticulous attention to detail and cultural authenticity
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="hover-elevate transition-all duration-300"
                data-testid={`card-service-${index}`}
              >
                <CardHeader>
                  <div className="mb-4" data-testid={`icon-service-${index}`}>{service.icon}</div>
                  <CardTitle className="text-2xl font-serif" data-testid={`text-service-title-${index}`}>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4" data-testid={`text-service-description-${index}`}>{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm" data-testid={`text-service-${index}-feature-${idx}`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-card rounded-lg p-12 max-w-4xl mx-auto">
              <h2 className="font-serif text-3xl font-bold text-primary mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let's discuss how our comprehensive services can make your event truly exceptional
              </p>
              <Button
                size="lg"
                data-testid="button-services-contact"
                onClick={() => {
                  const event = new CustomEvent("openContactModal");
                  window.dispatchEvent(event);
                }}
              >
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
