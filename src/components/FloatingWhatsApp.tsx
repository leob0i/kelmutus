import {WhatsAppIcon} from "@/components/WhatsAppIcon";

// Leijuva WhatsApp-nappi mobiilissa oikeassa alakulmassa (työpöydällä piilossa)
export function FloatingWhatsApp({label}: {label: string}) {
  return (
    <a
      href="https://wa.me/358400283123"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 ring-4 ring-white/70 transition hover:scale-105 hover:bg-[#1EBE5D] active:scale-95 focus-visible:outline-none focus-visible:ring-white lg:hidden"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}
