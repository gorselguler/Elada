import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck, Heart, Sparkles, Send } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-100">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tight text-slate-900">
                Elada
              </span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              The circular peer-to-peer solidarity and micro-funding platform. Bridging bold ideas and urgent needs with genuine human generosity, direct chat, and transparent trust metrics.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Verified Non-Profit Compatible
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/explore" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Explore Campaigns
                </Link>
              </li>
              <li>
                <a href="#dual-engine" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Ideas & Ventures
                </a>
              </li>
              <li>
                <a href="#dual-engine" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Critical Needs & Relief
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  How Circular Giving Works
                </a>
              </li>
              <li>
                <Link to="/register" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Start an Initiative
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Safety & Trust
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#community" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Solidarity Score Engine
                </a>
              </li>
              <li>
                <a href="#community" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Identity Verification (KYC)
                </a>
              </li>
              <li>
                <a href="#community" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Direct P2P Escrow
                </a>
              </li>
              <li>
                <a href="#community" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Community Guidelines
                </a>
              </li>
              <li>
                <Link to="/explore" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Transparency Logs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Legal & Community
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Privacy Policy & GDPR
                </Link>
              </li>
              <li>
                <Link to="/" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  Security Disclosures
                </Link>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  X / Twitter
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-emerald-700 transition-colors">
                  LinkedIn Community
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <span>© 2026 Elada Solidarity Network. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for interconnected human empowerment.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
