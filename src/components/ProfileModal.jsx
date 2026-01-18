export default function ProfileModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-xl overflow-hidden shadow-2xl animate-profile"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Full-size image with head visible */}
        <img
          src="/denim.jpg"
          alt="Denim Petak"
          className="w-full h-[420px] object-cover object-top"
        />

        {/* Info bubble */}
        <div className="p-5 bg-white rounded-t-2xl shadow-xl -mt-6 relative z-10">
          <h2 className="text-2xl font-bold mb-2 text-center">За мен</h2>

          <p className="text-gray-700 text-center">
            Ученик в X клас в ОбУ „Христо Ботев“, с. Долно Дряново.
             Обичам да създавам позитивни преживявания и да правя хората щастливи.     
              
          </p>

          <button
            onClick={onClose}
            className="mt-5 bg-red-500 hover:bg-red-600 text-white w-full py-2 rounded-lg transition active:scale-95"
          >
            Затвори
          </button>
        </div>
      </div>
    </div>
  );
}
