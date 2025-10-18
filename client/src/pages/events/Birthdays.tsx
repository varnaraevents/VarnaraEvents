import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import birthdayImg from "@assets/generated_images/Birthday_celebration_event_aac7f260.png";

export default function Birthdays() {
  const services = [
    "Themed Birthday Parties",
    "Milestone Celebrations (Sweet 16, 21st, 50th, etc.)",
    "Kids' Birthday Events",
    "Surprise Party Planning",
    "Custom Décor & Styling",
    "Entertainment & Activities",
    "Birthday Cakes & Catering",
    "Photography & Videography Coordination",
  ];

  const gallery = [birthdayImg, birthdayImg, birthdayImg, birthdayImg];

  return (
    <div className="pt-20">
      <div
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: `url(${birthdayImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/80" />
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">
            Birthday Celebrations
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-4" />
          <p className="text-xl max-w-2xl mx-auto">
            Celebrate life's milestones with joy and traditional charm
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Make Every Birthday Special
              </h2>
              <div className="w-20 h-1 bg-accent mb-6" />
              <p className="text-lg text-foreground mb-6">
                Birthdays are precious moments worth celebrating in style. Varnara Events creates
                magical birthday experiences that bring joy to the celebrant and delight to all guests,
                whether it's a child's first birthday or a golden jubilee celebration.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                We specialize in themed parties, surprise celebrations, and milestone events that
                reflect the personality and preferences of the birthday person while incorporating
                traditional Indian elements and modern entertainment.
              </p>
              <p className="text-lg text-muted-foreground">
                From intimate family gatherings to grand celebrations, we handle all the details
                so you can focus on creating beautiful memories with your loved ones.
              </p>
            </div>
            <div>
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                    Birthday Services
                  </h3>
                  <ul className="space-y-3">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-start gap-3" data-testid={`text-birthday-service-${index}`}>
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{service}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-8"
                    size="lg"
                    data-testid="button-birthday-contact"
                    onClick={() => {
                      const event = new CustomEvent("openContactModal");
                      window.dispatchEvent(event);
                    }}
                  >
                    Plan Your Birthday
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-3xl font-bold text-primary mb-8 text-center">
              Birthday Event Gallery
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
                    alt={`Birthday ${index + 1}`}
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
