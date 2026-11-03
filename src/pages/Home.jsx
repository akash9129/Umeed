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

  // Full-Width Cinematic Hero Slides with Vibrant Photography
  const heroSlides = [
    {
      id: 1,
      badge: "🎉 STARTING AT ₹500 • BASIC PLAN",
      title: "FOOD PACKETS (BASIC PLAN) — 20 MEALS",
      highlightTitle: "मात्र ₹500 में 20 बच्चों को भरपेट भोजन",
      subtitle: "20 Food Packets + Nutritious basic meals + Video wishes from children ♥ + Well-edited celebration video ♥",
      description: "Celebrate with 20 children in Varanasi with steaming nutritious meals, personalized banner, and custom video blessings.",
      image: "/images/food_packets.jpg",
      tag: "₹500 • 20 Meals",
      actionText: "Book Basic Plan (₹500)",
      actionPkg: SITE_CONFIG.celebrationPackages[0],
      statText: "20 Children Fed + Video Wishes"
    },
    {
      id: 2,
      badge: "🎂 BIRTHDAY SPECIAL • ₹1,050",
      title: "FOOD AND CAKE CELEBRATION",
      highlightTitle: "20 बच्चों के साथ केक कटिंग व भोजन",
      subtitle: "20 Food Packets + Delicious Fresh CAKE + Video + Wishes from children ♥",
      description: "Make birthdays unforgettable! Children cut cake in your name, sing birthday songs, and send their warm video blessings directly on WhatsApp.",
      image: "/images/restaurant_feast.jpg",
      tag: "₹1,050 • Cake & Food",
      actionText: "Book Food & Cake (₹1,050)",
      actionPkg: SITE_CONFIG.celebrationPackages[1],
      statText: "Cake Cutting + 20 Food Packets"
    },
    {
      id: 3,
      badge: "🎈 MINI PARTY • ₹1,500",
      title: "MINI PARTY FOR 30 CHILDREN",
      highlightTitle: "30 बच्चों के लिए स्वादिष्ट भोजन, केक व स्नैक्स",
      subtitle: "30 Food Packets + CAKE + Snacks + Video + Wishes ♥",
      description: "A joyful feast with 30 kids enjoying hot food packets, celebratory cake cutting, crispy snacks, and festive smiles.",
      image: "/images/children_group.jpg",
      tag: "₹1,500 • 30 Kids",
      actionText: "Book Mini Party (₹1,500)",
      actionPkg: SITE_CONFIG.celebrationPackages[2],
      statText: "30 Kids + Cake + Snacks"
    },
    {
      id: 4,
      badge: "👑 VIP GRAND PARTY • ₹4,500",
      title: "GRAND PARTY FEAST (70 CHILDREN)",
      highlightTitle: "70 बच्चों का भव्य उत्सव — भोजन, केक, कोल्डड्रिंक व बैनर",
      subtitle: "70 Food Packets + Water + CAKE + Snacks + Chocolate + COLD DRINK + BANNER + Video + Wishes ♥",
      description: "The ultimate celebration feast! 70 children celebrate with food packets, mineral water, large cake, chocolates, snacks, cold drinks, and a custom banner held by the kids.",
      image: "/images/restaurant_feast.jpg",
      tag: "₹4,500 • 70 Kids VIP",
      actionText: "Book Grand Party (₹4,500)",
      actionPkg: SITE_CONFIG.celebrationPackages[4],
      statText: "70 Kids + Cold Drink + Banner"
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
    { id: 'all', label: 'All 10 Seva Kits' },
    { id: 'education', label: '🎒 Child Education (₹50, ₹300, ₹1k)' },
    { id: 'meals', label: '🍲 Food & Feasts (₹25, ₹80, ₹10k, ₹20k)' },
    { id: 'animals', label: '🐾 Animals & Cows (₹20, ₹200)' },
    { id: 'healthcare', label: '🏥 Healthcare & Hygiene (₹80, ₹149)' },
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
          CHAPTER 1: POWERFUL SPLIT HERO (HIGH-CONTRAST VIBRANT RED ACCENTS)
          100% visible bold headline, real-time video guarantee, and interactive showcase
          ========================================================================= */}
      <section className="relative pt-6 pb-16 lg:pt-12 lg:pb-20 bg-gradient-to-b from-red-50/70 via-rose-50/30 to-white border-b border-red-100 overflow-hidden">
        
        {/* Soft creative ambient red & warm light orbs */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-200/25 rounded-full blur-3xl pointer-events-none -z-0"></div>
        <div className="absolute top-1/3 left-10 w-[400px] h-[400px] bg-rose-200/20 rounded-full blur-3xl pointer-events-none -z-0"></div>
        <div className="absolute -bottom-10 right-10 w-[300px] h-[300px] bg-amber-100/30 rounded-full blur-2xl pointer-events-none -z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Trust Notification Badge with Red Glow */}
          <div className="flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md border-2 border-red-200/90 text-red-950 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-md shadow-red-500/5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
              </span>
              <span className="font-extrabold text-red-600 tracking-wide uppercase text-[11px] sm:text-xs">Live On-Ground Seva</span>
              <span className="text-red-300">|</span>
              <span className="font-semibold text-slate-800">100% Guaranteed WhatsApp Video Proof by 8:00 PM</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* LEFT COLUMN: CRISP, COMPELLING HEADLINE & ACTIONS */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 bg-red-100/80 border border-red-200 text-red-800 text-xs uppercase tracking-widest font-black px-3.5 py-1 rounded-lg">
                  <Heart className="w-3.5 h-3.5 fill-red-600 text-red-600" />
                  <span>Varanasi's Verified Public Trust • PAN: {SITE_CONFIG.org.pan}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-slate-900 leading-[1.14] tracking-tight">
                  UMEED KI KIRAN <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-600 to-red-700">
                    SPREADING JOY & HOPE
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Celebrate your special day with underprivileged children in Varanasi! Choose from our <strong className="text-red-600 font-bold">5 Core Celebration Packages starting at ₹500</strong> with freshly cooked meals, cake cutting, personalized banner, and direct WhatsApp video proof.
                </p>
              </div>

              {/* 5 Core Package Pills in Red Accent Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
                <a href="#celebration-plans" className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-xs transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                  <span>1. Food Packets (₹500)</span>
                </a>
                <a href="#celebration-plans" className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-xs transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                  <span>2. Food & Cake (₹1,050)</span>
                </a>
                <a href="#celebration-plans" className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-xs transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                  <span>3. Mini Party (₹1,500)</span>
                </a>
                <a href="#celebration-plans" className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-xs transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                  <span>4. Special Party (₹2,500)</span>
                </a>
                <a href="#celebration-plans" className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-xs transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                  <span>5. Grand Party (₹4,500)</span>
                </a>
              </div>

              {/* 3 Trust Value Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left pt-1">
                <div className="bg-white p-3.5 rounded-2xl border-2 border-red-100 shadow-xs flex items-center gap-2.5 hover:border-red-300 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center text-red-600 flex-shrink-0">
                    <Video className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-black text-slate-900">Video Proof</span>
                    <span className="block text-[11px] text-red-600 font-bold">On WhatsApp</span>
                  </div>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border-2 border-red-100 shadow-xs flex items-center gap-2.5 hover:border-red-300 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center text-red-600 flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-black text-slate-900">80G Tax Benefit</span>
                    <span className="block text-[11px] text-slate-500 font-medium">50% Deduction</span>
                  </div>
                </div>

                <div className="col-span-2 sm:col-span-1 bg-white p-3.5 rounded-2xl border-2 border-red-100 shadow-xs flex items-center gap-2.5 hover:border-red-300 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center text-red-600 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-black text-slate-900">Varanasi, UP</span>
                    <span className="block text-[11px] text-slate-500 font-medium">Kamachha Trust</span>
                  </div>
                </div>
              </div>

              {/* Call to Actions in Vibrant Red */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#celebration-plans"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-700 text-white font-black text-sm sm:text-base px-8 py-4 rounded-2xl shadow-xl shadow-red-600/30 hover:shadow-2xl hover:shadow-red-600/40 transition-all duration-200 active:scale-95"
                >
                  <Gift className="w-5 h-5 text-white animate-pulse" />
                  <span>Choose Celebration Package (From ₹500)</span>
                </a>

                <a
                  href="#seva-catalog"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-red-50/60 text-slate-800 border-2 border-red-200 hover:border-red-400 font-bold text-sm sm:text-base px-6 py-3.5 rounded-2xl shadow-xs transition-all duration-200"
                >
                  <Heart className="w-5 h-5 text-red-600" />
                  <span>Individual Causes (From ₹20)</span>
                </a>
              </div>

              {/* Live Donor Social Trust Ribbon */}
              <div className="pt-2 flex items-center justify-center lg:justify-start gap-3 text-xs text-slate-500 font-medium">
                <div className="flex -space-x-2">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-600 text-white font-bold text-[10px] ring-2 ring-white">R</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-rose-600 text-white font-bold text-[10px] ring-2 ring-white">A</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-700 text-white font-bold text-[10px] ring-2 ring-white">V</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-800 text-white font-bold text-[10px] ring-2 ring-white">+</span>
                </div>
                <span>
                  <strong className="text-slate-900 font-bold">1,480+ generous donors</strong> supported this month
                </span>
                <span className="flex text-amber-500 text-xs">★★★★★</span>
              </div>

            </div>

            {/* RIGHT COLUMN: MODERN INTERACTIVE SHOWCASE CARD (RED ACCENTED) */}
            <div className="lg:col-span-6">
              <div className="relative bg-white rounded-3xl p-3 sm:p-5 shadow-2xl border-2 border-red-100 overflow-hidden">
                
                {/* 4 Quick Category Tabs for Instant Showcase Switch */}
                <div className="grid grid-cols-4 gap-1.5 mb-3 bg-red-50/60 p-1 rounded-2xl border border-red-100">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlide(idx)}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-black transition-all truncate text-center ${
                        currentSlide === idx
                          ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                          : 'text-slate-700 hover:text-red-700 hover:bg-white/70'
                      }`}
                    >
                      {idx === 0 ? '🍱 ₹500' : idx === 1 ? '🎂 ₹1,050' : idx === 2 ? '🎈 ₹1,500' : '👑 ₹4,500'}
                    </button>
                  ))}
                </div>

                {/* Photo Carousel Window */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 shadow-inner">
                  <img
                    src={activeSlideData.image}
                    alt={activeSlideData.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />

                  {/* Gradient Overlay for Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"></div>

                  {/* Top Floating Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-white/95 backdrop-blur-md text-slate-900 text-xs font-black px-3 py-1 rounded-full shadow-md">
                      {activeSlideData.badge}
                    </span>
                    <span className="bg-red-600 text-white text-xs font-black px-3.5 py-1 rounded-full shadow-lg shadow-red-600/40">
                      {activeSlideData.tag}
                    </span>
                  </div>

                  {/* Slide Content Over Photo */}
                  <div className="absolute bottom-3 left-3 right-3 text-white space-y-1.5 p-2">
                    <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
                      {activeSlideData.highlightTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium line-clamp-2">
                      {activeSlideData.subtitle}
                    </p>

                    <div className="pt-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs text-red-200 font-bold bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg">
                        <CheckCircle className="w-3.5 h-3.5 text-red-400" />
                        {activeSlideData.statText}
                      </span>

                      <button
                        onClick={() => handleInstantSponsor(activeSlideData.actionPkg)}
                        className="bg-red-600 hover:bg-red-700 text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-red-600/40 transition-all active:scale-95 flex items-center gap-1.5"
                      >
                        <Heart className="w-3.5 h-3.5 fill-white" />
                        <span>Sponsor Now</span>
                      </button>
                    </div>
                  </div>

                  {/* Prev / Next Arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-90"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-90"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Thumbnails Navigation Row with Red Active Border */}
                <div className="grid grid-cols-4 gap-2 pt-3">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlide(idx)}
                      className={`relative rounded-xl overflow-hidden aspect-[16/10] border-2 transition-all ${
                        currentSlide === idx 
                          ? 'border-red-600 ring-2 ring-red-500/40 scale-95 shadow-md' 
                          : 'border-transparent opacity-60 hover:opacity-90'
                      }`}
                    >
                      <img src={slide.image} alt={slide.badge} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/30"></div>
                      <span className="absolute bottom-1 left-1 right-1 text-[9px] font-black text-white truncate text-center">
                        {slide.tag}
                      </span>
                    </button>
                  ))}
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          CHAPTER 2: VIBRANT RED SECTION 2 — 3-STEP TRANSPARENCY & POPULAR CELEBRATION PLANS
          FEATURED AT TOP STARTING FROM ₹500 (As per Umeed Foundation standard practice!)
          ========================================================================= */}
      <section id="celebration-plans" className="py-14 sm:py-20 bg-white border-b border-red-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* =====================================================================
              TIER 1: 3-STEP TRANSPARENCY PROCESS (IHSKAS STYLE)
              ===================================================================== */}
          <div className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-3.5 py-1 rounded-full shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-red-600" />
                <span>100% Transparent Seva Promise</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                From Your Heart to Their Smile in 3 Steps
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Experience full accountability — see your donation turn into smiles with guaranteed video proof on WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              
              {/* Step 1 */}
              <div className="relative bg-gradient-to-b from-red-50/40 to-white rounded-3xl p-6 sm:p-7 border-2 border-red-100 hover:border-red-400 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-black text-lg shadow-md shadow-red-600/30 group-hover:scale-110 transition-transform">
                    <Heart className="w-6 h-6 fill-white" />
                  </div>
                  <span className="text-2xl font-black text-red-600/30 group-hover:text-red-600/50 transition-colors">01</span>
                </div>
                <h3 className="text-lg font-black text-slate-900 group-hover:text-red-600 transition-colors">
                  1. Choose an On-Ground Cause
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2 leading-relaxed">
                  Select from our popular celebration packages starting at ₹500 or individual seva kits from ₹20.
                </p>
                <div className="mt-4 pt-3 border-t border-red-100/60 flex items-center gap-1 text-[11px] font-bold text-red-600">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Plans starting from ₹500</span>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative bg-gradient-to-b from-red-50/40 to-white rounded-3xl p-6 sm:p-7 border-2 border-red-100 hover:border-red-400 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-black text-lg shadow-md shadow-red-600/30 group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black text-red-600/30 group-hover:text-red-600/50 transition-colors">02</span>
                </div>
                <h3 className="text-lg font-black text-slate-900 group-hover:text-red-600 transition-colors">
                  2. Add Name & Video Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2 leading-relaxed">
                  Dedicate in honor of a birthday, anniversary, or in loving memory. We print your personalized banner held by the kids.
                </p>
                <div className="mt-4 pt-3 border-t border-red-100/60 flex items-center gap-1 text-[11px] font-bold text-red-600">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Custom banner included</span>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative bg-gradient-to-b from-red-50/40 to-white rounded-3xl p-6 sm:p-7 border-2 border-red-100 hover:border-red-400 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-black text-lg shadow-md shadow-red-600/30 group-hover:scale-110 transition-transform">
                    <Video className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black text-red-600/30 group-hover:text-red-600/50 transition-colors">03</span>
                </div>
                <h3 className="text-lg font-black text-slate-900 group-hover:text-red-600 transition-colors">
                  3. Receive Video on WhatsApp
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2 leading-relaxed">
                  By 8:00 PM on the distribution date, receive high-resolution photos and video proof showing real beneficiaries.
                </p>
                <div className="mt-4 pt-3 border-t border-red-100/60 flex items-center gap-1 text-[11px] font-bold text-red-600">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Guaranteed by 8:00 PM</span>
                </div>
              </div>

            </div>
          </div>

          {/* =====================================================================
              TIER 2: THE 5 MAIN CELEBRATION PACKAGES (STARTING AT ₹500 TO ₹4,500)
              "UMEED KI KIRAN FOUNDATION — SPREADING JOY & HOPE"
              ===================================================================== */}
          <div className="space-y-8 pt-2">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs uppercase tracking-widest font-black text-red-700 bg-red-100 px-4 py-1.5 rounded-full inline-block shadow-xs">
                ♥ CELEBRATE WITH US & BRIGHTEN LIVES! ♥
              </span>
              <h3 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
                5 Main Celebration Packages
              </h3>
              <p className="text-sm sm:text-base text-slate-600 font-medium">
                Our core signature packages starting from <strong className="text-red-600 font-bold">₹500</strong>. Celebrate birthdays, anniversaries, or distribute meals with full video proof on WhatsApp!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {SITE_CONFIG.celebrationPackages.map((cpkg) => (
                <div 
                  key={cpkg.id}
                  className={`bg-white rounded-3xl border-2 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 relative group ${
                    cpkg.popular ? 'border-red-500 ring-4 ring-red-500/20' : 'border-slate-200 hover:border-red-400'
                  }`}
                >
                  {/* Top Popular Strip */}
                  {cpkg.popular && (
                    <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white text-[11px] font-black uppercase tracking-widest py-1.5 text-center shadow-xs">
                      ★ MOST POPULAR CELEBRATION ★
                    </div>
                  )}

                  <div>
                    {/* Visual Card Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img 
                        src={cpkg.imageUrl} 
                        alt={cpkg.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      
                      {/* Floating Top Tag */}
                      <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-900 text-xs font-black px-3 py-1 rounded-full shadow-md">
                        {cpkg.tag}
                      </span>
                      <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
                        {cpkg.packetsCount} Meals
                      </span>

                      {/* Bottom Banner on Image */}
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-[11px] font-bold text-red-300 uppercase block tracking-wider">
                          Package #{cpkg.number}
                        </span>
                        <h4 className="text-xl font-black text-white leading-tight">
                          {cpkg.title}
                        </h4>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
                        <div>
                          <span className="text-3xl font-black text-red-600 leading-none">
                            ₹{cpkg.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-slate-500 font-bold block mt-0.5">
                            All-Inclusive Package
                          </span>
                        </div>
                        <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                          Video Proof Included
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {cpkg.headline}
                      </p>

                      {/* Inclusions List */}
                      <div className="bg-red-50/60 rounded-2xl p-4 border border-red-100 space-y-2">
                        <span className="text-[11px] font-black uppercase text-red-900 block tracking-wider">
                          What's Included:
                        </span>
                        <ul className="space-y-1.5">
                          {cpkg.inclusions.map((inc, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs font-bold text-slate-800">
                              <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 mt-2 space-y-2.5">
                    <button
                      onClick={() => openDonateModal(cpkg, cpkg.price)}
                      className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-black text-xs sm:text-sm py-4 rounded-2xl shadow-lg shadow-red-600/30 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Gift className="w-4 h-4 text-white" />
                      <span>Book {cpkg.title} (₹{cpkg.price.toLocaleString('en-IN')})</span>
                    </button>

                    <button
                      onClick={() => addToBasket(cpkg.id, 1)}
                      className="w-full bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 hover:border-slate-300 font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-slate-500" />
                      <span>Add to Seva Basket</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Link to other Seva Kits below */}
            <div className="text-center pt-4">
              <a
                href="#seva-catalog"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-slate-700 hover:text-red-600 bg-slate-100 hover:bg-red-50 border border-slate-200 px-6 py-3 rounded-full transition-all"
              >
                <span>Looking for Individual Kits (₹20 Dog Food, ₹50 Study Kit, ₹80 Thali)? View Below</span>
                <ArrowRight className="w-4 h-4 text-red-600" />
              </a>
            </div>

          </div>

          {/* =====================================================================
              TIER 3: INTERACTIVE SEVA IMPACT CALCULATOR (LUXURY RED THEME)
              ===================================================================== */}
          <div className="bg-gradient-to-br from-red-600 via-rose-600 to-red-700 rounded-3xl p-6 sm:p-10 shadow-2xl text-white relative overflow-hidden">
            
            {/* Ambient Background Circles */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/15 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10 space-y-8">
              
              <div className="max-w-3xl mx-auto text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-red-950 bg-white/95 px-3.5 py-1 rounded-full shadow-md">
                  <Zap className="w-3.5 h-3.5 text-red-600 fill-red-600" />
                  <span>Real-Time Impact Simulator</span>
                </span>
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  Calculate Your On-Ground Impact in Varanasi
                </h3>
                <p className="text-xs sm:text-sm text-red-100 font-medium">
                  Select or slide an amount below to see the exact relief delivered with your contribution.
                </p>
              </div>

              {/* Amount Quick-Pick Pills in White / Translucent */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {[100, 250, 500, 1000, 2500, 5000, 10000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setCalcAmount(amt)}
                    className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all ${
                      calcAmount === amt
                        ? 'bg-white text-red-600 shadow-xl scale-105'
                        : 'bg-black/20 text-white hover:bg-white/20 border border-white/20'
                    }`}
                  >
                    ₹{amt.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>

              {/* Calculated Impact Cards Grid (Crisp White Floating Cards) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
                
                <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-lg space-y-1 text-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-red-600 block">
                    {Math.floor(calcAmount / 50)} Kits
                  </span>
                  <span className="text-xs font-bold text-slate-900 block">🎒 Education Kits</span>
                  <span className="text-[11px] text-slate-500 block font-medium">Notebooks & stationery</span>
                </div>

                <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-lg space-y-1 text-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-red-600 block">
                    {Math.floor(calcAmount / 80)} Thalis
                  </span>
                  <span className="text-xs font-bold text-slate-900 block">🍲 Wholesome Meals</span>
                  <span className="text-[11px] text-slate-500 block font-medium">Hot food for hospital/elders</span>
                </div>

                <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-lg space-y-1 text-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-red-600 block">
                    {Math.floor(calcAmount / 20)} Dogs
                  </span>
                  <span className="text-xs font-bold text-slate-900 block">🐾 Street Dogs Fed</span>
                  <span className="text-[11px] text-slate-500 block font-medium">Nutritious dog food</span>
                </div>

                <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-lg space-y-1 text-slate-800">
                  <span className="text-2xl sm:text-3xl font-black text-red-600 block">
                    {(calcAmount / 200).toFixed(1)} Cows
                  </span>
                  <span className="text-xs font-bold text-slate-900 block">🌾 Gau Seva Fodder</span>
                  <span className="text-[11px] text-slate-500 block font-medium">Fresh green grass & feed</span>
                </div>

              </div>

              {/* Tax & Action Row */}
              <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/20">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="block text-xs font-black text-white">50% Tax Exemption Under Section 80G</span>
                    <span className="block text-[11px] text-red-100">Eligible for instant digital receipt on PAN {SITE_CONFIG.org.pan}</span>
                  </div>
                </div>

                <button
                  onClick={() => openDonateModal(SITE_CONFIG.causePackages[0], calcAmount)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-red-50 text-red-600 font-black text-sm px-8 py-3.5 rounded-xl shadow-xl transition-all duration-200 active:scale-95"
                >
                  <Heart className="w-4 h-4 fill-red-600" />
                  <span>Sponsor ₹{calcAmount.toLocaleString('en-IN')} with Video Proof</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          KEY IMPACT METRICS BAR (CLEAN, MINIMALIST STATS)
          ========================================================================= */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            
            <div className="p-3">
              <span className="block text-3xl sm:text-4xl font-black text-slate-900">1,200+</span>
              <span className="text-xs sm:text-sm font-bold text-slate-600 mt-1 block">Children's Study Kits</span>
              <span className="text-[11px] text-rose-600 font-semibold">Notebooks & stationery</span>
            </div>

            <div className="p-3 border-l border-slate-100">
              <span className="block text-3xl sm:text-4xl font-black text-rose-600">50,000+</span>
              <span className="text-xs sm:text-sm font-bold text-slate-600 mt-1 block">Fresh Thali Meals</span>
              <span className="text-[11px] text-slate-500 font-semibold">Served at Ghats & Slums</span>
            </div>

            <div className="p-3 border-l border-slate-100">
              <span className="block text-3xl sm:text-4xl font-black text-slate-900">8,500+</span>
              <span className="text-xs sm:text-sm font-bold text-slate-600 mt-1 block">Street Dogs & Cows Fed</span>
              <span className="text-[11px] text-amber-600 font-semibold">Daily animal care drive</span>
            </div>

            <div className="p-3 border-l border-slate-100">
              <span className="block text-3xl sm:text-4xl font-black text-rose-600">100%</span>
              <span className="text-xs sm:text-sm font-bold text-slate-600 mt-1 block">Video Proof Guarantee</span>
              <span className="text-[11px] text-slate-500 font-semibold">Direct to WhatsApp by 8 PM</span>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          CHAPTER 3: INDIVIDUAL SEVA KITS (OTHERS SECTION)
          Exact Pricing, Exact Inclusions, Quantity Steppers, and Instant Sponsor
          ========================================================================= */}
      <section id="seva-catalog" className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="inline-block text-xs uppercase tracking-widest font-extrabold text-red-700 bg-red-100 px-3.5 py-1 rounded-full">
              Individual Seva Kits (Others)
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Individual Cause Sponsorships (From ₹20)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Want to support specific causes directly? Sponsor child education kits, stray animal food, warm hospital meals, or medical kits with direct WhatsApp proof.
            </p>
          </div>

          {/* Category Filter Pills in Red Accent */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-150 ${
                  activeCategory === cat.id
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-600/25'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* 10 Seva Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Card Photo Window */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img 
                        src={pkg.imageUrl} 
                        alt={pkg.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <span className="bg-white/95 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                          {pkg.category}
                        </span>
                        <span className="bg-rose-600 text-white text-xs font-black px-3.5 py-1 rounded-full shadow-md">
                          {isFeast ? (homeFeastPlan === 'normal' ? '₹10,000 (25 Kids)' : '₹20,000 (60 Kids)') : `₹${pkg.unitPrice} ${pkg.unitLabel ? `/${pkg.unitLabel.replace('per ', '')}` : ''}`}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 space-y-4">
                      
                      {/* Title & Headline */}
                      <div>
                        <span className="text-xs font-bold text-slate-400 block mb-0.5 uppercase tracking-wider">
                          Cause #{pkg.number}
                        </span>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-rose-600 transition-colors">
                          {pkg.unitTitle}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
                          {pkg.headline}
                        </p>
                      </div>

                      {/* If Restaurant Feast: Plan Switcher */}
                      {isFeast && (
                        <div className="bg-rose-50/70 rounded-2xl p-3 border border-rose-200 space-y-2">
                          <span className="text-[11px] font-black uppercase text-rose-900 block">
                            Choose Celebration Plan:
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setHomeFeastPlan('normal')}
                              className={`py-2 px-2.5 rounded-xl text-xs font-bold text-center transition-all ${
                                homeFeastPlan === 'normal'
                                  ? 'bg-rose-600 text-white shadow-sm'
                                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-rose-100'
                              }`}
                            >
                              25 Kids (₹10,000)
                            </button>
                            <button
                              type="button"
                              onClick={() => setHomeFeastPlan('grand')}
                              className={`py-2 px-2.5 rounded-xl text-xs font-bold text-center transition-all ${
                                homeFeastPlan === 'grand'
                                  ? 'bg-rose-600 text-white shadow-sm'
                                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-rose-100'
                              }`}
                            >
                              60 Kids (₹20,000)
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Inclusions Checklist */}
                      <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100 space-y-1.5">
                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">
                          What is Included in each kit:
                        </span>
                        <ul className="space-y-1">
                          {pkg.inclusions.slice(0, 4).map((inc, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5 text-rose-600 flex-shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{inc}</span>
                            </li>
                          ))}
                          {pkg.inclusions.length > 4 && (
                            <li className="text-[11px] font-bold text-rose-600 pl-5">
                              + {pkg.inclusions.length - 4} more items included
                            </li>
                          )}
                        </ul>
                      </div>

                    </div>
                  </div>

                  {/* Card Interactive Footer (Quantity & Actions) */}
                  <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 mt-2 space-y-3">
                    
                    {/* Quantity Stepper (for items 1 to 7, 9, 10) */}
                    {!isFeast && (
                      <div className="flex items-center justify-between pt-3">
                        <span className="text-xs font-bold text-slate-600">
                          Choose Quantity:
                        </span>

                        <div className="inline-flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1 gap-2">
                          <button
                            type="button"
                            onClick={() => updateBasketQty(pkg.id, Math.max(1, currentQty - 1))}
                            className="w-7 h-7 rounded-lg bg-white hover:bg-slate-200 text-slate-700 font-black flex items-center justify-center transition-colors shadow-xs active:scale-95"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-black text-slate-900">
                            {currentQty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateBasketQty(pkg.id, currentQty + 1)}
                            className="w-7 h-7 rounded-lg bg-white hover:bg-slate-200 text-slate-700 font-black flex items-center justify-center transition-colors shadow-xs active:scale-95"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons in Red */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={() => addToBasket(pkg.id, currentQty)}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2.5 px-3 rounded-xl transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Basket</span>
                      </button>

                      <button
                        onClick={() => handleInstantSponsor(pkg)}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-md shadow-rose-600/20 transition-all active:scale-95"
                      >
                        <Heart className="w-3.5 h-3.5 fill-white" />
                        <span>Sponsor ₹{subtotal.toLocaleString('en-IN')}</span>
                      </button>
                    </div>

                    {/* WhatsApp Guarantee tag */}
                    <div className="text-center pt-1">
                      <span className="text-[11px] font-semibold text-slate-500 inline-flex items-center gap-1">
                        <Check className="w-3 h-3 text-rose-600" />
                        WhatsApp Video & Photo Proof Guaranteed
                      </span>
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
          Givea-style feature section for Birthday / Anniversary Feasts
          ========================================================================= */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 rounded-3xl sm:rounded-[36px] text-white p-6 sm:p-10 lg:p-14 overflow-hidden relative shadow-2xl">
            
            {/* Background lighting accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Content Column */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="inline-flex items-center gap-2 bg-rose-500/20 border border-rose-400/40 text-rose-300 px-4 py-1.5 rounded-full text-xs font-bold">
                  <Gift className="w-3.5 h-3.5 text-rose-400" />
                  <span>Exclusive Milestone Sponsorship</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                  अपना जन्मदिन या सालगिरह <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-300 to-yellow-300">
                    25 से 60 बच्चों के साथ मनाएं
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                  Don't just celebrate—create unforgettable smiles. We organize a complete restaurant-prepared feast with cake cutting, personal name banner, and live celebration video directly from Varanasi to your WhatsApp.
                </p>

                {/* Inclusion points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-slate-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Restaurant-prepared hot meals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Personalized Banner with Your Name</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Children's blessings & cake cutting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Full HD Video delivered on WhatsApp</span>
                  </div>
                </div>

                {/* Plan Selection Buttons in Red */}
                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    onClick={() => openDonateModal({
                      ...SITE_CONFIG.causePackages[7],
                      unitTitle: "Restaurant Feast — Normal Plan (25 Children)",
                      unitPrice: 10000
                    }, 10000)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black text-sm px-7 py-3.5 rounded-2xl shadow-lg transition-all active:scale-95"
                  >
                    <span>Sponsor Normal Plan (₹10,000 / 25 Kids)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => openDonateModal({
                      ...SITE_CONFIG.causePackages[7],
                      unitTitle: "Restaurant Feast — Grand Plan (60 Children)",
                      unitPrice: 20000
                    }, 20000)}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-black text-sm px-7 py-3.5 rounded-2xl backdrop-blur-md transition-all active:scale-95"
                  >
                    <span>Sponsor Grand Plan (₹20,000 / 60 Kids)</span>
                  </button>
                </div>

              </div>

              {/* Right Visual Image */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
                  <img
                    src="/images/restaurant_feast.jpg"
                    alt="Children eating feast meal"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
                    <div className="text-white">
                      <span className="text-xs font-bold text-rose-300 uppercase tracking-widest block">
                        Live Proof Guarantee
                      </span>
                      <p className="text-sm font-bold mt-0.5">
                        Guaranteed video proof sent directly to your phone within 24 hours of meal distribution.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          CHAPTER 5: HOW IT WORKS (GIVEA 4-STEP TRANSPARENCY TIMELINE)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-rose-700 bg-rose-100 px-3 py-1 rounded-full">
              Frictionless & 100% Transparent
            </span>
            <h2 className="text-3xl font-black text-slate-900">
              How Your Seva Reaches Ground in 4 Steps
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              We make giving as simple, transparent, and joyful as ordering on your favorite app.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3 relative hover:shadow-md transition-shadow">
              <span className="w-10 h-10 rounded-2xl bg-rose-600 text-white font-black text-lg flex items-center justify-center">
                1
              </span>
              <h3 className="text-base font-black text-slate-900">1. Choose Seva Kit</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Select any of our 10 verified causes starting from just ₹20. Adjust quantity or add multiple causes to your basket.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3 relative hover:shadow-md transition-shadow">
              <span className="w-10 h-10 rounded-2xl bg-slate-900 text-white font-black text-lg flex items-center justify-center">
                2
              </span>
              <h3 className="text-base font-black text-slate-900">2. Add Name / Wishes</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Personalize your sponsorship with your name, family member's photo, or custom prayer message for the banner.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3 relative hover:shadow-md transition-shadow">
              <span className="w-10 h-10 rounded-2xl bg-rose-600 text-white font-black text-lg flex items-center justify-center">
                3
              </span>
              <h3 className="text-base font-black text-slate-900">3. Quick UPI Payment</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Scan UPI QR or pay via GPay, PhonePe, Paytm with ₹0 platform fee. Instant 80G tax receipt is generated.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3 relative hover:shadow-md transition-shadow">
              <span className="w-10 h-10 rounded-2xl bg-amber-500 text-white font-black text-lg flex items-center justify-center">
                4
              </span>
              <h3 className="text-base font-black text-slate-900">4. Video Proof by 8 PM</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Our local Varanasi team executes distribution on-ground and sends personalized video & photo proof directly to your WhatsApp!
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          CHAPTER 6: DIRECT UPI PAYMENT & 80G TAX EXEMPTION DETAILS
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Instant UPI QR Code */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-200 text-center shadow-xs">
                <div className="w-56 h-56 bg-white p-3 rounded-2xl shadow-sm border border-slate-200 mb-4 flex items-center justify-center">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${SITE_CONFIG.org.bankDetails.upiId}%26pn=Umeed%20Ki%20Kiran%20Foundation%26cu=INR`}
                    alt="UPI QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="space-y-2 w-full">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full">
                    <span>Scan with GPay, PhonePe, Paytm, BHIM</span>
                  </div>

                  <div className="flex items-center justify-center gap-2 pt-1">
                    <code className="text-xs sm:text-sm font-black bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-slate-900">
                      {SITE_CONFIG.org.bankDetails.upiId}
                    </code>
                    <button
                      onClick={handleCopyUpi}
                      className="inline-flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition-colors"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Verified Trust & Tax Credentials */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="text-xs uppercase tracking-widest font-black text-rose-700 block mb-1">
                    Official Trust Credentials
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                    Umeed Ki Kiran Foundation (उम्मीद की किरण फाउंडेशन)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                    Registered Public Charitable Trust established under Indian Trusts Act, 1882 in Varanasi.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <span className="block text-slate-500 font-bold">Trust PAN Number:</span>
                    <span className="text-sm font-black text-slate-900">{SITE_CONFIG.org.pan}</span>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <span className="block text-slate-500 font-bold">Registered Office:</span>
                    <span className="text-sm font-black text-slate-900">{SITE_CONFIG.org.address}</span>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <span className="block text-slate-500 font-bold">80G Tax Exemption:</span>
                    <span className="text-sm font-black text-rose-700">Eligible for 50% Tax Rebate</span>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                    <span className="block text-slate-500 font-bold">Helpline & WhatsApp:</span>
                    <span className="text-sm font-black text-slate-900">{SITE_CONFIG.org.phone}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => openDonateModal(SITE_CONFIG.causePackages[0], 500)}
                    className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-all"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>Donate with Custom Amount</span>
                  </button>

                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 px-4 py-3"
                  >
                    <span>Read Trust Story & History</span>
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
