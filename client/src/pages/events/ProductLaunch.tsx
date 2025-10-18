import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import productImg from "@assets/generated_images/Product_launch_event_cb94c666.png";

export default function ProductLaunch() {
  const services = [
    "Launch Event Conceptualization",
    "Media & PR Coordination",
    "Product Display & Showcasing",
    "Interactive Brand Experiences",
    "Influencer & VIP Management",
    "Live Demonstrations & Presentations",
    "Social Media Integration",
    "Post-Launch Analytics",
  ];

  const gallery = [productImg, productImg, productImg, productImg];

  return (
    <div className="pt-20">
      <div
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url(${productImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/80" />
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Product Launches
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-4" />
          <p className="text-xl max-w-2xl mx-auto">
            Create buzz and excitement for your brand's latest offerings
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Launch with Maximum Impact
              </h2>
              <div className="w-20 h-1 bg-accent mb-6" />
              <p className="text-lg text-foreground mb-6">
                Make your product launch unforgettable with Varnara Events. We create strategic,
                buzz-worthy events that capture attention, generate media coverage, and drive
                market excitement for your new offerings.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our product launch expertise combines creative storytelling, immersive brand
                experiences, and strategic media relations to ensure your product makes a
                memorable market entry.
              </p>
              <p className="text-lg text-muted-foreground">
                From intimate VIP previews to large-scale public launches, we craft experiences
                that showcase your product's unique value and build anticipation in your target
                audience.
              </p>
            </div>
            <div>
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                    Launch Services
                  </h3>
                  <ul className="space-y-3">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`text-launch-service-${index}`}>
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{service}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-8"
                    size="lg"
                    data-testid="button-launch-contact"
                    onClick={() => {
                      const event = new CustomEvent("openContactModal");
                      window.dispatchEvent(event);
                    }}
                  >
                    Plan Your Launch
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-3xl font-bold text-primary mb-8 text-center">
              Launch Event Gallery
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
                    alt={`Product Launch ${index + 1}`}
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
