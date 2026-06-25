import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export default function WhatsAppFab() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-mgi-yellow text-primary border-2 border-primary px-4 py-3 font-bold uppercase tracking-wider text-xs shadow-[6px_6px_0_0_hsl(var(--primary))] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform"
      aria-label="Chat WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Chat WA</span>
    </a>
  );
}
