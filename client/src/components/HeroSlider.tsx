import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import weddingImg from "@assets/generated_images/Traditional_Indian_wedding_ceremony_ff42359d.png";
import corporateImg from "@assets/generated_images/Corporate_conference_event_9a60159f.png";
import concertImg from "@assets/generated_images/Concert_and_entertainment_show_fb301d76.png";
import birthdayImg from "@assets/generated_images/Birthday_celebration_event_aac7f260.png";
import productLaunchImg from "@assets/generated_images/Product_launch_event_cb94c666.png";
import diwaliImg from "@assets/generated_images/Diwali_celebration_decorations_cee37ed8.png";

const slides = [
  {
    image: weddingImg,
    title: "Crafting Dreams into Reality",
    subtitle: "Exquisite Wedding Celebrations with Traditional Elegance",
  },
  {
    image: corporateImg,
    title: "Professional Excellence",
    subtitle: "Corporate Events that Make a Lasting Impression",
  },
  {
    image: concertImg,
    title: "Unforgettable Entertainment",
    subtitle: "Spectacular Concerts and Shows that Captivate",
  },
  {
    image: birthdayImg,
    title: "Celebrate Life's Milestones",
    subtitle: "Birthdays and Anniversaries Filled with Joy",
  },
  {
    image: productLaunchImg,
    title: "Launch with Impact",
    subtitle: "Product Launches that Create Buzz",
  },
  {
    image: diwaliImg,
    title: "Festival of Lights",
    subtitle: "Traditional Celebrations with Modern Flair",
  },
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full h-[85vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
              <div className="max-w-2xl animate-fade-in">
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4">
                  {slide.title}
                </h1>
                <div className="w-24 h-1 bg-accent mb-6" />
                <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    variant="default"
                    className="text-lg"
                    data-testid="button-hero-explore"
                    onClick={() => {
                      window.location.href = "/events";
                    }}
                  >
                    Explore Events
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg backdrop-blur-md bg-background/10 border-accent hover:bg-background/20"
                    data-testid="button-hero-contact"
                    onClick={() => {
                      const event = new CustomEvent("openContactModal");
                      window.dispatchEvent(event);
                    }}
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 backdrop-blur-md bg-background/20 hover:bg-background/30 border border-accent/30"
        onClick={previousSlide}
        data-testid="button-slider-prev"
      >
        <ChevronLeft className="h-8 w-8 text-primary-foreground" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 backdrop-blur-md bg-background/20 hover:bg-background/30 border border-accent/30"
        onClick={nextSlide}
        data-testid="button-slider-next"
      >
        <ChevronRight className="h-8 w-8 text-primary-foreground" />
      </Button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            data-testid={`button-slide-${index}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-accent w-8"
                : "bg-primary-foreground/50 hover:bg-primary-foreground/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
