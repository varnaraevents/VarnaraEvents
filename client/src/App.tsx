import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { QuickContact } from "@/components/QuickContact";
import { DiwaliLaunchBanner } from "@/components/DiwaliLaunchBanner";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Events from "@/pages/Events";
import Services from "@/pages/Services";
import WhatWeOffer from "@/pages/WhatWeOffer";
import Weddings from "@/pages/events/Weddings";
import Corporate from "@/pages/events/Corporate";
import ProductLaunch from "@/pages/events/ProductLaunch";
import Birthdays from "@/pages/events/Birthdays";
import Anniversaries from "@/pages/events/Anniversaries";
import Concerts from "@/pages/events/Concerts";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/events" component={Events} />
      <Route path="/services" component={Services} />
      <Route path="/what-we-offer" component={WhatWeOffer} />
      <Route path="/events/weddings" component={Weddings} />
      <Route path="/events/corporate" component={Corporate} />
      <Route path="/events/product-launch" component={ProductLaunch} />
      <Route path="/events/birthdays" component={Birthdays} />
      <Route path="/events/anniversaries" component={Anniversaries} />
      <Route path="/events/concerts" component={Concerts} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
          <DiwaliLaunchBanner />
          <Navigation />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
          <ContactModal />
          <ChatbotWidget />
          <QuickContact />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
