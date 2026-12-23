import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Lock, 
  Video, 
  FileText, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { SITE_CONFIG } from '../lib/config';

export default function Footer() {
  return (
    <footer className="bg-[#FAF7F2] text-slate-700 border-t border-amber-200/60 pt-8 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* =========================================================================
            PRE-FOOTER: "GIVE A MEAL TODAY" BANNER (COMPACT & CRISP)
            ========================================================================= */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-0.5 text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              Give a meal today
            </h3>
            <p className="text-xs text-slate-600 font-medium">
              ₹25 feeds a child with guaranteed photo & video proof on WhatsApp.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2.5 flex-shrink-0 w-full sm:w-auto">
            <Link
              to="/causes"
              className="flex-1 sm:flex-initial text-center bg-rose-600 hover:bg-rose-700 text-white font-black text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-sm transition-all active:scale-95"
            >
              Donate now
            </Link>

            <Link
              to="/checkout"
              className="flex-1 sm:flex-initial text-center bg-white hover:bg-slate-50 text-rose-600 border border-rose-300 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all"
            >
              Customise Cart
            </Link>
          </div>
        </div>

        {/* =========================================================================
            MAIN COLUMNS (COMPACT ON MOBILE - NO EXCESS WHITESPACE)
            ========================================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pt-2 pb-5 border-b border-amber-200/60">
          
          {/* Col 1: Organization Brand & Trust Badges (Full width on mobile, Span 4 on lg) */}
          <div className="col-span-2 lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div 
                className="w-11 h-11 rounded-full overflow-hidden border-2 border-rose-500 shadow-xs bg-white flex-shrink-0"
                style={{ width: '44px', height: '44px', minWidth: '44px', minHeight: '44px' }}
              >
                <img 
                  src="/logo.jpg" 
                  alt="Umeed Ki Kiran Foundation Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h4 className="font-black text-slate-900 text-sm sm:text-base tracking-tight leading-tight">
                  UMEED KI KIRAN
                </h4>
                <p className="text-[10px] font-black text-rose-600 tracking-widest uppercase">
                  FOUNDATION (TRUST)
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Transparent giving in Varanasi. Every donation reaches those in need with photo & video proof on WhatsApp.
            </p>

            {/* 4 Trust Badges Chips */}
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold text-slate-700">
              <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                <span>12A registered</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                <FileText className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                <span>80G tax benefit</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                <Lock className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                <span>Secure payments</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                <Video className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                <span>Video proof</span>
              </div>
            </div>
          </div>

          {/* Col 2: EXPLORE (1 col on mobile, Span 2 on lg) */}
          <div className="col-span-1 lg:col-span-2 space-y-2">
            <h5 className="text-slate-900 font-extrabold text-[11px] uppercase tracking-wider">
              EXPLORE
            </h5>
            <ul className="space-y-1.5 text-xs font-medium text-slate-600">
              <li>
                <Link to="/about" className="hover:text-rose-600 transition-colors block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/causes" className="hover:text-rose-600 transition-colors block">
                  Explore 10 Causes
                </Link>
              </li>
              <li>
                <Link to="/celebrate" className="hover:text-rose-600 transition-colors block text-rose-700 font-bold">
                  Celebrate With Kids
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-rose-600 transition-colors block">
                  Seva Cart & Addons
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: SUPPORT (1 col on mobile, Span 3 on lg) */}
          <div className="col-span-1 lg:col-span-3 space-y-2">
            <h5 className="text-slate-900 font-extrabold text-[11px] uppercase tracking-wider">
              SUPPORT & TRUST
            </h5>
            <ul className="space-y-1.5 text-xs font-medium text-slate-600">
              <li>
                <Link to="/checkout" className="hover:text-rose-600 transition-colors block">
                  Customise Banner
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-rose-600 transition-colors block">
                  80G Tax Benefit
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-rose-600 transition-colors block font-semibold text-slate-800">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-rose-600 transition-colors block">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: GET IN TOUCH (Full width on mobile, Span 3 on lg) */}
          <div className="col-span-2 lg:col-span-3 space-y-2.5">
            <h5 className="text-slate-900 font-extrabold text-[11px] uppercase tracking-wider">
              GET IN TOUCH
            </h5>

            <div className="space-y-1.5 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                <a href={`tel:${SITE_CONFIG.org.phone}`} className="hover:text-rose-600 font-bold text-slate-800">
                  {SITE_CONFIG.org.phone}
                </a>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 ml-1">
                  UPI: {SITE_CONFIG.org.bankDetails.upiId}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                <a href={`mailto:${SITE_CONFIG.org.email}`} className="hover:text-rose-600 truncate">
                  {SITE_CONFIG.org.email}
                </a>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {SITE_CONFIG.org.address}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <a
                href={`https://wa.me/${SITE_CONFIG.org.whatsapp}?text=Namaste%2C%20I%20want%20to%20connect%20with%20Umeed%20Foundation`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3.5 rounded-xl transition-all shadow-xs"
              >
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <div className="flex items-center gap-1.5">
                <a href={SITE_CONFIG.social.facebook} target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-rose-600 text-[11px] font-bold">
                  f
                </a>
                <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-rose-600 text-[11px] font-bold">
                  ig
                </a>
                <a href={SITE_CONFIG.social.youtube} target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-rose-600 text-[11px] font-bold">
                  yt
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Compliance + Bottom copyright line */}
        <div className="space-y-2 text-center text-[11px] text-slate-500 font-medium">
          <p>
            Regd. under Income Tax Act, 1961 • 12A: UP/2025/12A • 80G PAN: <strong className="text-slate-700 font-mono">{SITE_CONFIG.org.pan}</strong>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <p>© 2024-2026 {SITE_CONFIG.org.name} (Trust). All rights reserved.</p>
            <div className="flex items-center gap-3">
              <Link to="/about" className="hover:text-slate-800">Privacy</Link>
              <span>•</span>
              <Link to="/about" className="hover:text-slate-800">Terms</Link>
              <span>•</span>
              <Link to="/refund-policy" className="hover:text-slate-800 font-bold text-slate-700">Refunds</Link>
              <span>•</span>
              <Link to="/contact" className="hover:text-slate-800">Contact</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
