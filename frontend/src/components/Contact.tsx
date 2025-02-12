import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="px-4">
      <h3 className="font-bold text-center mb-2">
        ليس لديك كود؟ تواصل معانا للحصول علي كودك
      </h3>
      <a
        href="/"
        className="font-bold flex gap-x-2 items-center justify-center py-2 rounded-lg bg-black text-white
            max-w-md mx-auto hover:bg-gray-800"
      >
        <FaWhatsapp className="text-xl" />
        <span className="">احصل عليه الآن</span>
      </a>
    </div>
  );
};

export default Contact;
