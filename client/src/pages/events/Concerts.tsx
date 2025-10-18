import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import concertImg from "@assets/generated_images/Concert_and_entertainment_show_fb301d76.png";

export default function Concerts() {
  const services = [
    "Live Concert Production",
    "Cultural & Traditional Performances",
    "Music Festival Organization",
    "Artist Management & Coordination",
    "Stage Design & Construction",
    "Professional Sound & Lighting",
    "Ticketing & Crowd Management",
    "Security & Safety Protocols",
  ];

  const gallery = [concertImg, concertImg, concertImg, concertImg];

  return (
    <div className="pt-20">
      <div
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url(${concertImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/80" />
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Concerts & Entertainment
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-4" />
          <p className="text-xl max-w-2xl mx-auto">
            Spectacular shows that captivate and entertain audiences
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Unforgettable Entertainment Experiences
              </h2>
              <div className="w-20 h-1 bg-accent mb-6" />
              <p className="text-lg text-foreground mb-6">
                Varnara Events brings the magic of live entertainment to life with spectacular
                concerts, cultural shows, and entertainment events. We specialize in creating
                immersive experiences that captivate audiences and leave lasting memories.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                From traditional Indian classical performances to contemporary concerts, from
                festival celebrations to grand entertainment shows, we handle every aspect of
                production with professional expertise and creative vision.
              </p>
              <p className="text-lg text-muted-foreground">
                Our team manages artist coordination, technical production, venue logistics, and
                audience engagement to ensure every performance is executed flawlessly and every
                attendee has an exceptional experience.
              </p>
            </div>
            <div>
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                    Entertainment Services
                  </h3>
                  <ul className="space-y-3">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`text-concert-service-${index}`}>
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{service}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-8"
                    size="lg"
                    data-testid="button-concert-contact"
                    onClick={() => {
                      const event = new CustomEvent("openContactModal");
                      window.dispatchEvent(event);
                    }}
                  >
                    Plan Your Entertainment Event
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-3xl font-bold text-primary mb-8 text-center">
              Entertainment Event Gallery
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
                    alt={`Concert ${index + 1}`}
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
