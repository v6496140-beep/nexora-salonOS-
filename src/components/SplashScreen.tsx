import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import WebGLBackground from "./WebGLBackground";
import { useRipples, RippleOverlay } from "./Ripple";
import { Sparkles, ArrowRight } from "lucide-react";

interface SplashScreenProps {
  onContinue?: () => void;
  autoTransition?: boolean;
}

export default function SplashScreen({
  onContinue,
  autoTransition = true,
}: SplashScreenProps) {
  const { ripples, addRipple, removeRipple } = useRipples();
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Parallax Cursor Tracking
  const mouseX = useMotionValue(390 / 2);
  const mouseY = useMotionValue(844 / 2);

  // Smooth out the movement
  const springConfig = { stiffness: 150, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Map mouse position to subtle parallax movement (range: -15px to 15px)
  const parallaxX = useTransform(smoothX, [0, 390], [-15, 15]);
  const parallaxY = useTransform(smoothY, [0, 844], [-15, 15]);

  // Perspective Tilt: Map mouse position to rotation (range: -5 to 5 degrees)
  const rotateX = useTransform(smoothY, [0, 844], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 390], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Progress Bar Filling Logic
  useEffect(() => {
    const duration = 2400; // 2.4 seconds for smooth loading experience
    const interval = 20; // 20ms step
    const step = (100 / (duration / interval));

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step + (Math.random() * 0.4);
        if (next >= 100) {
          clearInterval(timer);
          setIsComplete(true);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Auto transition when progress reaches 100%
  useEffect(() => {
    if (isComplete && autoTransition && onContinue) {
      const timeout = setTimeout(() => {
        onContinue();
      }, 450); // slight breathing room to see 100% before transition
      return () => clearTimeout(timeout);
    }
  }, [isComplete, autoTransition, onContinue]);

  // Stagger Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div
      whileTap={{ scale: 1.015 }}
      style={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={(e) => {
        addRipple(e);
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(390 / 2);
        mouseY.set(844 / 2);
      }}
      className="relative w-full h-full max-w-[390px] max-h-[844px] overflow-hidden bg-[#1A0B12] shadow-2xl sm:rounded-[40px] border-[8px] border-surface-container-highest cursor-pointer select-none"
    >
      <WebGLBackground />

      {/* Subtle Ripple Overlay */}
      <RippleOverlay ripples={ripples} onAnimationComplete={removeRipple} />

      {/* Main Content Overlay */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-margin-mobile pointer-events-none">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Logo Area with Parallax */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, filter: "blur(10px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            style={{ x: parallaxX, y: parallaxY }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[180px] h-[180px] flex items-center justify-center mb-stack-md overflow-hidden rounded-full"
          >
            {/* Tech Ring Accents */}
            <div className="absolute inset-0 rounded-full border border-primary-fixed-dim opacity-20 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border border-pink-vibrant opacity-30 border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>

            <img
              alt="Nexora Logo"
              className="w-[120px] h-[120px] object-contain drop-shadow-[0_0_15px_rgba(230,0,126,0.5)] z-20"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVbbsMgxCeURtMjcYMdtwMWjwGkV0s_WuE_InKbY4ZmpDC8yZO2mUqDqWlArXsXCT9gi9G3AFOm-lk7bAvwmTLTgp3JUQjQzk6IKM-xi7N2Zn0KS8NqkKzvQQhihtBOfUTcytg9nBZiUVfFc3t_mjumSoX60ElETl9p5d5HVvep1xc3ekCJftYC1oUricSELU3bNOOJ77v08R7wClkEZYC8msi86OmemgPuC-lvDn8V4NRNpm4EIO4W3zO4lubbMNcvw"
              referrerPolicy="no-referrer"
            />

            {/* Shimmer Effect */}
            <div className="shimmer-effect z-30"></div>
          </motion.div>

          {/* Expanding Accent Line */}
          <motion.div
            variants={itemVariants}
            className="h-[1px] bg-gradient-to-r from-transparent via-pink-vibrant to-transparent mb-stack-md w-full max-w-[120px]"
          />

          {/* Wordmark & Tagline */}
          <motion.h1
            variants={itemVariants}
            className="text-2xl text-on-tertiary text-center tracking-[0.2em] font-light uppercase"
          >
            Nexora
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xs text-tertiary-fixed-dim mt-stack-sm text-center uppercase tracking-widest"
          >
            Beauty Reimagined
          </motion.p>
        </motion.div>
      </div>

      {/* Floating Status & Progress Pill */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute bottom-9 left-0 w-full px-8 z-30 flex flex-col items-center gap-2 pointer-events-auto"
      >
        <div className="flex items-center justify-between w-full max-w-[220px] text-[11px] text-pink-200/80 font-medium tracking-wider uppercase">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-pink-vibrant animate-pulse" />
            <span>{isComplete ? "Ready" : "Loading"}</span>
          </span>
          <span className="tabular-nums font-semibold text-white/90">
            {Math.round(progress)}%
          </span>
        </div>

        {/* Mini progress track container */}
        <div className="w-full max-w-[220px] h-[4px] bg-white/10 rounded-full overflow-hidden backdrop-blur-sm p-[1px]">
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-pink-vibrant to-[#ff7ebd] rounded-full shadow-[0_0_12px_rgba(230,0,126,0.9)]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Skip / Fast Forward Button */}
        {onContinue && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onContinue();
            }}
            className="mt-1 flex items-center gap-1 text-[11px] text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <span>Skip</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </motion.div>

      {/* Bottom Full-Width Glowing Edge Loader */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[rgba(255,255,255,0.05)] overflow-hidden z-20">
        <div
          style={{ width: `${progress}%` }}
          className="h-full bg-gradient-to-r from-primary via-pink-vibrant to-white shadow-[0_0_12px_rgba(230,0,126,0.9)] transition-all duration-75"
        />
      </div>
    </motion.div>
  );
}
