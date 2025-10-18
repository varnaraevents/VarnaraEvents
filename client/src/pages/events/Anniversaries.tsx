import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import anniversaryImg from "@assets/generated_images/Anniversary_celebration_event_5eddc161.png";

export default function Anniversaries() {
  const services = [
    "Vow Renewal Ceremonies",
    "Milestone Anniversary Celebrations",
    "Intimate Dinner Parties",
    "Family Reunion Events",
    "Romantic Venue Selection",
    "Personalized Décor & Themes",
    "Memory Lane Photo Displays",
    "Catering with Special Menus",
  ];

  const gallery = [anniversaryImg, anniversaryImg, anniversaryImg, anniversaryImg];

  return (
    <div className="pt-20">
      <div
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url(${anniversaryImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/80" />
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Anniversary Celebrations
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-4" />
          <p className="text-xl max-w-2xl mx-auto">
            Honor enduring love with elegant and intimate celebrations
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Celebrate Years of Togetherness
              </h2>
              <div className="w-20 h-1 bg-accent mb-6" />
              <p className="text-lg text-foreground mb-6">
                Anniversaries mark the beautiful journey of love, commitment, and shared memories.
                Varnara Events helps you celebrate these special milestones with events that honor
                your unique love story and the years you've spent together.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Whether it's a silver, golden, or diamond anniversary, or simply a yearly celebration
                of your union, we create intimate and meaningful experiences that bring families
                together and renew the bonds of love.
              </p>
              <p className="text-lg text-muted-foreground">
                From romantic vow renewals to grand family gatherings, we ensure every detail
                reflects the depth of your relationship and the joy of celebrating together.
              </p>
            </div>
            <div>
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                    Anniversary Services
                  </h3>
                  <ul className="space-y-3">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`text-anniversary-service-${index}`}>
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{service}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-8"
                    size="lg"
                    data-testid="button-anniversary-contact"
                    onClick={() => {
                      const event = new CustomEvent("openContactModal");
                      window.dispatchEvent(event);
                    }}
                  >
                    Plan Your Anniversary
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-3xl font-bold text-primary mb-8 text-center">
              Anniversary Event Gallery
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {gallery.map((img, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden hover-elevate transition-all cursor-pointer"
                  data-testid={`image-gallery-${index}`}
                >
                  <img
                    src={img}
                    alt={`Anniversary ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
