import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import weddingImg from "@assets/generated_images/Traditional_Indian_wedding_ceremony_ff42359d.png";

export default function Weddings() {
  const services = [
    "Traditional Mandap Design & Installation",
    "Sangeet & Mehndi Ceremony Planning",
    "Baraat Procession Coordination",
    "Bridal Entry & Photography Moments",
    "Complete Wedding Venue Décor",
    "Floral Arrangements & Garlands",
    "Traditional Music & Entertainment",
    "Catering with Authentic Cuisine",
  ];

  const gallery = [weddingImg, weddingImg, weddingImg, weddingImg];

  return (
    <div className="pt-20">
      <div
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url(${weddingImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/80" />
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Wedding Celebrations
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-4" />
          <p className="text-xl max-w-2xl mx-auto">
            Traditional ceremonies with timeless elegance and cultural authenticity
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Your Dream Wedding, Perfectly Crafted
              </h2>
              <div className="w-20 h-1 bg-accent mb-6" />
              <p className="text-lg text-foreground mb-6">
                At Varnara Events, we understand that your wedding is one of the most important
                celebrations of your life. We specialize in creating authentic Indian wedding
                experiences that honor tradition while incorporating modern elegance.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                From the vibrant Mehndi ceremony to the sacred wedding rituals, from the joyous
                Sangeet to the grand reception, we handle every aspect with meticulous care and
                cultural sensitivity.
              </p>
              <p className="text-lg text-muted-foreground">
                Our team works closely with you to understand your family traditions, preferences,
                and vision, ensuring that your wedding reflects your unique love story while
                honoring cultural heritage.
              </p>
            </div>
            <div>
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                    Wedding Services
                  </h3>
                  <ul className="space-y-3">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`text-wedding-service-${index}`}>
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{service}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-8"
                    size="lg"
                    data-testid="button-wedding-contact"
                    onClick={() => {
                      const event = new CustomEvent("openContactModal");
                      window.dispatchEvent(event);
                    }}
                  >
                    Plan Your Wedding
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-3xl font-bold text-primary mb-8 text-center">
              Our Wedding Portfolio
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
                    alt={`Wedding ${index + 1}`}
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
