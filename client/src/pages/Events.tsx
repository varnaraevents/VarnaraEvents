import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import weddingImg from "@assets/generated_images/Traditional_Indian_wedding_ceremony_ff42359d.png";
import corporateImg from "@assets/generated_images/Corporate_conference_event_9a60159f.png";
import concertImg from "@assets/generated_images/Concert_and_entertainment_show_fb301d76.png";
import birthdayImg from "@assets/generated_images/Birthday_celebration_event_aac7f260.png";
import productLaunchImg from "@assets/generated_images/Product_launch_event_cb94c666.png";
import anniversaryImg from "@assets/generated_images/Anniversary_celebration_event_5eddc161.png";

export default function Events() {
  const eventTypes = [
    {
      title: "Weddings",
      description: "Traditional ceremonies with timeless elegance and cultural authenticity",
      image: weddingImg,
      link: "/events/weddings",
      highlights: ["Mandap Design", "Sangeet & Mehndi", "Reception Planning"],
    },
    {
      title: "Corporate Conferences",
      description: "Professional events that inspire and engage your audience",
      image: corporateImg,
      link: "/events/corporate",
      highlights: ["Keynote Events", "Team Building", "Awards Ceremonies"],
    },
    {
      title: "Product Launches",
      description: "Create buzz and excitement for your brand's latest offerings",
      image: productLaunchImg,
      link: "/events/product-launch",
      highlights: ["Brand Activations", "Media Events", "Launch Parties"],
    },
    {
      title: "Birthdays",
      description: "Celebrate life's milestones with joy and traditional charm",
      image: birthdayImg,
      link: "/events/birthdays",
      highlights: ["Themed Parties", "Milestone Celebrations", "Kids' Events"],
    },
    {
      title: "Anniversaries",
      description: "Honor enduring love with elegant and intimate celebrations",
      image: anniversaryImg,
      link: "/events/anniversaries",
      highlights: ["Vow Renewals", "Milestone Anniversaries", "Intimate Dinners"],
    },
    {
      title: "Concerts & Entertainment",
      description: "Spectacular shows that captivate and entertain audiences",
      image: concertImg,
      link: "/events/concerts",
      highlights: ["Live Concerts", "Cultural Programs", "Festival Events"],
    },
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">
            Our Event Expertise
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From grand weddings steeped in tradition to cutting-edge corporate conferences,
            we bring creativity, precision, and cultural authenticity to every celebration
          </p>
        </div>
      </div>

      <section className="py-20 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventTypes.map((event, index) => (
              <Link key={index} href={event.link}>
                <Card
                  className="overflow-hidden hover-elevate transition-all duration-300 cursor-pointer group h-full"
                  data-testid={`card-event-${event.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-serif text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                      {event.title}
                    </h2>
                    <p className="text-muted-foreground mb-4">{event.description}</p>
                    <ul className="space-y-2 mb-4">
                      {event.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center text-accent font-medium group-hover:gap-3 transition-all">
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
