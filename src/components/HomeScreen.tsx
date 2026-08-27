import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Scissors,
  Palette,
  Sparkles,
  Flower2,
  Droplets,
  MoreHorizontal,
  Star,
  Heart,
  Home,
  Compass,
  Calendar,
  Bookmark,
  User,
  LogOut,
  Bell,
  Check,
  Settings,
  Shield,
  CreditCard,
  ChevronRight,
  X,
} from "lucide-react";

interface HomeScreenProps {
  onNavigateTab?: (tab: "home" | "explore" | "bookings" | "saved" | "profile") => void;
  onLogout?: () => void;
}

export default function HomeScreen({ onNavigateTab, onLogout }: HomeScreenProps) {
  const [activeTab, setActiveTab] = useState<"home" | "explore" | "bookings" | "saved" | "profile">("home");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotificationToast, setShowNotificationToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // User Profile state
  const [userProfile, setUserProfile] = useState<{
    name: string;
    initials: string;
    email: string;
    role: "customer" | "owner";
  }>(() => {
    try {
      const stored = localStorage.getItem("nexora_user");
      if (stored) {
        const parsed = JSON.parse(stored);
        const name = parsed.name || (parsed.role === "owner" ? "Elena Rossi" : "Sophia Vance");
        const initials = name
          .split(" ")
          .map((n: string) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2) || "NX";
        return {
          name,
          initials,
          email: parsed.email || (parsed.role === "owner" ? "elena.rossi@nexora.com" : "sophia.vance@gmail.com"),
          role: parsed.role || "customer",
        };
      }
    } catch {
      // ignore
    }
    return {
      name: "Sophia Vance",
      initials: "SV",
      email: "sophia.vance@gmail.com",
      role: "customer",
    };
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    }
    if (isProfileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isProfileMenuOpen]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowNotificationToast(true);
    setTimeout(() => {
      setShowNotificationToast(false);
    }, 2800);
  };

  const toggleFavorite = (id: string, name: string) => {
    setFavorites((prev) => {
      const next = !prev[id];
      triggerToast(next ? `Added ${name} to Saved` : `Removed ${name} from Saved`);
      return { ...prev, [id]: next };
    });
  };

  const categories = [
    { id: "haircut", name: "Haircut", icon: Scissors },
    { id: "color", name: "Color", icon: Palette },
    { id: "facial", name: "Facial", icon: Sparkles },
    { id: "massage", name: "Massage", icon: Flower2 },
    { id: "nails", name: "Nails", icon: Droplets },
    { id: "more", name: "More", icon: MoreHorizontal },
  ];

  const salons = [
    {
      id: "aura",
      name: "Aura Hair Studio",
      location: "Chelsea • 0.8 mi",
      rating: 4.9,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDmksyu55ukmczrDVgaaNXzCTVcyxA2x8xO076bbKhiXMRW-YKeSefpFF1KN5YO-iOsufw_dAV-yr7tQ-_FXx_86ue3zNQXpKv2Z4vQDNTTDSQF8wv2iazj4LTjKJkNX9fRdgCNqTeIquA5tCfvB4PoYTEfFdWX7UOEcWzAC8qm7T4vfv_Z3zeX2J_BHtSqtZk1RaOyVRHwbvrPFMngbRCXa2-kKgt93E86rq6ocoksWoJGDNqjjTHT",
      tags: ["Haircut", "Coloring"],
      category: "Haircut",
    },
    {
      id: "white-room",
      name: "The White Room",
      location: "West Village • 1.2 mi",
      rating: 4.8,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDCEs6WeADoTl_DpNfA6ca5nDwu1gJojujOalkEbpNiskx907AduE03TkjbeylKMPVZNcg-57hbpgcrDfC92jE2J-AJH4ahej442b8TrSBzcq5i51z9P8J5MERL9YarFlsQU4vUULvGGdR3LRp6RvppOhpXKzBs7deGR0UCZRVlECftDXCyR-9yuInMu5e0AOY3AHjJxa5AFnhXsAn25vK-dcbbuN_SaL9MYCMOAa8Fmur8JytozLTv",
      tags: ["Balayage", "Extensions"],
      category: "Color",
    },
    {
      id: "glow",
      name: "Glow Aesthetics",
      location: "Tribeca • 2.1 mi",
      rating: 5.0,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBcTpe_W8tP-434TyS-xlfPZ8iPCvFBKR2AxMvias4udAjQ9gE8_1jsqKNWKNMPEdHf7JiVR0NgrCYR6yZwODOJPE1hx2jK1d_47prOEhxRc497t3KKwBOogvI42C6YpuFHB7ofTrM5P1ekU9AEaOsG_8AFyrBdKyDvaRcw9chwEXvJqb64Dx-GXRDyM_EN5NwtCk1wyolUpb3QxtHivpqgEmD4QEKE5-J619Sg-gvh2ap4rwTWypEa",
      tags: ["Facial", "Brows"],
      category: "Facial",
    },
  ];

  const filteredSalons = salons.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory =
      selectedCategory === "All" || s.tags.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative w-full h-full max-w-[390px] max-h-[844px] bg-[#fdf8f8] text-[#1c1b1b] sm:rounded-[40px] sm:overflow-hidden sm:shadow-2xl flex flex-col justify-between border border-pink-100/80 select-none">
      {/* Toast Notification */}
      <AnimatePresence>
        {showNotificationToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-4 right-4 z-50 bg-[#1c1b1b] text-white px-4 py-2.5 rounded-full shadow-lg flex items-center justify-between text-xs font-medium backdrop-blur-md"
          >
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-pink-400" />
              <span>{toastMessage}</span>
            </div>
            <button
              onClick={() => setShowNotificationToast(false)}
              className="text-white/60 hover:text-white"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Scrollable Canvas */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden hide-scrollbar pb-24">
        {/* Mobile Header */}
        <header className="sticky top-0 bg-[#fdf8f8]/90 backdrop-blur-md z-30 flex flex-col px-5 pt-6 pb-3 gap-3 border-b border-pink-50">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-xs font-medium text-pink-700">
                <MapPin className="w-3.5 h-3.5 fill-pink-700 text-pink-700" />
                <span>New York, NY</span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
              </div>
              <h1 className="text-[22px] font-bold text-[#1c1b1b] tracking-tight mt-0.5">
                Hi, Welcome to Nexora
              </h1>
            </div>

            <div className="relative flex items-center gap-2" ref={dropdownRef}>
              <button
                onClick={() => triggerToast("You're all caught up on notifications")}
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-neutral-200 text-neutral-600 hover:text-pink-700 shadow-sm active:scale-95 transition-all cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
              </button>

              {/* User Profile Avatar with Initials */}
              <button
                onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-[#8e004b] via-[#b90064] to-[#e6007e] text-white font-bold text-xs flex items-center justify-center border-2 border-white shadow-md hover:shadow-pink-900/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                title="Account profile & settings"
              >
                <span className="tracking-tight">{userProfile.initials}</span>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
              </button>

              {/* Profile & Account Dropdown Menu */}
              <AnimatePresence>
                {isProfileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute top-12 right-0 z-50 w-64 bg-white/95 backdrop-blur-xl border border-pink-100 rounded-2xl shadow-xl shadow-black/10 p-2 overflow-hidden text-[#1c1b1b]"
                  >
                    {/* User Header */}
                    <div className="flex items-center gap-3 p-2.5 rounded-xl bg-pink-50/60 border border-pink-100/80 mb-1.5">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#8e004b] to-pink-500 text-white font-bold text-sm flex items-center justify-center shadow-inner flex-shrink-0">
                        {userProfile.initials}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-[#1c1b1b] truncate">
                            {userProfile.name}
                          </span>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 bg-pink-100 text-[#8e004b] rounded-full uppercase">
                            {userProfile.role === "owner" ? "Owner" : "Member"}
                          </span>
                        </div>
                        <span className="text-[11px] text-neutral-500 truncate">
                          {userProfile.email}
                        </span>
                      </div>
                    </div>

                    {/* Menu Options */}
                    <div className="flex flex-col gap-0.5">
                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          setShowSettingsModal(true);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-neutral-700 hover:text-[#8e004b] hover:bg-pink-50/60 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <Settings className="w-4 h-4 text-neutral-500" />
                          <span>Account Settings</span>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                      </button>

                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          triggerToast("Security & Privacy preferences active");
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-neutral-700 hover:text-[#8e004b] hover:bg-pink-50/60 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <Shield className="w-4 h-4 text-neutral-500" />
                          <span>Privacy & Security</span>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                      </button>

                      <div className="h-px bg-neutral-100 my-1 mx-1" />

                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          if (onLogout) {
                            onLogout();
                          } else {
                            triggerToast("Logged out successfully");
                          }
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-red-500" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="px-5 flex flex-col gap-6 pt-4">
          {/* Hero Banner Section */}
          <section className="relative w-full mb-4">
            <div className="relative w-full h-[220px] rounded-[24px] overflow-hidden shadow-[0_4px_20px_rgba(185,0,100,0.15)]">
              <img
                referrerPolicy="no-referrer"
                alt="Luxury Salon Interior"
                className="absolute inset-0 w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs18wadO7mrac3lXRRw-EkXyD54_kEMeekewDzrKll_l6rbjQuFtNZN_h9eG51J2zsJYHKHg1wC3sJfhSrenHBZPX0dL6dJwle8j4zVKOtoTETisffqlMhxWGNzBRKdLqd-GQet-O1Ktb4ud1PT_Ct-EXA23vB9sfUAyf3XtpXQn66Eyue64XNHEnZIoQREUc1fxKIBkaI6rOK-Maqf2YIYZ9mztc7GKnrDK-1nfoC9pB6NeBV0LQ4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-5 gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-pink-300">
                  Exclusive Offer
                </span>
                <h2 className="text-white text-[20px] font-bold leading-tight">
                  Transform Your Look Today
                </h2>
                <p className="text-white/85 text-xs">
                  Get 20% off your first luxury salon booking with code{" "}
                  <span className="font-bold text-pink-300">NEXORA20</span>.
                </p>
                <button
                  onClick={() => triggerToast("Applied promo NEXORA20 to checkout")}
                  className="mt-1 w-fit px-5 py-2 bg-gradient-to-r from-pink-600 to-[#8e004b] text-white rounded-full text-xs font-semibold hover:shadow-lg hover:shadow-pink-900/40 active:scale-95 transition-all cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </div>

            {/* Floating Search Bar */}
            <div className="relative -mt-4 mx-2 z-10">
              <div className="flex items-center bg-white rounded-xl px-3.5 py-2.5 shadow-md border border-neutral-200/80 focus-within:border-pink-500 transition-colors">
                <Search className="w-4 h-4 text-neutral-400 mr-2.5 flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search salons, stylists, or services..."
                  className="bg-transparent border-none outline-none w-full text-xs text-[#1c1b1b] placeholder:text-neutral-400 p-0"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-neutral-400 hover:text-neutral-600 text-xs px-1"
                  >
                    ✕
                  </button>
                )}
                <button
                  onClick={() => triggerToast("Filter drawer opened")}
                  className="ml-2 text-pink-700 hover:text-pink-800 p-0.5"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          {/* Upcoming Appointment Bento */}
          <section className="w-full">
            <div className="flex justify-between items-end mb-3">
              <h2 className="text-base font-bold text-[#1c1b1b] tracking-tight">
                Upcoming Appointment
              </h2>
              <span className="text-xs text-pink-700 font-semibold cursor-pointer hover:underline">
                Details
              </span>
            </div>

            <div className="bg-white border border-pink-100 rounded-2xl p-4 flex flex-col gap-3 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 w-28 h-28 bg-pink-100/60 rounded-bl-full -mr-12 -mt-12 z-0 pointer-events-none" />

              <div className="flex gap-3.5 items-center z-10">
                <div className="w-14 h-14 rounded-xl bg-neutral-100 overflow-hidden flex-shrink-0 border border-neutral-200">
                  <img
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    alt="Lumiere Salon"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsRxUBF459naxpS1gXm8hGIMbf_tugVWZDv_tK-GUw1FaQL_kB4LGABrgSNLQm4-9JcD6NsWtkWQNZeq2gw5a0x1UHKXJpbjOET24ner0X-oxnxiKtS9JXfkfy20AAsXobJKVBIpfGhyaxzIz3Bb--nJX-UbWi_sngbSQpO8ouE_Gpj1pc5yragyqOgy-LGi0_QAX2PEE1wiAaQ5CmTVwgfrDhUFUh2ptL-RMvQq4E2OX9JDOMe9FB"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-pink-700 uppercase tracking-wider">
                    Tomorrow
                  </span>
                  <h3 className="text-sm font-bold text-[#1c1b1b]">
                    Lumiere Salon
                  </h3>
                  <p className="text-xs text-neutral-500 flex items-center gap-0.5 mt-0.5">
                    <MapPin className="w-3 h-3 text-neutral-400" /> SoHo, NY
                  </p>
                </div>
              </div>

              <div className="z-10 bg-neutral-50 rounded-xl p-3 flex flex-col gap-1 border border-neutral-100">
                <div className="flex justify-between items-center text-xs font-semibold text-[#1c1b1b]">
                  <span>Balayage & Olaplex Treatment</span>
                  <span className="text-pink-700 font-bold">$240</span>
                </div>
                <div className="flex justify-between items-center text-[11px] text-neutral-500">
                  <span>with Sarah J.</span>
                  <span>2:00 PM - 4:30 PM</span>
                </div>
              </div>

              <div className="flex gap-2 z-10">
                <button
                  onClick={() => triggerToast("Reschedule requested for Lumiere Salon")}
                  className="flex-1 bg-white border border-neutral-200 text-[#1c1b1b] text-xs font-semibold py-2 rounded-xl hover:bg-neutral-50 active:scale-95 transition-all cursor-pointer"
                >
                  Reschedule
                </button>
                <button
                  onClick={() => triggerToast("Appointment pass generated")}
                  className="flex-1 bg-pink-700 text-white text-xs font-semibold py-2 rounded-xl hover:bg-pink-800 active:scale-95 transition-all cursor-pointer shadow-sm"
                >
                  Manage
                </button>
              </div>
            </div>
          </section>

          {/* Popular Services Horizontal Scroll */}
          <section className="w-full">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-base font-bold text-[#1c1b1b] tracking-tight">
                Popular Services
              </h2>
              {selectedCategory !== "All" && (
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="text-xs text-pink-700 font-medium hover:underline"
                >
                  Reset filter
                </button>
              )}
            </div>

            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-5 px-5">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.id}
                    onClick={() =>
                      setSelectedCategory((prev) =>
                        prev === cat.name ? "All" : cat.name
                      )
                    }
                    className="flex flex-col items-center gap-1.5 min-w-[68px] cursor-pointer group active:scale-95 transition-transform"
                  >
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all ${
                        isSelected
                          ? "bg-pink-100 border-pink-400 shadow-md shadow-pink-200 text-pink-700 scale-105"
                          : "bg-white border-neutral-200 text-neutral-600 hover:border-pink-200 group-hover:bg-pink-50/50"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs ${
                        isSelected
                          ? "font-bold text-pink-800"
                          : "font-medium text-neutral-600"
                      }`}
                    >
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Top Salons Grid */}
          <section className="w-full">
            <div className="flex justify-between items-end mb-3">
              <h2 className="text-base font-bold text-[#1c1b1b] tracking-tight">
                Top Salons Nearby
              </h2>
              <button
                onClick={() => {
                  if (onNavigateTab) {
                    onNavigateTab("explore");
                  } else {
                    setSelectedCategory("All");
                  }
                }}
                className="text-xs font-semibold text-pink-700 hover:underline cursor-pointer"
              >
                View All ({filteredSalons.length})
              </button>
            </div>

            <div className="flex flex-col gap-3.5">
              {filteredSalons.map((salon) => {
                const isFav = favorites[salon.id];
                return (
                  <div
                    key={salon.id}
                    className="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden group cursor-pointer hover:shadow-md transition-all duration-300"
                  >
                    <div className="relative h-36 w-full bg-neutral-100 overflow-hidden">
                      <img
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        alt={salon.name}
                        src={salon.image}
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(salon.id, salon.name);
                        }}
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center border border-neutral-200 shadow-sm active:scale-90 transition-all cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isFav
                              ? "fill-pink-600 text-pink-600"
                              : "text-neutral-500"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="p-3.5">
                      <div className="flex justify-between items-start mb-0.5">
                        <h3 className="text-sm font-bold text-[#1c1b1b]">
                          {salon.name}
                        </h3>
                        <div className="flex items-center gap-1 bg-pink-50 px-2 py-0.5 rounded-md text-xs font-bold text-pink-700">
                          <Star className="w-3 h-3 fill-pink-600 text-pink-600" />
                          <span>{salon.rating}</span>
                        </div>
                      </div>

                      <p className="text-xs text-neutral-500 mb-2.5">
                        {salon.location}
                      </p>

                      <div className="flex flex-wrap gap-1.5 items-center justify-between">
                        <div className="flex flex-wrap gap-1.5">
                          {salon.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[11px] font-medium px-2 py-0.5 bg-neutral-100 text-neutral-600 rounded-md"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <button
                          onClick={() =>
                            triggerToast(`Opening booking for ${salon.name}`)
                          }
                          className="text-xs font-semibold text-pink-700 hover:text-pink-900 flex items-center"
                        >
                          Book &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="absolute bottom-0 left-0 right-0 z-40 flex justify-around items-center px-3 py-2 bg-white/95 backdrop-blur-md rounded-b-[40px] border-t border-neutral-100 shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-full active:scale-95 transition-all cursor-pointer ${
            activeTab === "home"
              ? "text-pink-700 bg-pink-50 font-bold"
              : "text-neutral-500 hover:text-neutral-800 font-medium"
          }`}
        >
          <Home className={`w-5 h-5 ${activeTab === "home" ? "stroke-[2.5]" : ""}`} />
          <span className="text-[10px] mt-0.5">Home</span>
        </button>

        <button
          onClick={() => {
            if (onNavigateTab) {
              onNavigateTab("explore");
            } else {
              setActiveTab("explore");
            }
          }}
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-full active:scale-95 transition-all cursor-pointer ${
            activeTab === "explore"
              ? "text-pink-700 bg-pink-50 font-bold"
              : "text-neutral-500 hover:text-neutral-800 font-medium"
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Explore</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("bookings");
            triggerToast("Your Lumiere Salon booking is active");
          }}
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-full active:scale-95 transition-all cursor-pointer ${
            activeTab === "bookings"
              ? "text-pink-700 bg-pink-50 font-bold"
              : "text-neutral-500 hover:text-neutral-800 font-medium"
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Bookings</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("saved");
            const favCount = Object.values(favorites).filter(Boolean).length;
            triggerToast(`${favCount} salons saved`);
          }}
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-full active:scale-95 transition-all cursor-pointer ${
            activeTab === "saved"
              ? "text-pink-700 bg-pink-50 font-bold"
              : "text-neutral-500 hover:text-neutral-800 font-medium"
          }`}
        >
          <Bookmark className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Saved</span>
        </button>

        <button
          onClick={() => {
            setShowSettingsModal(true);
          }}
          title="Profile & Settings"
          className="flex flex-col items-center justify-center px-3 py-1 rounded-full text-neutral-500 hover:text-neutral-800 font-medium active:scale-95 transition-all cursor-pointer"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Profile</span>
        </button>
      </nav>

      {/* Interactive Account Settings Modal */}
      <AnimatePresence>
        {showSettingsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-pink-100 flex flex-col gap-4 text-[#1c1b1b]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-pink-50 text-[#8e004b] flex items-center justify-center font-bold">
                    <Settings className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1c1b1b]">Account Settings</h3>
                    <p className="text-[11px] text-neutral-500">Manage your profile & preferences</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSettingsModal(false)}
                  className="w-7 h-7 rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Avatar Preview & Name Edit */}
              <div className="flex items-center gap-3.5 bg-pink-50/50 p-3 rounded-2xl border border-pink-100">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#8e004b] to-pink-500 text-white font-bold text-base flex items-center justify-center shadow-md">
                  {userProfile.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-pink-700">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={userProfile.name}
                    onChange={(e) => {
                      const newName = e.target.value;
                      const newInitials = newName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2) || "NX";
                      setUserProfile((prev) => ({
                        ...prev,
                        name: newName,
                        initials: newInitials,
                      }));
                    }}
                    className="w-full text-xs font-semibold bg-white border border-neutral-200 rounded-lg px-2.5 py-1.5 focus:border-[#8e004b] outline-none mt-0.5"
                  />
                </div>
              </div>

              {/* Email & Role Details */}
              <div className="flex flex-col gap-2.5 text-xs">
                <div>
                  <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">
                    Email Address
                  </label>
                  <div className="text-xs text-neutral-700 bg-neutral-50 px-3 py-2 rounded-xl border border-neutral-200/80 mt-1 font-medium">
                    {userProfile.email}
                  </div>
                </div>

                <div className="flex justify-between items-center bg-neutral-50 px-3 py-2 rounded-xl border border-neutral-200/80">
                  <div>
                    <span className="text-[11px] font-semibold text-neutral-700 block">
                      Account Type
                    </span>
                    <span className="text-[10px] text-neutral-500">
                      {userProfile.role === "owner" ? "Salon Partner & Stylist" : "Premium Client"}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-100 text-[#8e004b] uppercase">
                    {userProfile.role === "owner" ? "Owner" : "Member"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    try {
                      localStorage.setItem("nexora_user", JSON.stringify(userProfile));
                    } catch {
                      // ignore
                    }
                    setShowSettingsModal(false);
                    triggerToast("Account settings saved successfully");
                  }}
                  className="flex-1 py-2.5 bg-[#8e004b] hover:bg-[#b90064] text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => {
                    setShowSettingsModal(false);
                    if (onLogout) {
                      onLogout();
                    } else {
                      triggerToast("Signed out");
                    }
                  }}
                  className="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
