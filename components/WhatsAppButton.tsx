
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phone = "917599982088";
  const message =
    "Hi PRINTEDA, I have a query regarding your printing and digital services.";

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PRINTEDA on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition duration-300 hover:scale-110 hover:shadow-xl"
    >
      <MessageCircle size={27} />
    </a>
  );
}
