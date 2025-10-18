import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Eye, Users, Award } from "lucide-react";
import weddingImg from "@assets/generated_images/Traditional_Indian_wedding_ceremony_ff42359d.png";

export default function About() {
  const values = [
    {
      icon: <Target className="h-10 w-10 text-accent" />,
      title: "Our Mission",
      description: "To create bespoke, unforgettable events that blend traditional Indian elegance with modern sophistication, exceeding client expectations every time.",
    },
    {
      icon: <Eye className="h-10 w-10 text-accent" />,
      title: "Our Vision",
      description: "To be recognized as India's premier event management company, setting the standard for cultural authenticity and professional excellence.",
    },
    {
      icon: <Users className="h-10 w-10 text-accent" />,
      title: "Client-Centric",
      description: "We believe in close collaboration with our clients, ensuring every detail reflects their unique vision and personality.",
    },
    {
      icon: <Award className="h-10 w-10 text-accent" />,
      title: "Excellence",
      description: "Meticulous planning, flawless execution, and unwavering commitment to quality define everything we do.",
    },
  ];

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
            About Varnara Events
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-4" />
          <p className="text-xl max-w-2xl mx-auto">
            Crafting memories with passion, precision, and traditional excellence
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                Who We Are
              </h2>
              <div className="w-20 h-1 bg-accent mb-6" />
              <p className="text-lg text-foreground mb-4">
                Varnara Events is a passionate, meticulous event management company specializing in
                creating bespoke, memorable events. We believe that every celebration is unique and
                deserves to be treated with the utmost care and attention to detail.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Our team brings together years of expertise in traditional Indian celebrations and
                modern event planning, ensuring that every aspect of your event reflects both
                cultural authenticity and contemporary sophistication.
              </p>
              <p className="text-lg text-muted-foreground">
                From intimate gatherings to grand celebrations, we work closely with our clients to
                understand their vision and bring it to life with seamless execution and creative
                excellence.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden shadow-xl">
                <img
                  src={weddingImg}
                  alt="Varnara Events Team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-lg -z-10" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="hover-elevate transition-all" data-testid={`card-value-${index}`}>
                <CardContent className="p-6">
                  <div className="mb-4" data-testid={`icon-value-${index}`}>{value.icon}</div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-3" data-testid={`text-value-title-${index}`}>
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-value-description-${index}`}>{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-primary mb-6 text-center">
            Our Approach
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-12" />
          
          <div className="space-y-8">
            <div className="border-l-4 border-accent pl-6" data-testid="section-approach-1">
              <h3 className="font-serif text-2xl font-semibold text-primary mb-3" data-testid="text-approach-title-1">
                1. Client Collaboration
              </h3>
              <p className="text-lg text-muted-foreground" data-testid="text-approach-description-1">
                We begin every project with deep listening. Your vision, preferences, and goals
                guide every decision we make. We believe the best events come from true partnership.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-6" data-testid="section-approach-2">
              <h3 className="font-serif text-2xl font-semibold text-primary mb-3" data-testid="text-approach-title-2">
                2. Personalized Planning
              </h3>
              <p className="text-lg text-muted-foreground" data-testid="text-approach-description-2">
                No two events are alike. We craft custom solutions that reflect your unique style,
                incorporating traditional elements with innovative ideas to create something truly special.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-6" data-testid="section-approach-3">
              <h3 className="font-serif text-2xl font-semibold text-primary mb-3" data-testid="text-approach-title-3">
                3. Seamless Execution
              </h3>
              <p className="text-lg text-muted-foreground" data-testid="text-approach-description-3">
                Our experienced team handles every detail with precision, from initial concept to
                final execution. We anticipate challenges, manage risks, and ensure everything runs
                smoothly so you can enjoy your celebration.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-6" data-testid="section-approach-4">
              <h3 className="font-serif text-2xl font-semibold text-primary mb-3" data-testid="text-approach-title-4">
                4. Post-Event Excellence
              </h3>
              <p className="text-lg text-muted-foreground" data-testid="text-approach-description-4">
                Our commitment doesn't end when your event does. We provide comprehensive post-event
                analysis and follow-up to ensure complete satisfaction and continuous improvement.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              data-testid="button-about-contact"
              onClick={() => {
                const event = new CustomEvent("openContactModal");
                window.dispatchEvent(event);
              }}
            >
              Work With Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
