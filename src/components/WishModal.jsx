import { useEffect } from "react";

export default function WishModal({ wish, onClose }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="
          bg-white 
          w-full 
          max-w-lg 
          rounded-2xl 
          p-8 
          shadow-2xl 
          animate-pop
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Logo */}
        <img
          src="/logo.png"
          alt="Logo"
          className="w-20 mx-auto mb-4 opacity-90"
        />

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-4">
          Твоето пожелание е:
        </h2>

        {/* Wish text */}
        <p className="text-xl leading-relaxed text-center mb-8 text-gray-700">
          {wish}
        </p>

        {/* Close button */}
        <button
          onClick={onClose}
          className="
            bg-red-500 
            hover:bg-red-600 
            active:scale-95 
            text-white 
            px-6 py-3 
            rounded-lg 
            w-full 
            text-lg 
            font-semibold 
            transition
          "
        >
          Затвори
        </button>
      </div>
    </div>
  );
}
