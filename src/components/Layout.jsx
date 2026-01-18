import Navbar from "./Navbar";
import { useState } from "react";
import ProfileModal from "./ProfileModal";

export default function Layout({ children }) {
  const [openProfile, setOpenProfile] = useState(false);

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: "url('/class.png')" }}
    >
      {/* Blur overlay */}
      <div className="absolute inset-0 backdrop-blur-sm"></div>

      <Navbar />

      <div className="flex items-center justify-center min-h-screen pt-24 pb-32 relative z-10">
        {children}
      </div>

      <footer className="absolute bottom-6 w-full text-center z-10">
        <button
          onClick={() => setOpenProfile(true)}
          className="
            bg-yellow-600
            text-white
            px-4 py-2
            rounded-lg
            shadow-md
            hover:bg-blue-700
            active:scale-90
            transition
            text-xl
            font-bold
          "
        >
        👉Made by : Denim Petak
        </button>
      </footer>

      {openProfile && (
        <ProfileModal onClose={() => setOpenProfile(false)} />
      )}
    </div>
  );
}
