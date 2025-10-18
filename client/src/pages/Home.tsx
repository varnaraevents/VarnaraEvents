import { HeroSlider } from "@/components/HeroSlider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Sparkles, Heart, Award, Clock } from "lucide-react";
import { Link } from "wouter";
import weddingImg from "@assets/generated_images/Traditional_Indian_wedding_ceremony_ff42359d.png";
import corporateImg from "@assets/generated_images/Corporate_conference_event_9a60159f.png";
import concertImg from "@assets/generated_images/Concert_and_entertainment_show_fb301d76.png";

export default function Home() {
  const features = [
    {
      icon: <Sparkles className="h-8 w-8 text-accent" />,
      title: "Creative Excellence",
      description: "Unique event concepts tailored to your vision with traditional elegance.",
    },
    {
      icon: <Users className="h-8 w-8 text-accent" />,
      title: "Client-Focused",
      description: "Personalized planning with meticulous attention to every detail.",
    },
    {
      icon: <Award className="h-8 w-8 text-accent" />,
      title: "Proven Expertise",
      description: "Years of experience creating unforgettable celebrations.",
    },
    {
      icon: <Clock className="h-8 w-8 text-accent" />,
      title: "Seamless Execution",
      description: "From concept to completion, we handle everything flawlessly.",
    },
  ];

  const eventHighlights = [
    {
      image: weddingImg,
      title: "Weddings",
      description: "Traditional ceremonies with modern elegance",
      link: "/events/weddings",
    },
    {
      image: corporateImg,
      title: "Corporate Events",
      description: "Professional conferences and product launches",
      link: "/events/corporate",
    },
    {
      image: concertImg,
      title: "Entertainment",
      description: "Spectacular concerts and cultural shows",
      link: "/events/concerts",
    },
  ];

  return (
    <div>
      <HeroSlider />

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
              Welcome to Varnara Events
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We are a passionate, meticulous event management company specializing in creating
              bespoke, memorable events. With a perfect blend of traditional Indian aesthetics and
              modern excellence, we bring your vision to life through client collaboration,
              personalized planning, and seamless execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate transition-all duration-300" data-testid={`card-feature-${index}`}>
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle className="text-xl" data-testid={`text-feature-title-${index}`}>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground" data-testid={`text-feature-description-${index}`}>{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/about">
              <Button size="lg" data-testid="button-learn-more">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Event Expertise
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From grand weddings to corporate excellence, we create unforgettable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {eventHighlights.map((event, index) => (
              <Link key={index} href={event.link}>
                <Card className="overflow-hidden hover-elevate transition-all duration-300 cursor-pointer group" data-testid={`card-event-highlight-${index}`}>
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      data-testid={`img-event-${index}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                      <h3 className="font-serif text-2xl font-bold mb-2" data-testid={`text-event-title-${index}`}>{event.title}</h3>
                      <p className="text-sm opacity-90" data-testid={`text-event-description-${index}`}>{event.description}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/events">
              <Button size="lg" variant="outline" data-testid="button-view-all-events">
                View All Events
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="h-16 w-16 text-accent mx-auto mb-6 animate-glow" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
            Ready to Create Something Extraordinary?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's bring your dream event to life with our expertise and your vision
          </p>
          <Button
            size="lg"
            className="text-lg px-8"
            data-testid="button-cta-contact"
            onClick={() => {
              const event = new CustomEvent("openContactModal");
              window.dispatchEvent(event);
            }}
          >
            Start Planning Today
          </Button>
        </div>
      </section>
    </div>
  );
}
