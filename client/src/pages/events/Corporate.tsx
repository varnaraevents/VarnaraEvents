import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import corporateImg from "@assets/generated_images/Corporate_conference_event_9a60159f.png";

export default function Corporate() {
  const services = [
    "Conference & Seminar Planning",
    "Team Building Activities",
    "Award Ceremonies & Galas",
    "Brand Launch Events",
    "Professional Stage Setup",
    "Audio-Visual Technology Integration",
    "Corporate Branding & Signage",
    "Executive Catering Services",
  ];

  const gallery = [corporateImg, corporateImg, corporateImg, corporateImg];

  return (
    <div className="pt-20">
      <div
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url(${corporateImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/80" />
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Corporate Events
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-4" />
          <p className="text-xl max-w-2xl mx-auto">
            Professional events that inspire and engage your audience
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Elevate Your Corporate Events
              </h2>
              <div className="w-20 h-1 bg-accent mb-6" />
              <p className="text-lg text-foreground mb-6">
                Varnara Events brings professionalism and creativity to corporate gatherings,
                ensuring your business events leave a lasting impression on attendees, clients,
                and stakeholders.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Whether you're hosting a major conference, launching a new product, or celebrating
                company milestones, we provide end-to-end event management that reflects your
                brand's values and objectives.
              </p>
              <p className="text-lg text-muted-foreground">
                Our corporate event expertise includes seamless logistics, cutting-edge technology,
                and strategic planning that ensures every detail contributes to your business goals.
              </p>
            </div>
            <div>
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                    Corporate Services
                  </h3>
                  <ul className="space-y-3">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`text-corporate-service-${index}`}>
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{service}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-8"
                    size="lg"
                    data-testid="button-corporate-contact"
                    onClick={() => {
                      const event = new CustomEvent("openContactModal");
                      window.dispatchEvent(event);
                    }}
                  >
                    Plan Your Corporate Event
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-3xl font-bold text-primary mb-8 text-center">
              Corporate Event Gallery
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
                    alt={`Corporate Event ${index + 1}`}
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
