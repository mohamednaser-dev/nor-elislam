import { Phone, Mail, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

export default function Contact() {
  return (
    <div className="bg-white p-6 md:p-10 rounded-2xl shadow-md max-w-3xl mx-auto mt-10">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        اتصل بنا
      </h2>

      <p className="text-center text-gray-600 mb-8">
        لأي استفسار أو سؤال تواصل معنا بسهولة
      </p>

      <div className="flex flex-col gap-4">
        {/*phone */}
        <div className="flex items-center gap-3">
          <a href="tel:+201126516755">
            <Phone className="text-green-500" />
          </a>
          <span className="text-gray-700"> 1126516755 20+</span>
        </div>
        {/* WhatsApp */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/201126516755"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp className="text-green-500 text-2xl" />
          </a>
          <span className="text-gray-700"> 1126516755 20+</span>
        </div>
      </div>
    </div>
  );
}
