import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck, Sparkles, Heart } from 'lucide-react';

function PublicFooter() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/30">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Elada
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Elada redefines crowdfunding as a circular mutual-aid network. Direct peer-to-peer micro-backing for innovative ideas and acute community needs.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-emerald-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Zero Intermediary Fees
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                100% Direct P2P
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/register" className="hover:text-emerald-400 transition-colors">Start a Campaign</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-emerald-400 transition-colors">Fund an Idea</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-emerald-400 transition-colors">Immediate Aid</Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How Circular Giving Works</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Community & Trust</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition-colors">Member Sign In</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-emerald-400 transition-colors">Join Solidarity Circle</Link>
              </li>
              <li>
                <a href="#metrics" className="hover:text-emerald-400 transition-colors">Live Impact Transparency</a>
              </li>
              <li>
                <span className="text-slate-500 cursor-not-allowed">Terms of Solidarity</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Elada Solidarity Network. Built for radical community transparency.</p>
          <div className="flex items-center gap-2">
            <span>Powered by Human Empathy</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default PublicFooter;
