import { whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(
        "Hi Hamrex, I saw your website and I have a question about an estate.",
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Hamrex on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#128c4a] py-3 pl-3 pr-4 text-sm font-semibold text-white shadow-[0_18px_40px_-18px_rgba(8,37,26,0.8)] transition hover:bg-[#0f7a41]"
    >
      <span className="grid size-8 place-items-center rounded-full bg-white/15">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.55 3.75 1.5 5.3L2 22l4.98-1.63a9.8 9.8 0 0 0 5.06 1.4c5.44 0 9.84-4.4 9.84-9.84C21.88 6.4 17.48 2 12.04 2Zm0 17.9c-1.62 0-3.13-.48-4.4-1.3l-.31-.19-2.95.97.96-2.87-.2-.32a8.02 8.02 0 0 1-1.24-4.3c0-4.46 3.63-8.08 8.1-8.08 4.46 0 8.08 3.62 8.08 8.09 0 4.46-3.62 8.09-8.04 8.09Zm4.44-6.05c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.74-1.79-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.5.58.19 1.1.16 1.52.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
        </svg>
      </span>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
      <span className="sm:hidden">Chat</span>
    </a>
  );
}
