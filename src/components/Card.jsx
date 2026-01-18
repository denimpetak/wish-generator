export default function Card({ onGenerate, loading }) {
  return (
    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 sm:p-10 text-center border border-gray-100">
      <img
        src="/logo.png"
        alt="School Logo"
        className="w-24 mx-auto mb-4 opacity-90 transition-transform hover:scale-105"
      />

      <h1 className="text-2xl sm:text-3xl font-semibold mb-1">
        ОбУ „Христо Ботев“
      </h1>

      <p className="text-gray-500 mb-6">с. Долно Дряново</p>

      <button
        onClick={onGenerate}
        disabled={loading}
        className="
          bg-green-600 
          hover:bg-green-700 
          active:scale-95 
          disabled:opacity-50 
          disabled:cursor-not-allowed
          text-white 
          px-6 py-3 
          rounded-xl 
          w-full 
          font-medium 
          shadow-md 
          transition-all
        "
      >
        {loading ? "Генерирам..." : "🎉Генерирай пожелание"}
      </button>
    </div>
  );
}
