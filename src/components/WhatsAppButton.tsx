import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "441234567890";
  const message = encodeURIComponent("Hello! I'd like to make a reservation at Aurum Hotels.");
  const url = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={28} className="text-ivory" />
    </a>
  );
};

export default WhatsAppButton;
