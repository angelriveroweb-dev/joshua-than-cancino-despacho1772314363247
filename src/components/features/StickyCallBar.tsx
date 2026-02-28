import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

// --- CONFIGURATION ---
const PHONE_NUMBER = "+529613320359";
const WHATSAPP_URL = "https://wa.me/529613320359";

export function StickyCallBar() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F1216]/95 backdrop-blur-xl border-t border-white/10 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
            <Button
                className="flex-1 bg-[#25D366] hover:bg-[#1da851] text-white border-none shadow-lg shadow-green-500/20 font-bold tracking-wide"
                onClick={() => window.open(WHATSAPP_URL, '_blank')}
            >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-[#D4AF37] hover:bg-[#b5952f] text-black border-none shadow-lg shadow-[#D4AF37]/20 font-bold tracking-wide"
                onClick={() => window.location.href = `tel:${PHONE_NUMBER}`}
            >
                <Phone className="w-4 h-4 mr-2" />
                Llamar
            </Button>
        </div>
    );
}