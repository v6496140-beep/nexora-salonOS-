import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, ArrowLeft } from "lucide-react";

interface WelcomeScreenProps {
  onLoginClick: () => void;
  onSignUpClick: () => void;
  onBackToSplash?: () => void;
}

export default function WelcomeScreen({
  onLoginClick,
  onSignUpClick,
  onBackToSplash,
}: WelcomeScreenProps) {
  // Stagger animation variants for entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <div className="relative w-full h-full max-w-[390px] max-h-[844px] bg-black sm:rounded-[40px] sm:overflow-hidden sm:shadow-2xl flex flex-col justify-between select-none">
      {/* Hero Background Image */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhA_zlkyqLIbNh9HUqBXI7HosoF4yNnH7YCTFW2pBaUmWWTGUWLZUGKSzGL9kYaJKjoYETcCYbKJAT0wM32lwF53IAaiSe0G5J8fqGnmROUGXyKfVSm_PmPp-q8MYXhbwGpSOxhvoA-Gx2axNGzzUdgSGmwnQcRl_q36MQ6IEQVQe-BLBZ_MRufHNfbbg-Aw0Spp6lziQwuiuOB1l2uhhoHDRl0aO0Q8j_jkA5DcMplVxO1ThY6t5m')`,
        }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 w-full h-full hero-gradient pointer-events-none" />

      {/* Top Header Area */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full flex justify-between items-start pt-[48px] px-margin-mobile"
      >
        {/* Logo and Brand Name */}
        <div className="flex items-center gap-2">
          {onBackToSplash && (
            <button
              onClick={onBackToSplash}
              title="Return to splash"
              className="mr-1 p-1.5 rounded-full bg-white/10 hover:bg-white/25 text-white/80 hover:text-white backdrop-blur-md transition-all active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <img
            alt="Nexora Logo"
            className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(230,0,126,0.6)]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCohtqNpWo0sT59o9q2xrswClYdeZjUgBiHSWJGKDZf3sh8wKxwMLTDq_E7Rn6n1uP8gSjUQMdSDB-i_8BpLX4gGpqxLOnIR7SJkDZEAvBT9NgSnuzCOBolWv8BGt06VRH6A3SMb5uJI4If9HrH3dAarn7xStPPmpXElg-gBXhGdpg2mztdBtJ38KQLmerF4BCxUOIKnYKkwL06oE2MBD_IifSzxG3_sRkg6MAi1g_86dZcTXP3l6klCwbVMZkj-3T3Tg"
            referrerPolicy="no-referrer"
          />
          <span className="font-headline-sm text-headline-sm text-white font-bold tracking-tight">
            Nexora
          </span>
        </div>

        {/* Glass Badge */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="glass-badge px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg shadow-black/20"
        >
          <span className="font-label-sm text-[11px] leading-[14px] text-white/90 font-medium">
            Salon &amp; Beauty
            <br />
            Marketplace
          </span>
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <img
              alt="N"
              className="w-4 h-4 object-contain opacity-90"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzgOro8khc5gYkUb7yeI8CBWcORlyaqIjkqmdiFSJf7T18cpj_DxSYH0JlTsQlZnLOytSMBHC7gjyV8JlGOxXhX-WimNEkZz5RBIAn5by3swxAcRDqMvWiC_pzWaIkcyVqXuNzKfz2xrfmx_RpS9rdJu1QCFtWE2WU8WgATV2hDrd6kiTwyONmB1ogBBzIpBVZzKxt4gNHiNL2FCiqpJKkrENu2Umtlc3_sEltDp3f4SB-3JLd6pHfmxr30_Rim7-a_w"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Content Area */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full pb-[38px] px-margin-mobile flex flex-col gap-6"
      >
        {/* Text Content */}
        <div className="flex flex-col gap-3">
          {/* Eyebrow / Tag */}
          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-primary-fixed-dim" />
            <p className="font-label-md text-label-md text-primary-fixed-dim tracking-wider uppercase font-semibold">
              Welcome to Nexora
            </p>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-headline-lg-mobile text-[30px] sm:text-headline-lg-mobile text-white leading-tight font-bold tracking-tight"
          >
            Your Beauty.
            <br />
            Your Time.
            <br />
            <span className="bg-gradient-to-r from-white via-pink-100 to-pink-300 bg-clip-text text-transparent">
              Your Salon.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="font-body-md text-[15px] sm:text-body-md text-white/80 max-w-[300px] leading-relaxed"
          >
            Discover trusted salons, explore premium services, and book your next appointment in just a few taps.
          </motion.p>
        </div>

        {/* Feature Highlights Pills */}
        <motion.div variants={itemVariants} className="flex items-center gap-2 pt-1">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-[11px] text-white/90">
            <Sparkles className="w-3 h-3 text-pink-vibrant" />
            <span>Top Rated Stylists</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-[11px] text-white/90">
            <span>Instant Booking</span>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex gap-3.5 w-full mt-1">
          <button
            onClick={onLoginClick}
            className="flex-1 bg-white/90 backdrop-blur-md text-on-surface font-title-md text-title-md py-3.5 rounded-xl transition-all duration-200 active:scale-95 hover:bg-white hover:shadow-lg flex items-center justify-center font-semibold cursor-pointer"
          >
            Login
          </button>
          <button
            onClick={onSignUpClick}
            className="flex-1 btn-gradient text-white font-title-md text-title-md py-3.5 rounded-xl transition-all duration-200 active:scale-95 shadow-[0_4px_18px_0_rgba(230,0,126,0.5)] hover:shadow-[0_6px_22px_0_rgba(230,0,126,0.7)] flex items-center justify-center font-semibold cursor-pointer"
          >
            Sign Up
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
