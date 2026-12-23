import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  Gift, 
  Users, 
  Utensils, 
  GraduationCap, 
  Stethoscope, 
  CheckCircle, 
  Award,
  Plus,
  Minus,
  CheckCircle2,
  Package,
  ShoppingBag,
  QrCode,
  MapPin,
  ExternalLink,
  Star,
  ChevronLeft,
  ChevronRight,
  Clock,
  Video,
  Copy,
  Check,
  Calendar,
  Share2,
  TrendingUp,
  Zap,
  Smile,
  X,
  Bell
} from 'lucide-react';
import { useDonations } from '../context/DonationContext';
import { SITE_CONFIG } from '../lib/config';

export default function Home() {
  const { 
    basket, 
    updateBasketQty, 
    addToBasket, 
    openDonateModal, 
    getBasketTotal,
    getBasketCount 
  } = useDonations();

  // Multi-Slide Impact Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Impact Calculator / Seva Simulator State
  const [calcAmount, setCalcAmount] = useState(500);

  // Selected plan for restaurant feast in catalog (Normal or Grand)
  const [homeFeastPlan, setHomeFeastPlan] = useState('normal'); // 'normal' | 'grand'

  // Live Social Proof Notification Ticker (Givea style)
  const [toastIndex, setToastIndex] = useState(0);
  const [showToast, setShowToast] = useState(true);

  const socialProofList = [
    { name: "Rohit K.", city: "Varanasi", cause: "10 Education Kits", time: "2 mins ago", amount: "₹500" },
    { name: "Ananya S.", city: "Delhi", cause: "25 THALI Meals", time: "5 mins ago", amount: "₹2,000" },
    { name: "Vikram P.", city: "Mumbai", cause: "Birthday Restaurant Feast (25 Kids)", time: "11 mins ago", amount: "₹10,000" },
    { name: "Dr. Alok M.", city: "Lucknow", cause: "Gau Seva (Green Fodder)", time: "18 mins ago", amount: "₹1,000" },
    { name: "Meera D.", city: "Bengaluru", cause: "Stray Dog Feeding", time: "24 mins ago", amount: "₹200" }
  ];

  useEffect(() => {
    const toastInterval = setInterval(() => {
      setShowToast(false);
      setTimeout(() => {
        setToastIndex((prev) => (prev + 1) % socialProofList.length);
        setShowToast(true);
      }, 600);
    }, 7000);
    return () => clearInterval(toastInterval);
  }, [socialProofList.length]);

  // Full-Width Cinematic Hero Slides for ALL 5 Core Celebration Packages
  const heroSlides = [
    {
      id: 1,
      shortTab: "₹500",
      badge: "Basic Plan",
      title: "Food Packets (Basic Plan)",
      highlightTitle: "20 Kids Fed + Celebration Video",
      subtitle: "20 Nutritious Food Packets • Children's Wishes • Edited Video",
      image: "/images/food_packets.jpg",
      price: "₹500",
      actionPkg: SITE_CONFIG.celebrationPackages[0]
    },
    {
      id: 2,
      shortTab: "₹1,050",
      badge: "Food & Cake",
      title: "Food & Cake Celebration",
      highlightTitle: "20 Food Packets + Fresh Cake",
      subtitle: "20 Food Packets • Fresh Birthday Cake • Video & Wishes",
      image: "/images/restaurant_feast.jpg",
      price: "₹1,050",
      actionPkg: SITE_CONFIG.celebrationPackages[1]
    },
    {
      id: 3,
      shortTab: "₹1,500",
      badge: "Mini Party",
      title: "Mini Party (30 Kids)",
      highlightTitle: "30 Kids Feast + Cake & Snacks",
      subtitle: "30 Food Packets • Cake • Crispy Snacks • Video & Wishes",
      image: "/images/children_group.jpg",
      price: "₹1,500",
      actionPkg: SITE_CONFIG.celebrationPackages[2]
    },
    {
      id: 4,
      shortTab: "₹2,500",
      badge: "Special Party",
      title: "Special Party (45 Kids)",
      highlightTitle: "45 Kids Party + Cake & Snacks",
      subtitle: "45 Food Packets • Cake • Snacks • HD Edited Video",
      image: "/images/tuition_class.jpg",
      price: "₹2,500",
      actionPkg: SITE_CONFIG.celebrationPackages[3]
    },
    {
      id: 5,
      shortTab: "₹4,500",
      badge: "Grand Party",
      title: "Grand VIP Party (70 Kids)",
      highlightTitle: "70 Kids Feast + Cold Drink & Banner",
      subtitle: "70 Food Packets • Water • Cake • Chocolates • Cold Drink • Banner",
      image: "/images/restaurant_feast.jpg",
      price: "₹4,500",
      actionPkg: SITE_CONFIG.celebrationPackages[4]
    }
  ];

  // Auto slide timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  // Category filter state for the 10 core features
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Kits (10)' },
    { id: 'education', label: '🎒 Education' },
    { id: 'meals', label: '🍲 Food & Meals' },
    { id: 'animals', label: '🐾 Animals' },
    { id: 'healthcare', label: '🏥 Health' },
  ];

  const getFilteredKits = () => {
    if (activeCategory === 'all') return SITE_CONFIG.causePackages;
    if (activeCategory === 'education') {
      return SITE_CONFIG.causePackages.filter(p => 
        p.id === 'pkg-edu-kit' || p.id === 'pkg-school-bag' || p.id === 'pkg-tuition'
      );
    }
    if (activeCategory === 'meals') {
      return SITE_CONFIG.causePackages.filter(p => 
        p.id === 'pkg-food-packet' || p.id === 'pkg-thali' || p.id === 'pkg-restaurant-feast'
      );
    }
    if (activeCategory === 'animals') {
      return SITE_CONFIG.causePackages.filter(p => 
        p.id === 'pkg-dog-food' || p.id === 'pkg-cow-food'
      );
    }
    if (activeCategory === 'healthcare') {
      return SITE_CONFIG.causePackages.filter(p => 
        p.id === 'pkg-sanitary-pad' || p.id === 'pkg-medicine-kit'
      );
    }
    return SITE_CONFIG.causePackages;
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(SITE_CONFIG.org.bankDetails.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleInstantSponsor = (pkg) => {
    if (pkg.id === 'pkg-restaurant-feast') {
      const price = homeFeastPlan === 'normal' ? 10000 : 20000;
      const title = homeFeastPlan === 'normal' 
        ? "Restaurant Feast — Normal Plan (25 Children)" 
        : "Restaurant Feast — Grand Plan (60 Children)";
      openDonateModal({
        ...pkg,
        unitTitle: title,
        unitPrice: price,
        defaultQty: 1
      }, price);
      return;
    }

    const qty = basket[pkg.id] || pkg.defaultQty || 1;
    openDonateModal({
      ...pkg,
      defaultQty: qty,
      unit_price: pkg.unitPrice,
      unitTitle: pkg.unitTitle
    }, pkg.unitPrice * qty);
  };

  const activeSlideData = heroSlides[currentSlide];
  const currentToast = socialProofList[toastIndex];

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-slate-800 font-sans selection:bg-rose-500 selection:text-white relative">

      {/* =========================================================================
          GIVEA-STYLE REAL-TIME SOCIAL PROOF TOAST (BOTTOM-LEFT)
          ========================================================================= */}
      {showToast && (
        <aside 
          aria-label="Recent donation update"
          className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-rose-100 animate-slideUp max-w-sm"
        >
          <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-sm">
            <Heart className="w-4 h-4 fill-white" />
          </div>
          <div className="text-xs">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <span>{currentToast.name} ({currentToast.city})</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              <span className="text-rose-600 font-extrabold">{currentToast.amount}</span>
            </div>
            <p className="text-slate-500 text-[11px] font-medium truncate max-w-[200px]">
              Sponsored: {currentToast.cause}
            </p>
            <span className="text-[10px] text-slate-400 font-semibold">{currentToast.time}</span>
          </div>
          <button 
            onClick={() => setShowToast(false)} 
            className="text-slate-400 hover:text-slate-600 p-1 ml-auto"
            title="Dismiss notification"
            aria-label="Dismiss donation notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </aside>
      )}

      {/* =========================================================================
          CHAPTER 1: CLEAN, HIGH-CONVERTING SPLIT HERO (MOBILE & DESKTOP PERFECTED)
          ========================================================================= */}
      <section className="relative pt-4 pb-10 lg:pt-8 lg:pb-14 bg-gradient-to-b from-red-50/60 via-rose-50/20 to-white border-b border-red-100 overflow-hidden">
        
        {/* Soft creative ambient red & warm light orbs */}
        <div className="absolute top-0 right-1/4 w-[420px] h-[420px] bg-red-200/20 rounded-full blur-3xl pointer-events-none -z-0"></div>
        <div className="absolute top-1/3 left-10 w-[350px] h-[350px] bg-rose-200/15 rounded-full blur-3xl pointer-events-none -z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Trust Notification Badge — Clean 1-2 line max */}
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md border border-red-200 text-red-950 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold shadow-xs">
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              <span className="font-extrabold text-red-600 whitespace-nowrap">Live Seva</span>
              <span className="text-red-300">•</span>
              <span className="font-semibold text-slate-700 truncate">WhatsApp Video Proof by 8 PM</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            
            {/* LEFT COLUMN: CRISP HEADLINE, EQUAL COMPACT 5-PLAN GRID & ACTIONS */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left">
              
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 bg-red-100/80 border border-red-200 text-red-800 text-[10px] sm:text-xs uppercase tracking-wider font-black px-3 py-1 rounded-lg">
                  <Heart className="w-3 h-3 fill-red-600 text-red-600 flex-shrink-0" />
                  <span className="whitespace-nowrap">Varanasi Public Trust • PAN: {SITE_CONFIG.org.pan}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-slate-900 leading-[1.12] tracking-tight">
                  UMEED KI KIRAN <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-600 to-red-700">
                    SPREADING JOY & HOPE
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Celebrate birthdays & milestones with children in Varanasi! Our <strong className="text-red-600 font-bold">5 Core Packages start at ₹500</strong> with fresh meals, cake cutting & WhatsApp video proof.
                </p>
              </div>

              {/* 5 Core Packages — Equal-size compact grid ("ek ke barabar barabar, kam jagah le") */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 sm:gap-2">
                {heroSlides.map((pkg, idx) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                      currentSlide === idx
                        ? 'bg-red-600 border-red-600 text-white shadow-md shadow-red-600/20'
                        : 'bg-white border-red-100 hover:border-red-300 text-slate-800 hover:bg-red-50/40'
                    }`}
                  >
                    <span className={`text-[10px] font-bold leading-tight truncate max-w-full ${currentSlide === idx ? 'text-red-100' : 'text-slate-500'}`}>
                      {pkg.badge}
                    </span>
                    <span className="text-xs sm:text-sm font-black leading-tight mt-0.5">
                      {pkg.shortTab}
                    </span>
                  </button>
                ))}
              </div>

              {/* 3 Trust Value Cards — Balanced 3-column row */}
              <div className="grid grid-cols-3 gap-2 text-left">
                <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-red-100 shadow-2xs flex flex-col sm:flex-row items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600 flex-shrink-0">
                    <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] sm:text-xs font-black text-slate-900 leading-tight">Video Proof</span>
                    <span className="block text-[10px] text-red-600 font-bold">8 PM WhatsApp</span>
                  </div>
                </div>

                <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-red-100 shadow-2xs flex flex-col sm:flex-row items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600 flex-shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] sm:text-xs font-black text-slate-900 leading-tight">80G Benefit</span>
                    <span className="block text-[10px] text-slate-500 font-medium">50% Tax Save</span>
                  </div>
                </div>

                <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-red-100 shadow-2xs flex flex-col sm:flex-row items-center sm:items-start gap-1.5 sm:gap-2 text-center sm:text-left">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-600 flex-shrink-0">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] sm:text-xs font-black text-slate-900 leading-tight">Varanasi</span>
                    <span className="block text-[10px] text-slate-500 font-medium">Kamachha Trust</span>
                  </div>
                </div>
              </div>

              {/* Call to Actions in Vibrant Red */}
              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                <a
                  href="#celebration-plans"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-700 text-white font-black text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-red-600/25 transition-all active:scale-95"
                >
                  <Gift className="w-4 h-4 text-white" />
                  <span>Explore Packages (From ₹500)</span>
                </a>

                <a
                  href="#seva-catalog"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-red-50/60 text-slate-800 border border-red-200 hover:border-red-400 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl shadow-xs transition-all"
                >
                  <Heart className="w-4 h-4 text-red-600" />
                  <span>Other Seva Kits (From ₹20)</span>
                </a>
              </div>

              {/* Live Donor Social Trust Ribbon */}
              <div className="pt-1 flex items-center justify-center lg:justify-start gap-2.5 text-xs text-slate-500 font-medium">
                <div className="flex -space-x-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-600 text-white font-bold text-[10px] ring-2 ring-white">R</span>
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-600 text-white font-bold text-[10px] ring-2 ring-white">A</span>
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-700 text-white font-bold text-[10px] ring-2 ring-white">V</span>
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-white font-bold text-[10px] ring-2 ring-white">+</span>
                </div>
                <span className="text-[11px] sm:text-xs">
                  <strong className="text-slate-900 font-bold">1,480+ donors</strong> this month
                </span>
                <span className="flex text-amber-500 text-xs">★★★★★</span>
              </div>

            </div>

            {/* RIGHT COLUMN: CLEAN PHOTO SLIDER (ZERO TEXT CLUTTER ON IMAGE!) */}
            <div className="lg:col-span-6">
              <div className="relative bg-white rounded-3xl p-3 sm:p-4 shadow-xl border border-red-100 overflow-hidden">
                
                {/* Clean 5-Price Scrollable Slider Pills (Zero truncation!) */}
                <div className="flex items-center gap-1.5 mb-3 bg-slate-100 p-1 rounded-xl overflow-x-auto no-scrollbar">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlide(idx)}
                      className={`flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-black transition-all whitespace-nowrap text-center ${
                        currentSlide === idx
                          ? 'bg-red-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-red-600 hover:bg-white'
                      }`}
                    >
                      {slide.shortTab}
                    </button>
                  ))}
                </div>

                {/* Pure Clean Photograph — NO text overlay covering kids! */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100">
                  <img
                    src={activeSlideData.image}
                    alt={activeSlideData.title}
                    className="w-full h-full object-cover transition-transform duration-500"
                  />

                  {/* Subtle Prev / Next Arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-red-600 text-slate-900 hover:text-white flex items-center justify-center shadow-md transition-all active:scale-90"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-red-600 text-slate-900 hover:text-white flex items-center justify-center shadow-md transition-all active:scale-90"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Tiny Dots Indicator */}
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    {heroSlides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        onClick={() => setCurrentSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          currentSlide === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Clean Info & Book Button BELOW the Image (Not covering photo!) */}
                <div className="pt-3.5 px-1 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-red-600 block">
                        Package #{activeSlideData.id} • {activeSlideData.badge}
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                        {activeSlideData.title}
                      </h3>
                    </div>
                    <span className="bg-red-50 text-red-700 border border-red-200 text-sm sm:text-base font-black px-3 py-1 rounded-xl flex-shrink-0">
                      {activeSlideData.price}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-medium leading-snug">
                    {activeSlideData.subtitle}
                  </p>

                  <button
                    onClick={() => openDonateModal(activeSlideData.actionPkg, activeSlideData.actionPkg.price)}
                    className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-black text-xs sm:text-sm py-3 rounded-xl shadow-md shadow-red-600/20 transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>Book Now • {activeSlideData.price}</span>
                  </button>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          CHAPTER 2: CELEBRATION PACKAGES (STARTING FROM ₹500) + TRANSPARENCY & CALCULATOR
          ========================================================================= */}
      <section id="celebration-plans" className="py-10 sm:py-14 bg-white border-b border-red-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          
          {/* =====================================================================
              TIER 1: THE 5 MAIN CELEBRATION PACKAGES (CLEAN PHOTOS + MOBILE SLIDER)
              ===================================================================== */}
          <div className="space-y-5">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-[11px] uppercase tracking-widest font-black text-red-700 bg-red-100 px-3.5 py-1 rounded-full inline-block">
                ♥ Celebrate With Us & Brighten Lives ♥
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                5 Main Celebration Packages
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Signature packages starting at <strong className="text-red-600 font-bold">₹500</strong> — cooked meals, cake cutting & guaranteed WhatsApp video proof.
              </p>
              <p className="text-[11px] font-bold text-red-600 md:hidden">
                ← Swipe sideways to view all 5 packages →
              </p>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 no-scrollbar">
              {SITE_CONFIG.celebrationPackages.map((cpkg) => (
                <div 
                  key={cpkg.id}
                  className={`w-[82vw] sm:w-[340px] md:w-auto flex-shrink-0 snap-center bg-white rounded-3xl border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl group ${
                    cpkg.popular ? 'border-red-500 ring-2 ring-red-500/15' : 'border-slate-200 hover:border-red-300'
                  }`}
                >
                  <div>
                    {/* 100% Clean Photo — Zero Clutter Over Image! */}
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                      <img 
                        src={cpkg.imageUrl} 
                        alt={cpkg.unitTitle} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    <div className="p-4 sm:p-5 space-y-3">
                      {/* Clean Metadata Row Below Image */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold text-red-600 bg-red-50 border border-red-100 px-2.5 py-0.5 rounded-full">
                          Package #{cpkg.number} • {cpkg.packetsCount} Meals
                        </span>
                        {cpkg.popular ? (
                          <span className="text-[10px] font-black uppercase bg-red-600 text-white px-2.5 py-0.5 rounded-full">
                            ★ Popular
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            Video Proof
                          </span>
                        )}
                      </div>

                      {/* Title & Price Side-by-Side */}
                      <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                          {cpkg.unitTitle}
                        </h3>
                        <span className="text-xl sm:text-2xl font-black text-red-600 flex-shrink-0">
                          ₹{cpkg.price.toLocaleString('en-IN')}
                        </span>
                      </div>

                      {/* Crisp Inclusions List */}
                      <ul className="space-y-1.5 bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
                        {cpkg.inclusions.slice(0, 5).map((inc, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{inc}</span>
                          </li>
                        ))}
                        {cpkg.inclusions.length > 5 && (
                          <li className="text-[11px] font-bold text-red-600 pl-5">
                            + {cpkg.inclusions.length - 5} more benefits included
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Compact Professional Actions */}
                  <div className="p-4 sm:p-5 pt-0 flex items-center gap-2">
                    <button
                      onClick={() => openDonateModal(cpkg, cpkg.price)}
                      className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-black text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md shadow-red-600/20 transition-all active:scale-95 flex items-center justify-center gap-1.5 whitespace-nowrap"
                    >
                      <Gift className="w-4 h-4 text-white flex-shrink-0" />
                      <span>Book Now • ₹{cpkg.price.toLocaleString('en-IN')}</span>
                    </button>

                    <button
                      onClick={() => addToBasket(cpkg.id, 1)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs py-3 px-3 rounded-xl transition-all flex items-center justify-center gap-1 flex-shrink-0"
                      title="Add to Seva Basket"
                    >
                      <ShoppingBag className="w-4 h-4 text-slate-600" />
                      <span className="hidden sm:inline">+ Basket</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>

          {/* =====================================================================
              TIER 2: COMPACT 3-STEP TRANSPARENCY STRIP
              ===================================================================== */}
          <div className="bg-rose-50/40 rounded-3xl p-5 sm:p-7 border border-rose-100 space-y-5">
            <div className="text-center max-w-2xl mx-auto space-y-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-red-700">
                100% Transparent Seva Promise
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                How Your Donation Creates Real Smiles in 3 Steps
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-red-100 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center font-black text-sm flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900">Choose Package or Kit</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Pick celebration plans from ₹500 or individual seva kits from ₹20.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-red-100 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center font-black text-sm flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900">Personalize Name Banner</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Add your name & birthday/anniversary wish for the kids' banner.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-red-100 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center font-black text-sm flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900">WhatsApp Video by 8 PM</h4>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Receive HD celebration photos, video proof & 80G tax receipt.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================================
              TIER 3: INTERACTIVE SEVA IMPACT CALCULATOR (LUXURY RED THEME)
              ===================================================================== */}
          <div className="bg-gradient-to-br from-red-600 via-rose-600 to-red-700 rounded-3xl p-5 sm:p-8 shadow-xl text-white relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 space-y-6">
              
              <div className="max-w-2xl mx-auto text-center space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-red-950 bg-white/95 px-3 py-1 rounded-full shadow-sm">
                  <Zap className="w-3 h-3 text-red-600 fill-red-600" />
                  <span>Impact Simulator</span>
                </span>
                <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight">
                  Calculate Your On-Ground Impact in Varanasi
                </h3>
              </div>

              {/* Amount Quick-Pick Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {[100, 250, 500, 1000, 2500, 5000, 10000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setCalcAmount(amt)}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                      calcAmount === amt
                        ? 'bg-white text-red-600 shadow-lg scale-105'
                        : 'bg-black/20 text-white hover:bg-white/20 border border-white/20'
                    }`}
                  >
                    ₹{amt.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>

              {/* Calculated Impact Cards Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                <div className="bg-white p-3.5 sm:p-4 rounded-2xl shadow-md space-y-0.5 text-slate-800">
                  <span className="text-xl sm:text-2xl font-black text-red-600 block">
                    {Math.floor(calcAmount / 50)} Kits
                  </span>
                  <span className="text-xs font-bold text-slate-900 block">🎒 Education Kits</span>
                </div>

                <div className="bg-white p-3.5 sm:p-4 rounded-2xl shadow-md space-y-0.5 text-slate-800">
                  <span className="text-xl sm:text-2xl font-black text-red-600 block">
                    {Math.floor(calcAmount / 80)} Thalis
                  </span>
                  <span className="text-xs font-bold text-slate-900 block">🍲 Wholesome Meals</span>
                </div>

                <div className="bg-white p-3.5 sm:p-4 rounded-2xl shadow-md space-y-0.5 text-slate-800">
                  <span className="text-xl sm:text-2xl font-black text-red-600 block">
                    {Math.floor(calcAmount / 20)} Dogs
                  </span>
                  <span className="text-xs font-bold text-slate-900 block">🐾 Street Dogs Fed</span>
                </div>

                <div className="bg-white p-3.5 sm:p-4 rounded-2xl shadow-md space-y-0.5 text-slate-800">
                  <span className="text-xl sm:text-2xl font-black text-red-600 block">
                    {(calcAmount / 200).toFixed(1)} Cows
                  </span>
                  <span className="text-xs font-bold text-slate-900 block">🌾 Gau Seva Fodder</span>
                </div>
              </div>

              {/* Tax & Action Row */}
              <div className="bg-black/20 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 border border-white/20">
                <div className="flex items-center gap-2.5 text-left">
                  <ShieldCheck className="w-5 h-5 text-white flex-shrink-0" />
                  <span className="text-xs font-bold text-white">
                    50% Tax Exemption under 80G • PAN {SITE_CONFIG.org.pan}
                  </span>
                </div>

                <button
                  onClick={() => openDonateModal(SITE_CONFIG.causePackages[0], calcAmount)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-red-50 text-red-600 font-black text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-all active:scale-95"
                >
                  <Heart className="w-4 h-4 fill-red-600" />
                  <span>Sponsor ₹{calcAmount.toLocaleString('en-IN')} Now</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          KEY IMPACT METRICS BAR (CLEAN COMPACT STATS)
          ========================================================================= */}
      <section className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            
            <div className="p-2">
              <span className="block text-2xl sm:text-3xl font-black text-slate-900">1,200+</span>
              <span className="text-xs font-bold text-slate-600 mt-0.5 block">Children's Study Kits</span>
            </div>

            <div className="p-2 border-l border-slate-100">
              <span className="block text-2xl sm:text-3xl font-black text-rose-600">50,000+</span>
              <span className="text-xs font-bold text-slate-600 mt-0.5 block">Fresh Thali Meals</span>
            </div>

            <div className="p-2 lg:border-l border-slate-100">
              <span className="block text-2xl sm:text-3xl font-black text-slate-900">8,500+</span>
              <span className="text-xs font-bold text-slate-600 mt-0.5 block">Street Dogs & Cows Fed</span>
            </div>

            <div className="p-2 border-l border-slate-100">
              <span className="block text-2xl sm:text-3xl font-black text-rose-600">100%</span>
              <span className="text-xs font-bold text-slate-600 mt-0.5 block">WhatsApp Video Proof</span>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          CHAPTER 3: INDIVIDUAL SEVA KITS (OTHERS SECTION) — CLEAN & COMPACT
          ========================================================================= */}
      <section id="seva-catalog" className="py-10 sm:py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
            <span className="inline-block text-[11px] uppercase tracking-widest font-extrabold text-red-700 bg-red-100 px-3.5 py-1 rounded-full">
              Individual Seva Kits (Others)
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Support Individual Causes (From ₹20)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Sponsor study kits, hospital thalis, animal food, or medical kits with direct WhatsApp video proof.
            </p>
          </div>

          {/* Sleek Single-Line Horizontal Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 sm:justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p className="text-[11px] font-bold text-rose-600 text-center mb-3 md:hidden">
            ← Swipe sideways to browse all causes →
          </p>

          {/* 10 Seva Cards — Horizontal Slider on Mobile, Clean 3-Col Grid on Desktop */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 no-scrollbar">
            {getFilteredKits().map((pkg) => {
              const isFeast = pkg.id === 'pkg-restaurant-feast';
              const currentQty = isFeast ? 1 : (basket[pkg.id] || pkg.defaultQty || 1);
              const unitPrice = isFeast 
                ? (homeFeastPlan === 'normal' ? 10000 : 20000) 
                : pkg.unitPrice;
              const subtotal = unitPrice * currentQty;

              return (
                <div 
                  key={pkg.id} 
                  className="w-[80vw] sm:w-[340px] md:w-auto flex-shrink-0 snap-center bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Clean Photo Window — ZERO text clutter over image */}
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                      <img 
                        src={pkg.imageUrl} 
                        alt={pkg.unitTitle} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-4 sm:p-5 space-y-3">
                      
                      {/* Clean Category & Price Row Below Image */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          #{pkg.number} • {pkg.category}
                        </span>
                        <span className="text-xs sm:text-sm font-black text-rose-600 bg-rose-50 border border-rose-100 px-2.5 py-0.5 rounded-full">
                          {isFeast ? (homeFeastPlan === 'normal' ? '₹10,000' : '₹20,000') : `₹${pkg.unitPrice}${pkg.unitLabel ? `/${pkg.unitLabel.replace('per ', '')}` : ''}`}
                        </span>
                      </div>

                      {/* Title & Headline */}
                      <div>
                        <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-rose-600 transition-colors">
                          {pkg.unitTitle}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium mt-0.5 line-clamp-2">
                          {pkg.headline}
                        </p>
                      </div>

                      {/* If Restaurant Feast: Plan Switcher */}
                      {isFeast && (
                        <div className="bg-rose-50/70 rounded-xl p-2.5 border border-rose-200 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setHomeFeastPlan('normal')}
                            className={`py-1.5 px-2 rounded-lg text-xs font-bold text-center transition-all ${
                              homeFeastPlan === 'normal'
                                ? 'bg-rose-600 text-white shadow-sm'
                                : 'bg-white text-slate-700 border border-slate-200'
                            }`}
                          >
                            25 Kids (₹10k)
                          </button>
                          <button
                            type="button"
                            onClick={() => setHomeFeastPlan('grand')}
                            className={`py-1.5 px-2 rounded-lg text-xs font-bold text-center transition-all ${
                              homeFeastPlan === 'grand'
                                ? 'bg-rose-600 text-white shadow-sm'
                                : 'bg-white text-slate-700 border border-slate-200'
                            }`}
                          >
                            60 Kids (₹20k)
                          </button>
                        </div>
                      )}

                      {/* Compact Inclusions */}
                      <ul className="bg-slate-50 rounded-2xl p-3 border border-slate-100 space-y-1">
                        {pkg.inclusions.slice(0, 3).map((inc, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-xs text-slate-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 flex-shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{inc}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>

                  {/* Compact Footer Actions */}
                  <div className="p-4 sm:p-5 pt-0 border-t border-slate-100 space-y-2.5">
                    {!isFeast && (
                      <div className="flex items-center justify-between pt-2.5">
                        <span className="text-xs font-bold text-slate-600">Qty:</span>
                        <div className="inline-flex items-center bg-slate-100 border border-slate-200 rounded-lg p-0.5 gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateBasketQty(pkg.id, Math.max(1, currentQty - 1))}
                            className="w-6 h-6 rounded-md bg-white hover:bg-slate-200 text-slate-700 font-black flex items-center justify-center shadow-2xs"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-black text-slate-900">
                            {currentQty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateBasketQty(pkg.id, currentQty + 1)}
                            className="w-6 h-6 rounded-md bg-white hover:bg-slate-200 text-slate-700 font-black flex items-center justify-center shadow-2xs"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={() => addToBasket(pkg.id, currentQty)}
                        className="w-full inline-flex items-center justify-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2.5 px-2.5 rounded-xl transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>+ Basket</span>
                      </button>

                      <button
                        onClick={() => handleInstantSponsor(pkg)}
                        className="w-full inline-flex items-center justify-center gap-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2.5 px-2.5 rounded-xl shadow-sm transition-all active:scale-95"
                      >
                        <Heart className="w-3.5 h-3.5 fill-white" />
                        <span>₹{subtotal.toLocaleString('en-IN')}</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          CHAPTER 4: SPECIAL MILESTONE CELEBRATION (RESTAURANT FEAST ₹10K / ₹20K)
          ========================================================================= */}
      <section className="py-10 sm:py-14 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl text-white p-6 sm:p-10 overflow-hidden relative shadow-xl">
            
            <div className="absolute top-0 right-0 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Content Column */}
              <div className="lg:col-span-7 space-y-4">
                
                <div className="inline-flex items-center gap-2 bg-rose-500/20 border border-rose-400/40 text-rose-300 px-3.5 py-1 rounded-full text-xs font-bold">
                  <Gift className="w-3.5 h-3.5 text-rose-400" />
                  <span>Large Milestone Sponsorship</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                  अपना जन्मदिन या सालगिरह <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-300 to-yellow-300">
                    25 से 60 बच्चों के साथ मनाएं
                  </span>
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                  Organize a complete restaurant-prepared feast with cake cutting, personalized name banner, and live celebration video directly on WhatsApp.
                </p>

                <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-slate-200">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Hot restaurant meals</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Custom name banner</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Cake cutting ceremony</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>HD WhatsApp video</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => openDonateModal({
                      ...SITE_CONFIG.causePackages[7],
                      unitTitle: "Restaurant Feast — Normal Plan (25 Children)",
                      unitPrice: 10000
                    }, 10000)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg transition-all active:scale-95"
                  >
                    <span>25 Kids Feast • ₹10,000</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => openDonateModal({
                      ...SITE_CONFIG.causePackages[7],
                      unitTitle: "Restaurant Feast — Grand Plan (60 Children)",
                      unitPrice: 20000
                    }, 20000)}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-black text-xs sm:text-sm px-5 py-3 rounded-xl transition-all active:scale-95"
                  >
                    <span>60 Kids Feast • ₹20,000</span>
                  </button>
                </div>

              </div>

              {/* Right Visual Image — Clean */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-white/20 shadow-xl">
                  <img
                    src="/images/restaurant_feast.jpg"
                    alt="Children eating feast meal"
                    className="w-full h-56 sm:h-72 object-cover"
                  />
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          CHAPTER 6: DIRECT UPI PAYMENT & 80G TAX EXEMPTION DETAILS
          ========================================================================= */}
      <section className="py-10 sm:py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left Column: Instant UPI QR Code */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <div className="w-44 h-44 bg-white p-2.5 rounded-2xl shadow-xs border border-slate-200 mb-3 flex items-center justify-center">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${SITE_CONFIG.org.bankDetails.upiId}%26pn=Umeed%20Ki%20Kiran%20Foundation%26cu=INR`}
                    alt="UPI QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="space-y-2 w-full">
                  <span className="text-[11px] font-bold text-slate-600 block">
                    Scan with GPay, PhonePe, Paytm, BHIM
                  </span>

                  <div className="flex items-center justify-center gap-2">
                    <code className="text-xs font-black bg-white px-3 py-1.5 rounded-xl border border-slate-200 text-slate-900">
                      {SITE_CONFIG.org.bankDetails.upiId}
                    </code>
                    <button
                      onClick={handleCopyUpi}
                      className="inline-flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl transition-colors"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Verified Trust & Tax Credentials */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <span className="text-[11px] uppercase tracking-widest font-black text-rose-700 block mb-0.5">
                    Official Trust Credentials
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                    Umeed Ki Kiran Foundation (उम्मीद की किरण फाउंडेशन)
                  </h3>
                  <p className="text-xs text-slate-600 font-medium mt-1">
                    Registered Public Charitable Trust under Indian Trusts Act, 1882 in Varanasi.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="block text-slate-500 font-bold text-[11px]">Trust PAN Number:</span>
                    <span className="text-sm font-black text-slate-900">{SITE_CONFIG.org.pan}</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="block text-slate-500 font-bold text-[11px]">80G Tax Exemption:</span>
                    <span className="text-sm font-black text-rose-700">Eligible for 50% Tax Rebate</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="block text-slate-500 font-bold text-[11px]">Registered Office:</span>
                    <span className="text-xs font-black text-slate-900">{SITE_CONFIG.org.address}</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="block text-slate-500 font-bold text-[11px]">Helpline & WhatsApp:</span>
                    <span className="text-sm font-black text-slate-900">{SITE_CONFIG.org.phone}</span>
                  </div>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => openDonateModal(SITE_CONFIG.causePackages[0], 500)}
                    className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md transition-all"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>Donate Custom Amount</span>
                  </button>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-rose-600 px-3 py-2"
                  >
                    <span>Contact Trust Office</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
