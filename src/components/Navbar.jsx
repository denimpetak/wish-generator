export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-10 h-10 rounded-full shadow-sm"
          />
          <span className="font-semibold text-gray-700 text-lg">
            ОбУ „Христо Ботев“
          </span>
        </div>

        {/* Navigation */}
        <div>
          <a
            href="https://ouddrianovo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-blue-500 
              text-white 
              px-4 py-2 
              rounded-lg 
              shadow-md 
              hover:bg-green-700 
              active:scale-95 
              transition
            "
          >
            За нас
          </a>
        </div>

      </div>
    </nav>
  );
}
