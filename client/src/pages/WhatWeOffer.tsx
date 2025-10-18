import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Shield, MessageSquare, Star } from "lucide-react";

export default function WhatWeOffer() {
  const offerings = [
    {
      icon: <Lightbulb className="h-16 w-16 text-accent" />,
      title: "Creative Event Concepts",
      description: "Innovative ideas that transform ordinary events into extraordinary experiences",
      details: [
        "Unique themes tailored to your vision and brand",
        "Cultural authenticity meets contemporary design",
        "Interactive elements that engage and delight guests",
        "Memorable moments that create lasting impressions",
      ],
    },
    {
      icon: <Shield className="h-16 w-16 text-accent" />,
      title: "Risk Assessment & Contingency Planning",
      description: "Comprehensive preparation ensuring smooth execution regardless of circumstances",
      details: [
        "Detailed risk identification and mitigation strategies",
        "Weather contingency plans for outdoor events",
        "Backup vendors and equipment arrangements",
        "Emergency response protocols and teams",
      ],
    },
    {
      icon: <MessageSquare className="h-16 w-16 text-accent" />,
      title: "Client-Focused Communication",
      description: "Transparent, responsive dialogue throughout your event planning journey",
      details: [
        "Dedicated event coordinator for personalized service",
        "Regular progress updates and milestone reviews",
        "24/7 availability during event planning and execution",
        "Clear documentation and decision-making processes",
      ],
    },
    {
      icon: <Star className="h-16 w-16 text-accent" />,
      title: "Exceptional Attention to Detail",
      description: "Meticulous care in every aspect, from grand vision to smallest touches",
      details: [
        "Comprehensive checklists and quality control",
        "Vendor performance monitoring and coordination",
        "Real-time problem-solving during events",
        "Post-event follow-up and continuous improvement",
      ],
    },
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">
            What We Offer
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our unique selling points that set us apart in the event management industry
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto space-y-20">
          {offerings.map((offering, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-12 items-center`}
              data-testid={`section-offering-${index}`}
            >
              <div className="flex-1">
                <Card className="hover-elevate transition-all p-8" data-testid={`card-offering-${index}`}>
                  <CardContent className="p-0">
                    <div className="mb-6" data-testid={`icon-offering-${index}`}>{offering.icon}</div>
                    <h2 className="font-serif text-3xl font-bold text-primary mb-4" data-testid={`text-offering-title-${index}`}>
                      {offering.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6" data-testid={`text-offering-description-${index}`}>
                      {offering.description}
                    </p>
                    <ul className="space-y-3">
                      {offering.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3" data-testid={`text-offering-${index}-detail-${idx}`}>
                          <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                          <span className="text-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="text-center p-8">
                      {offering.icon}
                      <p className="font-accent text-4xl font-bold text-primary mt-4">
                        {offering.title.split(" ")[0]}
                      </p>
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-lg -z-10" />
                  <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/10 rounded-lg -z-10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-primary mb-6">
            Experience the Varnara Difference
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let us show you how our unique approach and commitment to excellence can make
            your event truly unforgettable
          </p>
          <Button
            size="lg"
            className="text-lg px-8"
            data-testid="button-offer-contact"
            onClick={() => {
              const event = new CustomEvent("openContactModal");
              window.dispatchEvent(event);
            }}
          >
            Discover More
          </Button>
        </div>
      </section>
    </div>
  );
}
