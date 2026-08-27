import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Mail,
  Lock,
  AlertCircle,
  MailCheck,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface ForgotPasswordScreenProps {
  onBack: () => void;
  onLoginClick: () => void;
}

export default function ForgotPasswordScreen({
  onBack,
  onLoginClick,
}: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  // Email validation rule
  const isValidEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const hasError = touched && email.length > 0 && !isValidEmail(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!email || !isValidEmail(email)) {
      return;
    }
    setIsSubmitted(true);
  };

  const handleResetAgain = () => {
    setIsSubmitted(false);
    setEmail("");
    setTouched(false);
  };

  return (
    <div className="relative w-full h-full max-w-[390px] max-h-[844px] bg-[#12070e] text-white sm:rounded-[40px] sm:overflow-hidden sm:shadow-2xl flex flex-col justify-between p-6 sm:p-7 select-none border border-pink-900/30">
      {/* Dark Ethereal Glow & Ambient Lighting */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-pink-600/20 via-purple-900/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-primary/25 via-pink-900/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-950/20 via-[#12070e] to-[#090307] pointer-events-none" />

      {/* Top App Bar */}
      <div className="relative z-20 flex items-center justify-between pt-1 mb-6">
        <button
          onClick={onBack}
          aria-label="Back"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 active:scale-95 transition-all text-pink-vibrant shadow-lg shadow-black/20 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 text-pink-300" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-pink-vibrant to-primary flex items-center justify-center shadow-md shadow-pink-900/50">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-extrabold text-base tracking-wider text-pink-vibrant drop-shadow-sm">
            NEXORA
          </span>
        </div>

        <div className="w-10 h-10" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-col flex-1 justify-center -mt-4">
        <div className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-[28px] p-6 shadow-2xl shadow-black/40 flex flex-col gap-5">
          {/* Abstract Recovery Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-start"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500/20 to-pink-950/40 border border-pink-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(230,0,126,0.3)]">
              {isSubmitted ? (
                <MailCheck className="w-8 h-8 text-pink-vibrant animate-bounce" />
              ) : (
                <Mail className="w-8 h-8 text-pink-vibrant" />
              )}
            </div>
          </motion.div>

          {/* Headers */}
          <div className="flex flex-col gap-1.5">
            <h1 className="text-[26px] sm:text-[28px] font-extrabold text-white tracking-tight leading-tight">
              Forgot Password?
            </h1>
            <p className="text-[14px] text-white/70 font-normal leading-relaxed">
              Enter your registered email and we'll send you a secure reset link.
            </p>

            {/* Security Microcopy */}
            <div className="inline-flex items-center gap-1.5 mt-1 bg-emerald-500/10 text-emerald-300 px-3 py-1 rounded-full w-fit border border-emerald-500/20 text-xs font-medium">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>Secure Recovery</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              /* Form Area */
              <motion.form
                key="reset-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full"
              >
                <div className="relative flex flex-col gap-1">
                  <label
                    htmlFor="reset-email"
                    className="text-[12px] font-semibold text-pink-200/80 ml-0.5 uppercase tracking-wider"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="reset-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (!touched) setTouched(true);
                      }}
                      onBlur={() => setTouched(true)}
                      placeholder="Enter your email"
                      required
                      className={`w-full bg-white/5 border rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/30 transition-all outline-none ${
                        hasError
                          ? "border-rose-500 bg-rose-950/20 focus:border-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.2)]"
                          : "border-white/15 focus:border-pink-vibrant focus:bg-white/[0.08] focus:shadow-[0_0_15px_rgba(230,0,126,0.25)]"
                      }`}
                    />
                  </div>

                  {/* Error State */}
                  {hasError && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-rose-400 text-xs mt-1 ml-1 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>Please enter a valid email address</span>
                    </motion.p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full mt-1 bg-gradient-to-r from-pink-vibrant via-[#b90064] to-primary text-white font-semibold text-sm py-3.5 px-6 rounded-xl shadow-[0_8px_20px_-4px_rgba(230,0,126,0.5)] hover:shadow-[0_12px_24px_-4px_rgba(230,0,126,0.7)] transform hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Send Reset Link</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.form>
            ) : (
              /* Success State */
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center p-5 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 shadow-sm text-center gap-2"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-1 text-emerald-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-emerald-200">
                  Check your email
                </h3>
                <p className="text-xs text-emerald-300/80 max-w-[240px] leading-relaxed">
                  We've sent a secure recovery link to{" "}
                  <span className="font-semibold text-white">{email}</span>.
                </p>
                <button
                  onClick={handleResetAgain}
                  className="mt-2 text-xs text-pink-300 hover:text-pink-200 underline font-medium cursor-pointer"
                >
                  Try another email
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Link */}
          <div className="text-center mt-1 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onLoginClick}
              className="text-xs text-white/70 hover:text-white transition-colors inline-flex items-center gap-1 group cursor-pointer"
            >
              <span>Back to</span>
              <span className="text-pink-vibrant font-bold group-hover:text-pink-300">
                Login
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-pink-vibrant group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom spacer / Footer */}
      <div className="relative z-10 text-center pb-1">
        <p className="text-[11px] text-white/40 tracking-wider">
          Nexora Identity & Access Protection
        </p>
      </div>
    </div>
  );
}
