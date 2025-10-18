import { Phone, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function QuickContact() {
  const contacts = [
    {
      icon: <SiWhatsapp className="h-5 w-5" />,
      label: "WhatsApp",
      action: () => window.open("https://wa.me/919876543210", "_blank"),
      testId: "button-whatsapp",
    },
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Call Us",
      action: () => (window.location.href = "tel:+919876543210"),
      testId: "button-phone",
    },
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      action: () => (window.location.href = "mailto:info@varnaraevents.com"),
      testId: "button-email",
    },
  ];

  return (
    <div className="fixed right-6 bottom-24 z-40 flex flex-col gap-3">
      {contacts.map((contact, index) => (
        <Tooltip key={index}>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              className="h-12 w-12 rounded-full shadow-lg hover:scale-110 transition-transform"
              onClick={contact.action}
              data-testid={contact.testId}
            >
              {contact.icon}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{contact.label}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
