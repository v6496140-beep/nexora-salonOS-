import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import SplashScreen from "./components/SplashScreen";
import WelcomeScreen from "./components/WelcomeScreen";
import AuthModal from "./components/AuthModal";
import { Sparkles, Layers } from "lucide-react";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<"splash" | "welcome">("welcome");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div
      className="bg-[#0e070b] text-on-surface h-screen w-full flex flex-col items-center justify-center overflow-hidden relative"
      style={{ perspective: 1200 }}
    >
      {/* Top Floating Screen Navigator */}
      <div className="absolute top-4 z-40 flex items-center gap-1.5 px-2 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-xl shadow-xl shadow-black/40">
        <button
          onClick={() => setCurrentScreen("welcome")}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
            currentScreen === "welcome"
              ? "btn-gradient text-white shadow-md shadow-pink-900/40"
              : "text-white/70 hover:text-white"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Welcome Screen</span>
        </button>
        <button
          onClick={() => setCurrentScreen("splash")}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
            currentScreen === "splash"
              ? "btn-gradient text-white shadow-md shadow-pink-900/40"
              : "text-white/70 hover:text-white"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Splash Screen</span>
        </button>
      </div>

      {/* Screen Frame Container */}
      <div className="w-full h-full flex items-center justify-center p-2 sm:p-6">
        <AnimatePresence mode="wait">
          {currentScreen === "splash" ? (
            <motion.div
              key="splash-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <SplashScreen onContinue={() => setCurrentScreen("welcome")} />
            </motion.div>
          ) : (
            <motion.div
              key="welcome-screen"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <WelcomeScreen
                onLoginClick={() => openAuth("login")}
                onSignUpClick={() => openAuth("signup")}
                onBackToSplash={() => setCurrentScreen("splash")}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Login & Sign Up Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
}
