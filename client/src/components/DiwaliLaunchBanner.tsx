import { useState } from "react";
import { X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import diwaliImg from "@assets/generated_images/Diwali_celebration_decorations_cee37ed8.png";

export function DiwaliLaunchBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-destructive via-primary to-accent/80 text-primary-foreground">
      <div className="absolute inset-0 opacity-10">
        <img
          src={diwaliImg}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Sparkles className="h-6 w-6 animate-glow flex-shrink-0" />
            <div>
              <p className="font-serif text-lg font-bold">
                Diwali Special Launch Offer!
              </p>
              <p className="text-sm opacity-90">
                Book your event this festive season and get 20% off on all services. Limited time only!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="backdrop-blur-md bg-background/10 border-primary-foreground/30 hover:bg-background/20 text-primary-foreground"
              data-testid="button-diwali-offer"
              onClick={() => {
                const event = new CustomEvent("openContactModal");
                window.dispatchEvent(event);
              }}
            >
              Claim Offer
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-primary-foreground hover:bg-background/20 flex-shrink-0"
              onClick={() => setIsVisible(false)}
              data-testid="button-close-banner"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
