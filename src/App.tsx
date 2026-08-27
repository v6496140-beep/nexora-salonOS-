import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import WelcomeScreen from "./components/WelcomeScreen";
import CreateAccountScreen from "./components/CreateAccountScreen";
import ForgotPasswordScreen from "./components/ForgotPasswordScreen";
import HomeScreen from "./components/HomeScreen";
import ExploreScreen from "./components/ExploreScreen";
import AuthModal from "./components/AuthModal";

type ScreenType =
  | "welcome"
  | "create-account"
  | "forgot-password"
  | "home"
  | "explore";

export default function App() {
  // Check for authenticated 'nexora_user' in localStorage on initial mount
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(() => {
    try {
      const savedUser = localStorage.getItem("nexora_user");
      if (savedUser) {
        return "home";
      }
      const savedScreen = localStorage.getItem("nexora_active_screen");
      if (
        savedScreen &&
        ["welcome", "create-account", "forgot-password", "home", "explore"].includes(
          savedScreen
        )
      ) {
        return savedScreen as ScreenType;
      }
    } catch {
      // ignore storage access error
    }
    return "welcome";
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [selectedRole, setSelectedRole] = useState<"customer" | "owner">("owner");

  // Keep screen state persistent across reloads/sessions
  const navigateTo = (screen: ScreenType) => {
    setCurrentScreen(screen);
    try {
      localStorage.setItem("nexora_active_screen", screen);
    } catch {
      // ignore
    }
  };

  const openAuth = (mode: "login" | "signup", role?: "customer" | "owner") => {
    if (role) setSelectedRole(role);
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("nexora_user");
    } catch {
      // ignore
    }
    navigateTo("welcome");
  };

  const handleAuthSuccess = (role: "customer" | "owner") => {
    try {
      localStorage.setItem("nexora_user", JSON.stringify({ role, loggedInAt: Date.now() }));
    } catch {
      // ignore
    }
    setAuthModalOpen(false);
    navigateTo("home");
  };

  const handleTabNavigation = (tab: "home" | "explore" | "bookings" | "saved" | "profile") => {
    if (tab === "home") {
      navigateTo("home");
    } else if (tab === "explore") {
      navigateTo("explore");
    }
  };

  return (
    <div
      className="bg-[#0e070b] text-on-surface h-screen w-full flex flex-col items-center justify-center overflow-hidden relative"
      style={{ perspective: 1200 }}
    >
      {/* Screen Frame Container */}
      <div className="w-full h-full flex items-center justify-center p-2 sm:p-6">
        <AnimatePresence mode="wait">
          {currentScreen === "welcome" && (
            <motion.div
              key="welcome-screen"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <WelcomeScreen
                onLoginClick={() => openAuth("login")}
                onSignUpClick={() => navigateTo("create-account")}
              />
            </motion.div>
          )}

          {currentScreen === "create-account" && (
            <motion.div
              key="create-account-screen"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <CreateAccountScreen
                onBack={() => navigateTo("welcome")}
                onContinue={(role) => openAuth("signup", role)}
                onLoginClick={() => openAuth("login")}
              />
            </motion.div>
          )}

          {currentScreen === "forgot-password" && (
            <motion.div
              key="forgot-password-screen"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <ForgotPasswordScreen
                onBack={() => navigateTo("welcome")}
                onLoginClick={() => {
                  navigateTo("welcome");
                  openAuth("login");
                }}
              />
            </motion.div>
          )}

          {currentScreen === "home" && (
            <motion.div
              key="home-screen"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <HomeScreen
                onNavigateTab={handleTabNavigation}
                onLogout={handleLogout}
              />
            </motion.div>
          )}

          {currentScreen === "explore" && (
            <motion.div
              key="explore-screen"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <ExploreScreen
                onNavigateTab={handleTabNavigation}
                onLogout={handleLogout}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Login & Sign Up Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        initialRole={selectedRole}
        onClose={() => setAuthModalOpen(false)}
        onForgotPasswordClick={() => {
          setAuthModalOpen(false);
          navigateTo("forgot-password");
        }}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
