import React, { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, User, Store, Check, ArrowRight, Sparkles } from "lucide-react";

interface CreateAccountScreenProps {
  onBack: () => void;
  onContinue: (role: "customer" | "owner") => void;
  onLoginClick: () => void;
}

export default function CreateAccountScreen({
  onBack,
  onContinue,
  onLoginClick,
}: CreateAccountScreenProps) {
  const [selectedRole, setSelectedRole] = useState<"customer" | "owner">("owner");

  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <div className="relative w-full h-full max-w-[390px] max-h-[844px] bg-[#12070e] text-white sm:rounded-[40px] sm:overflow-hidden sm:shadow-2xl flex flex-col justify-between p-6 sm:p-7 select-none border border-pink-900/30">
      {/* Dark Ethereal Glow & Ambient Lighting */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-pink-600/20 via-purple-900/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-primary/25 via-pink-900/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-950/20 via-[#12070e] to-[#090307] pointer-events-none" />

      {/* Main Content Area */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col flex-1"
      >
        {/* Top Header: Back Button & Nexora Logo */}
        <motion.div variants={itemVariants} className="flex items-center justify-between pt-2 mb-8">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/90 hover:text-white active:scale-95 transition-all cursor-pointer shadow-lg shadow-black/20"
            aria-label="Go back"
          >
            <ChevronLeft className="w-5 h-5 -ml-0.5" />
          </button>

          {/* Nexora Stylized Floral Logo Icon */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-vibrant to-primary flex items-center justify-center shadow-md shadow-pink-900/50">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight text-base text-white">Nexora</span>
          </div>
        </motion.div>

        {/* Title and Subtitle */}
        <motion.div variants={itemVariants} className="mb-7">
          <h1 className="text-[28px] sm:text-[32px] font-bold text-white tracking-tight leading-tight mb-2">
            Create your
            <br />
            <span className="bg-gradient-to-r from-white via-pink-100 to-pink-300 bg-clip-text text-transparent">
              account
            </span>
          </h1>
          <p className="text-[14px] text-white/70 font-normal leading-relaxed">
            Choose how you want to use Nexora.
          </p>
        </motion.div>

        {/* Section Label */}
        <motion.div variants={itemVariants} className="mb-3.5">
          <p className="text-[12px] font-semibold text-pink-200/90 uppercase tracking-widest">
            I am joining as
          </p>
        </motion.div>

        {/* Role Selection Cards */}
        <motion.div variants={itemVariants} className="flex flex-col gap-3.5 mb-6">
          {/* Customer Option */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setSelectedRole("customer")}
            className={`relative flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all duration-200 backdrop-blur-md ${
              selectedRole === "customer"
                ? "bg-white/[0.12] border-2 border-pink-vibrant shadow-[0_0_20px_rgba(230,0,126,0.25)]"
                : "bg-white/[0.05] border border-white/10 hover:border-white/20 hover:bg-white/[0.08]"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  selectedRole === "customer"
                    ? "bg-pink-vibrant/25 text-pink-300 border border-pink-500/40"
                    : "bg-white/10 text-white/70 border border-white/10"
                }`}
              >
                <User className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[15px] font-bold text-white">
                  Customer
                </span>
                <span className="text-[12px] text-white/60 leading-snug">
                  Discover salons and book services near you.
                </span>
              </div>
            </div>

            {/* Radio / Check Indicator */}
            <div className="pl-2 flex-shrink-0">
              {selectedRole === "customer" ? (
                <div className="w-6 h-6 rounded-full bg-pink-vibrant text-white flex items-center justify-center shadow-md shadow-pink-900/60">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full border-2 border-white/30 bg-transparent" />
              )}
            </div>
          </motion.div>

          {/* Salon Owner Option */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setSelectedRole("owner")}
            className={`relative flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all duration-200 backdrop-blur-md ${
              selectedRole === "owner"
                ? "bg-white/[0.12] border-2 border-pink-vibrant shadow-[0_0_20px_rgba(230,0,126,0.25)]"
                : "bg-white/[0.05] border border-white/10 hover:border-white/20 hover:bg-white/[0.08]"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  selectedRole === "owner"
                    ? "bg-pink-vibrant/25 text-pink-300 border border-pink-500/40"
                    : "bg-white/10 text-white/70 border border-white/10"
                }`}
              >
                <Store className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[15px] font-bold text-white">
                  Salon Owner
                </span>
                <span className="text-[12px] text-white/60 leading-snug">
                  List your salon and manage your bookings.
                </span>
              </div>
            </div>

            {/* Radio / Check Indicator */}
            <div className="pl-2 flex-shrink-0">
              {selectedRole === "owner" ? (
                <div className="w-6 h-6 rounded-full bg-pink-vibrant text-white flex items-center justify-center shadow-md shadow-pink-900/60">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full border-2 border-white/30 bg-transparent" />
              )}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Actions Area */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6 }}
        className="relative z-10 flex flex-col items-center gap-3.5 pb-2"
      >
        <button
          onClick={() => onContinue(selectedRole)}
          className="w-full btn-gradient py-3.5 rounded-xl text-white font-semibold text-[15px] shadow-[0_4px_18px_0_rgba(230,0,126,0.5)] hover:shadow-[0_6px_24px_0_rgba(230,0,126,0.7)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-[13px] text-white/60 font-normal text-center">
          Already have an account?{" "}
          <button
            onClick={onLoginClick}
            className="text-pink-vibrant hover:text-pink-300 font-semibold hover:underline cursor-pointer ml-0.5"
          >
            Login
          </button>
        </p>
      </motion.div>
    </div>
  );
}
