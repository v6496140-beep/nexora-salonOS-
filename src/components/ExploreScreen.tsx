import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  Heart,
  Home,
  Compass,
  Calendar,
  Bookmark,
  User,
  Check,
  ArrowRight,
  Sparkles,
  Clock,
  Navigation,
} from "lucide-react";

interface ExploreScreenProps {
  onNavigateTab: (tab: "home" | "explore" | "bookings" | "saved" | "profile") => void;
  onLogout?: () => void;
}

interface SalonItem {
  id: string;
  name: string;
  isOpen: boolean;
  rating: number;
  reviewsCount: string;
  distanceKm: string;
  category: "Hair" | "Beauty" | "Nails" | "Spa" | "Grooming";
  tags: [string, string];
  priceTier: string;
  neighborhood: string;
  image: string;
  nextSlot?: string;
}

export default function ExploreScreen({
  onNavigateTab,
  onLogout,
}: ExploreScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({
    aura: true,
    polished: true,
  });
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2600);
  };

  const toggleFavorite = (id: string, name: string) => {
    setFavorites((prev) => {
      const next = !prev[id];
      triggerToast(next ? `Saved ${name} to favorites` : `Removed ${name} from favorites`);
      return { ...prev, [id]: next };
    });
  };

  const filterChips = [
    { id: "all", label: "All", type: "all" },
    { id: "nearby", label: "Nearby", type: "nearby" },
    { id: "open_now", label: "Open Now", type: "open_now" },
    { id: "top_rated", label: "Top Rated", type: "top_rated" },
    { id: "hair", label: "Hair", type: "category", category: "Hair" },
    { id: "beauty", label: "Beauty", type: "category", category: "Beauty" },
    { id: "nails", label: "Nails", type: "category", category: "Nails" },
    { id: "spa", label: "Spa & Massage", type: "category", category: "Spa" },
  ];

  const recommendedSalons: SalonItem[] = [
    {
      id: "aura",
      name: "Aura Salon & Spa",
      isOpen: true,
      rating: 4.9,
      reviewsCount: "128 reviews",
      distanceKm: "0.8 km",
      category: "Hair",
      tags: ["Haircut", "Balayage"],
      priceTier: "$$$",
      neighborhood: "SoHo, Manhattan",
      nextSlot: "Available today at 3:30 PM",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCqa-XnoNqmehrraD3WcoBE0MoUPtGCsB3crbeX2MHIKVYN6FFwUXVu4C5VyOCwBYlHHbyj8ZPERcwHkbqD6LTlNh1q0YyYHVqOx4CERFeyfFci3FZe9ZqK1gAhHwVvVClRrXLR2ED32kmVCbPuQnqpRGHsMkhDER5uGRLlzFuh_kyUIOjC2WXdpXhX7csxFUTAAdtZnpNCTWp2ZAf8yRMAMYEiKkgX-aLgHTxPwrRUiJseBBnLvLap",
    },
    {
      id: "grooming-room",
      name: "The Grooming Room",
      isOpen: true,
      rating: 4.8,
      reviewsCount: "94 reviews",
      distanceKm: "1.2 km",
      category: "Grooming",
      tags: ["Beard Sculpt", "Classic Fade"],
      priceTier: "$$",
      neighborhood: "Tribeca",
      nextSlot: "Next opening at 2:15 PM",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD3MjKW-SjnUo0N21wiKnWblAAFhz-AjdOg4AN-W-VR_Ta2UStzXqaG5nJIt2htZBnXfKsefPcIwxIJNfB2BReM0bJc3dqik6_bc1kQUthkFNfb13F9EHOSeQanGTXUvZ94u2FACA2VS-BCerSMPNCNXfSWCq9tC7AqU_hfh6g0at1EKKLH-pXaDojDzCnLE-vrQHLwdHRoDEgKDf7LvK0RS0Zi4cRsgCLgdQVu48_aNIwHwl_Czxdw",
    },
    {
      id: "serenity",
      name: "Serenity Spa Lounge",
      isOpen: false,
      rating: 5.0,
      reviewsCount: "210 reviews",
      distanceKm: "2.5 km",
      category: "Spa",
      tags: ["Aromatherapy", "Deep Tissue"],
      priceTier: "$$$$",
      neighborhood: "Flatiron District",
      nextSlot: "Opens tomorrow at 9:00 AM",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCZzlLsxj8MbftXaLDErZuGB4_nciOkVDerlizsv87kf_Ej6wuq5b_ol0J0-1baJzSFCdC62S9TBjBoAAQfNr9G6x1NWrBBLn_bwDY6g4D5oP0xEBnPKX_KmkFPPtIfN6JDk_Yn6ZHCJM0IWUoFq7FX3hZyXU-CjEj0iD81dEEBBh3ABeEzHFJnpNDQFxqB3Pf2WaOnJzJVLGThg94lrFz-RYOQZAcpmHtai7mf1G5B3NWBP9DXO8N2",
    },
    {
      id: "luxe-atelier",
      name: "Luxe Color Atelier",
      isOpen: true,
      rating: 4.9,
      reviewsCount: "165 reviews",
      distanceKm: "1.8 km",
      category: "Hair",
      tags: ["Color Gloss", "Keratin"],
      priceTier: "$$$",
      neighborhood: "West Village",
      nextSlot: "Available today at 5:00 PM",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBGc3Hvv0o3Td2jaxiR6xxSak_UOBmXzEur0Sjz-roPG8JloaTLZ2A5uq6rbHec0bPC_5-ip2TLuvgctePLEGfg2xH4YmFjfdUfCDKb6phF1aEyUUFQO0xJP_DJYoQwFRkSHlE6POg3zu49RAKhRSE6jgALHHxutcLduQ-Gf2esk3rs04bHDtro39mWA9IH530n3sxrZO-5SXTUesheCDR5eMb8R-mQSvzGYM8LjpZEy8jhne-ha3gQ",
    },
  ];

  const popularNearYou: SalonItem[] = [
    {
      id: "polished",
      name: "Polished Perfection",
      isOpen: true,
      rating: 4.7,
      reviewsCount: "120+ reviews",
      distanceKm: "0.8 km",
      category: "Nails",
      tags: ["Manicure", "Gel Nail Art"],
      priceTier: "$$",
      neighborhood: "Midtown West",
      nextSlot: "Next available: 2:00 PM",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA4wHAYQV51bI6p9VpMuxvhJYXxIpMZJqwWswMmPf9yhhKLV9k5FgQW0aK-4VUioJLyFqCCUWFqs5JL3TOVpMPZzzJwaiVl6neHwloGdV5jbMRB6dNrOccrglstcxHNcX0TQLxYQdZrRgBIBcchPdu_pEvSN73jPpXS_Tm1PeQUGgu8eJTpQTw-_dhdNFNufKEwce6j_gKpDQKoQguXEO0Ac6-xlYCyykRG6ZB4kW_HOEyjjGhQVPqY",
    },
    {
      id: "lash-brow",
      name: "Lash & Brow Boutique",
      isOpen: true,
      rating: 4.9,
      reviewsCount: "86 reviews",
      distanceKm: "1.1 km",
      category: "Beauty",
      tags: ["Brow Lamination", "Lash Extensions"],
      priceTier: "$$$",
      neighborhood: "Chelsea",
      nextSlot: "Walk-ins welcome",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBoekddpE4gugTcmcNifknXzCWUsyKT2kkkSk4Ds9U-uuuIa0qnRjFQGx4RRe8Fxtu9qAn3HaTlU0vcwf9sigf5iPsL-PBxtGqcPjs4mK-qmrF8yGfFbs3tu0WKJFhLoCKMKvfHIXBUWwJVgWKhuVn5G0Rhbie5IafWWomncp-3SHcuO1mNbQSZtN5Oj3p_D1jEFV8vk435xrcAVJ8uWJJrDsHw7T9-vuQM-f3p3H_QgzSlI4qFNQP7",
    },
    {
      id: "dermacare",
      name: "Dermacare Skincare Clinic",
      isOpen: true,
      rating: 4.6,
      reviewsCount: "95 reviews",
      distanceKm: "1.4 km",
      category: "Spa",
      tags: ["HydraFacial", "LED Therapy"],
      priceTier: "$$$",
      neighborhood: "Upper East Side",
      nextSlot: "Special offer available",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBGc3Hvv0o3Td2jaxiR6xxSak_UOBmXzEur0Sjz-roPG8JloaTLZ2A5uq6rbHec0bPC_5-ip2TLuvgctePLEGfg2xH4YmFjfdUfCDKb6phF1aEyUUFQO0xJP_DJYoQwFRkSHlE6POg3zu49RAKhRSE6jgALHHxutcLduQ-Gf2esk3rs04bHDtro39mWA9IH530n3sxrZO-5SXTUesheCDR5eMb8R-mQSvzGYM8LjpZEy8jhne-ha3gQ",
    },
    {
      id: "neon-hair",
      name: "Neon Hair & Color Studio",
      isOpen: false,
      rating: 4.8,
      reviewsCount: "142 reviews",
      distanceKm: "1.9 km",
      category: "Hair",
      tags: ["Highlights", "Styling Blowout"],
      priceTier: "$$",
      neighborhood: "East Village",
      nextSlot: "Opens tomorrow at 10:00 AM",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC_FM4V8sd6u8IFDMhvMf_KiBI-SV3pOgay3RQq_f6Awaoify9n060Mqo4xIB1zdKOi_P4aCbqVKbTTdH5bpBjPBc8n6J8c71CvUslLlhoadJaJLix2B6p2rIRN0pPRuok-fC9gByfOKLGgrxD28hYbW75WOfIaDsjC_7GdSv05uvb-4zXDeKvJ6wirFTGWucjp9NZoSB4jDnf14zhKhIDP5UatuzKrZezsoADNBjbIdAl1ckDlE5_c",
    },
  ];

  // Filtering function
  const applyFilter = (items: SalonItem[]) => {
    return items.filter((s) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.neighborhood.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q));

      if (!matchesSearch) return false;

      if (selectedFilter === "All" || selectedFilter === "all") return true;
      if (selectedFilter === "open_now") return s.isOpen;
      if (selectedFilter === "top_rated") return s.rating >= 4.8;
      if (selectedFilter === "nearby") return parseFloat(s.distanceKm) <= 1.5;
      return s.category.toLowerCase() === selectedFilter.toLowerCase();
    });
  };

  const filteredRecommended = applyFilter(recommendedSalons);
  const filteredPopular = applyFilter(popularNearYou);

  return (
    <div className="relative w-full h-full max-w-[390px] max-h-[844px] bg-[#fdf8f8] text-[#1c1b1b] sm:rounded-[40px] sm:overflow-hidden sm:shadow-2xl flex flex-col justify-between border border-pink-100/80 select-none">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-14 left-4 right-4 z-50 bg-[#1c1b1b]/95 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center justify-between text-xs font-medium backdrop-blur-md border border-white/10"
          >
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-pink-400 shrink-0" />
              <span className="truncate">{toastMessage}</span>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-white/60 hover:text-white ml-2 text-xs cursor-pointer"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Scrollable View */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden hide-scrollbar pb-24">
        {/* Top Header & Search Area */}
        <header className="sticky top-0 z-30 bg-[#fdf8f8]/95 backdrop-blur-md pt-5 pb-3 px-5 flex flex-col gap-3 border-b border-pink-50/80 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center w-full">
            <div>
              <h1 className="text-[26px] font-extrabold text-[#8e004b] tracking-tight">
                Explore
              </h1>
              <p className="text-[11px] text-neutral-500 -mt-1 font-medium">
                Find luxury salons & verified stylists
              </p>
            </div>
            <button
              onClick={() => triggerToast("Location set to Manhattan, NY")}
              className="flex items-center gap-1.5 text-neutral-700 bg-pink-50/80 hover:bg-pink-100/70 px-3 py-1 rounded-full border border-pink-200/60 shadow-2xs transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#8e004b] fill-[#8e004b]" />
              <span className="text-xs font-semibold text-neutral-800">Manhattan, NY</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search salons, services, stylists..."
              className="w-full bg-white border border-neutral-200/90 rounded-full py-2.5 pl-10 pr-9 text-xs text-[#1c1b1b] placeholder:text-neutral-400 focus:border-[#8e004b] focus:ring-1 focus:ring-[#8e004b] outline-none shadow-xs transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 text-xs w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Horizontally Scrollable Filter Chips */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-0.5 -mx-1 px-1">
            {filterChips.map((chip) => {
              const isSelected =
                chip.id === "all"
                  ? selectedFilter === "All" || selectedFilter === "all"
                  : chip.type === "category"
                  ? selectedFilter.toLowerCase() === chip.category?.toLowerCase()
                  : selectedFilter === chip.id;

              return (
                <button
                  key={chip.id}
                  onClick={() => {
                    if (chip.id === "all") {
                      setSelectedFilter("All");
                    } else if (chip.type === "category") {
                      setSelectedFilter((prev) =>
                        prev.toLowerCase() === chip.category?.toLowerCase()
                          ? "All"
                          : chip.category || "All"
                      );
                    } else {
                      setSelectedFilter((prev) => (prev === chip.id ? "All" : chip.id));
                    }
                  }}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full border font-semibold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-[#8e004b] text-white border-[#8e004b] shadow-xs"
                      : "bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50"
                  }`}
                >
                  {chip.id === "nearby" && <Navigation className="w-3 h-3" />}
                  {chip.id === "open_now" && <Clock className="w-3 h-3" />}
                  {chip.id === "top_rated" && <Sparkles className="w-3 h-3" />}
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Content Body */}
        <div className="px-5 pt-4 flex flex-col gap-6">
          {/* SECTION 1: RECOMMENDED SALONS (Luxe Glassmorphism Carousel) */}
          <section className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-base font-bold text-[#1c1b1b] tracking-tight">
                  Recommended Salons
                </h2>
                <p className="text-[11px] text-neutral-500">Handpicked luxury beauty destinations</p>
              </div>
              <button
                onClick={() => setSelectedFilter("All")}
                className="text-xs font-semibold text-[#8e004b] hover:underline cursor-pointer"
              >
                View All ({recommendedSalons.length})
              </button>
            </div>

            <div className="flex overflow-x-auto hide-scrollbar gap-3.5 pb-2 -mx-5 px-5">
              {filteredRecommended.length > 0 ? (
                filteredRecommended.map((salon) => {
                  const isFav = favorites[salon.id];
                  return (
                    <div
                      key={salon.id}
                      className="shrink-0 w-[260px] bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
                    >
                      {/* Image Container with Badges & Top Overlays */}
                      <div className="relative h-40 w-full overflow-hidden bg-neutral-100">
                        <img
                          referrerPolicy="no-referrer"
                          alt={salon.name}
                          src={salon.image}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top dark gradient overlay for crisp contrast */}
                        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/70 via-black/30 to-transparent pointer-events-none" />

                        {/* 1. Open/Closed Status Badge (Top-Left) */}
                        <div className="absolute top-2.5 left-2.5 z-10">
                          {salon.isOpen ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/90 text-white shadow-sm backdrop-blur-md border border-emerald-400/40">
                              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                              OPEN
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-neutral-800/85 text-neutral-200 shadow-sm backdrop-blur-md border border-neutral-700/50">
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                              CLOSED
                            </span>
                          )}
                        </div>

                        {/* 2. Interactive Favorite (Heart) Button with Dark Gradient Overlay (Top-Right) */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(salon.id, salon.name);
                          }}
                          aria-label={`Favorite ${salon.name}`}
                          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-md active:scale-90 transition-all cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 transition-colors ${
                              isFav
                                ? "fill-[#ff2b85] text-[#ff2b85] filter drop-shadow-[0_0_4px_rgba(255,43,133,0.5)]"
                                : "text-white/90"
                            }`}
                          />
                        </button>

                        {/* Bottom image pill: Neighborhood & Distance */}
                        <div className="absolute bottom-2 left-2.5 right-2.5 flex justify-between items-center text-white text-[11px] font-semibold drop-shadow-md">
                          <span className="bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10 text-[10px]">
                            {salon.neighborhood}
                          </span>
                          <span className="bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10 text-[10px] font-bold text-pink-200">
                            {salon.distanceKm}
                          </span>
                        </div>
                      </div>

                      {/* Card Content & Metadata */}
                      <div className="p-3.5 flex flex-col gap-2 flex-1 justify-between">
                        <div className="flex flex-col gap-1.5">
                          {/* Title & Price Tier */}
                          <div className="flex justify-between items-start">
                            <h3 className="text-sm font-bold text-[#1c1b1b] truncate max-w-[155px]">
                              {salon.name}
                            </h3>
                            <span className="text-[11px] font-bold text-neutral-500">
                              {salon.priceTier}
                            </span>
                          </div>

                          {/* Service Category Tags (Rendered below salon title) */}
                          <div className="flex flex-wrap gap-1">
                            {salon.tags.map((tag) => (
                              <span
                                key={tag}
                                className="bg-pink-50/80 border border-pink-100/90 text-[#8e004b] px-2 py-0.5 rounded-md text-[10px] font-bold tracking-tight"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Rating with Reviews Count & Distance: "⭐ 4.9 · 1.2 km" */}
                          <div className="flex items-center gap-1.5 text-xs mt-0.5">
                            <span className="font-bold text-neutral-900">
                              ⭐ {salon.rating}
                            </span>
                            <span className="text-neutral-400 font-bold">·</span>
                            <span className="text-xs font-semibold text-neutral-700">
                              {salon.distanceKm}
                            </span>
                            <span className="text-neutral-300">|</span>
                            <span className="text-[11px] text-neutral-500 font-medium truncate">
                              ({salon.reviewsCount})
                            </span>
                          </div>
                        </div>

                        {/* Next Available Slot & 6. View Salon CTA Button */}
                        <div className="pt-2 border-t border-neutral-100 flex flex-col gap-2 mt-1">
                          {salon.nextSlot && (
                            <span className="text-[10px] text-neutral-500 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-neutral-400 shrink-0" />
                              <span className="truncate">{salon.nextSlot}</span>
                            </span>
                          )}
                          <button
                            onClick={() => triggerToast(`Viewing details for ${salon.name}`)}
                            className="w-full py-2 bg-gradient-to-r from-[#8e004b] to-[#b90064] hover:from-[#75003e] hover:to-[#9e0055] text-white text-xs font-bold rounded-xl shadow-xs flex items-center justify-center gap-1.5 active:scale-98 transition-all cursor-pointer"
                          >
                            <span>View Salon</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="w-full py-8 text-center text-xs text-neutral-500 bg-white rounded-2xl border border-dashed border-neutral-200">
                  No recommended salons found matching the current filter.
                </div>
              )}
            </div>
          </section>

          {/* SECTION 2: POPULAR NEAR YOU (Detailed Location List) */}
          <section className="flex flex-col gap-3 mb-4">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-base font-bold text-[#1c1b1b] tracking-tight">
                  Popular Near You
                </h2>
                <p className="text-[11px] text-neutral-500">
                  Top-rated stylists in your immediate radius
                </p>
              </div>
              <span className="text-xs text-neutral-500 font-semibold">
                {filteredPopular.length} nearby
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {filteredPopular.length > 0 ? (
                filteredPopular.map((item) => {
                  const isFav = favorites[item.id];
                  return (
                    <div
                      key={item.id}
                      className="bg-white border border-neutral-200/85 rounded-2xl p-3 shadow-xs hover:shadow-md transition-all group flex flex-col gap-2.5"
                    >
                      {/* Top Row: Thumbnail + Badges + Header Info */}
                      <div className="flex gap-3">
                        {/* Image Thumbnail with Open/Closed Badge & Favorite Button */}
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-neutral-100">
                          <img
                            referrerPolicy="no-referrer"
                            alt={item.name}
                            src={item.image}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />

                          {/* Open/Closed Status Badge (Top-Left) */}
                          <div className="absolute top-1 left-1 z-10">
                            {item.isOpen ? (
                              <span className="px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase bg-emerald-500/90 text-white backdrop-blur-xs">
                                OPEN
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase bg-neutral-800/90 text-white backdrop-blur-xs">
                                CLOSED
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Center Information */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h3 className="text-xs font-bold text-[#1c1b1b] truncate max-w-[145px]">
                                {item.name}
                              </h3>

                              {/* Favorite (Heart) Icon at Top-Right */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavorite(item.id, item.name);
                                }}
                                aria-label={`Save ${item.name}`}
                                className="w-6 h-6 rounded-full bg-pink-50/80 hover:bg-pink-100 flex items-center justify-center text-neutral-500 transition-colors cursor-pointer shrink-0 ml-1"
                              >
                                <Heart
                                  className={`w-3.5 h-3.5 transition-colors ${
                                    isFav
                                      ? "fill-[#ff2b85] text-[#ff2b85]"
                                      : "text-neutral-400 hover:text-pink-600"
                                  }`}
                                />
                              </button>
                            </div>

                            {/* 2 Service Category Tags Per Card (Rendered below salon title) */}
                            <div className="flex items-center gap-1 mt-0.5 mb-1">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="bg-pink-50/80 border border-pink-100/90 text-[#8e004b] px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tight"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            {/* Rating & Distance: Strict formatting "⭐ 4.7 · 0.8 km" + Review Count */}
                            <div className="flex items-center gap-1.5 text-[11px] font-medium">
                              <span className="text-neutral-900 font-bold">
                                ⭐ {item.rating}
                              </span>
                              <span className="text-neutral-400 font-bold">·</span>
                              <span className="font-semibold text-neutral-700">{item.distanceKm}</span>
                              <span className="text-neutral-300">|</span>
                              <span className="text-neutral-500 text-[10px] truncate">
                                {item.reviewsCount}
                              </span>
                            </div>

                            {/* Neighborhood & Price */}
                            <p className="text-[10px] text-neutral-500 truncate mt-0.5">
                              {item.neighborhood} · {item.priceTier}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Action Row: Status text + Booking button */}
                      <div className="pt-2 border-t border-neutral-100 flex justify-between items-center">
                        <span className="text-[10px] font-semibold text-[#8e004b] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#8e004b]" />
                          <span>{item.nextSlot}</span>
                        </span>

                        <button
                          onClick={() => triggerToast(`Appointment booking initiated for ${item.name}`)}
                          className="px-3.5 py-1 bg-white border border-[#8e004b]/30 text-[#8e004b] hover:bg-[#8e004b] hover:text-white text-xs font-bold rounded-lg transition-all shadow-2xs cursor-pointer active:scale-95"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-xs text-neutral-500 bg-white rounded-2xl border border-dashed border-neutral-200">
                  No popular salons found in this radius.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="absolute bottom-0 left-0 right-0 z-40 flex justify-around items-center px-3 py-2 bg-white/95 backdrop-blur-md rounded-b-[40px] border-t border-neutral-100 shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
        <button
          onClick={() => onNavigateTab("home")}
          className="flex flex-col items-center justify-center px-3 py-1 rounded-full text-neutral-500 hover:text-neutral-800 font-medium active:scale-95 transition-all cursor-pointer"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Home</span>
        </button>

        <button
          onClick={() => onNavigateTab("explore")}
          className="flex flex-col items-center justify-center px-3 py-1 rounded-full text-[#8e004b] bg-pink-50 font-bold active:scale-95 transition-all cursor-pointer"
        >
          <Compass className="w-5 h-5 stroke-[2.5]" />
          <span className="text-[10px] mt-0.5">Explore</span>
        </button>

        <button
          onClick={() => {
            onNavigateTab("bookings");
            triggerToast("Viewing your salon appointments");
          }}
          className="flex flex-col items-center justify-center px-3 py-1 rounded-full text-neutral-500 hover:text-neutral-800 font-medium active:scale-95 transition-all cursor-pointer"
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Bookings</span>
        </button>

        <button
          onClick={() => {
            onNavigateTab("saved");
            const favCount = Object.values(favorites).filter(Boolean).length;
            triggerToast(`${favCount} saved salons in collection`);
          }}
          className="flex flex-col items-center justify-center px-3 py-1 rounded-full text-neutral-500 hover:text-neutral-800 font-medium active:scale-95 transition-all cursor-pointer"
        >
          <Bookmark className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Saved</span>
        </button>

        <button
          onClick={() => {
            if (onLogout) {
              onLogout();
            } else {
              triggerToast("User Profile & Settings");
            }
          }}
          title="Profile & Sign Out"
          className="flex flex-col items-center justify-center px-3 py-1 rounded-full text-neutral-500 hover:text-neutral-800 font-medium active:scale-95 transition-all cursor-pointer"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Profile</span>
        </button>
      </nav>
    </div>
  );
}

