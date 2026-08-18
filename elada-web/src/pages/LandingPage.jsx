import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartHandshake, Sparkles, ArrowRight, ShieldCheck, 
  Lightbulb, Heart, MessageSquare, Send, CheckCircle2, 
  TrendingUp, Users, DollarSign, Gift, ChevronRight, 
  Zap, Globe, Award 
} from 'lucide-react';
import PublicFooter from '../components/PublicFooter';

function LandingPage() {
  const [activeChatDemo, setActiveChatDemo] = useState(0);

  const chatMessages = [
    { sender: 'donor', name: 'Zeynep K.', text: 'Hi Deniz! I loved your open-source agriculture sensor project. Just sent €100 micro-grant!', time: '14:23' },
    { sender: 'creator', name: 'Deniz A.', text: 'Thank you so much Zeynep! That covers our prototype circuit boards for the village trial.', time: '14:25' },
    { sender: 'system', text: '✨ Zeynep earned +10 Solidarity Points for this direct backing.', time: '14:25' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-11 h-11 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/30 group-hover:scale-105 group-hover:bg-emerald-700 transition-all">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white"></span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-slate-900 leading-none">
                  Elada
                </span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-0.5">
                  Peer-to-Peer Solidarity
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
              <a href="#showcase" className="hover:text-emerald-600 transition-colors">Showcase</a>
              <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">How Circular Giving Works</a>
              <a href="#metrics" className="hover:text-emerald-600 transition-colors">Impact Transparency</a>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-emerald-700 hover:bg-slate-100/80 rounded-full transition-all"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-full text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-md shadow-emerald-600/20 hover:shadow-lg hover:shadow-emerald-600/30 transition-all flex items-center gap-2"
              >
                <span>Join Solidarity</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-50 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs sm:text-sm font-extrabold mb-8 shadow-xs hover:bg-emerald-100/70 transition-colors cursor-default">
            <Sparkles className="w-4 h-4 text-emerald-600 fill-emerald-600" />
            <span>Direct Peer-to-Peer Solidarity & Micro-Funding</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 max-w-5xl mx-auto leading-[1.08] mb-6">
            Where bold ideas and urgent needs find <span className="text-emerald-600 underline decoration-emerald-300 decoration-wavy decoration-2">instant human support</span>.
          </h1>

          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10 font-medium">
            No middleman cuts, no rigid boundaries. On Elada, anyone can fund, ask for aid, or mentor from a single unified profile with zero platform fees.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2.5 text-base"
            >
              <span>Explore Active Campaigns</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-95 transition-all text-base shadow-xs"
            >
              How It Works
            </a>
          </div>

          <div id="metrics" className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 p-6 sm:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
              <div className="pt-4 sm:pt-0 sm:px-4">
                <div className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">$150,000+</div>
                <div className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">Transferred Directly</div>
              </div>
              <div className="pt-4 sm:pt-0 sm:px-4">
                <div className="text-2xl sm:text-4xl font-black text-emerald-600 tracking-tight">5,400+</div>
                <div className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">Acts of Kindness</div>
              </div>
              <div className="pt-4 sm:pt-0 sm:px-4">
                <div className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">100%</div>
                <div className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">Direct Peer-to-Peer</div>
              </div>
              <div className="pt-4 sm:pt-0 sm:px-4">
                <div className="text-2xl sm:text-4xl font-black text-emerald-600 tracking-tight">0%</div>
                <div className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">Hidden Platform Fees</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="showcase" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Platform Capabilities
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mt-4 mb-4">
            A Dual Engine for Ideas & Urgent Relief
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Unlike traditional platforms that segregate charity from entrepreneurship, Elada brings both under one radical transparency framework.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-lg shadow-slate-900/5 flex flex-col justify-between group hover:border-emerald-300 transition-all">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-emerald-700" />
                  Student & Startup Ideas
                </span>
                <span className="text-xs font-bold text-slate-400">Micro-Grants</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
                Early-stage prototypes backed by people who believe in your vision.
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Raise €200 to €2,000 for equipment, hardware components, initial tooling, or legal registry without predatory equity.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/70">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
                <span>Robotics Kit for Regional Coding Lab</span>
                <span className="text-emerald-700">€820 of €1,000 (82%)</span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full w-[82%]" />
              </div>
              <div className="flex items-center justify-between mt-3 text-[11px] text-slate-500 font-medium">
                <span>Backed by 19 micro-donors</span>
                <span className="text-emerald-700 font-bold">3 days remaining</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-rose-50/90 via-white to-rose-50/50 rounded-3xl p-8 sm:p-10 border border-rose-200/80 shadow-lg shadow-rose-900/5 flex flex-col justify-between hover:border-rose-300 transition-all">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700 flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
                  Immediate Aid & Relief
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3">
                Zero bureaucracy for acute human needs.
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                From emergency medical prescriptions to winter heating relief, get rapid verified community micro-funding.
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-rose-200 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                  SOS
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Shelter Food Supply</div>
                  <div className="text-[11px] text-rose-600 font-bold">100% Direct Delivery</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-lg shadow-slate-900/5 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">Real-Time 1-on-1 Chats</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                Connect directly with the creator or recipient before or after contributing.
              </p>
            </div>

            <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-xs">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`p-2.5 rounded-xl ${
                  msg.sender === 'donor' 
                    ? 'bg-emerald-100/70 text-emerald-950 font-medium ml-4' 
                    : msg.sender === 'creator'
                      ? 'bg-white text-slate-800 font-medium mr-4 border border-slate-200'
                      : 'bg-emerald-600 text-white text-[11px] font-bold text-center'
                }`}>
                  {msg.name && <div className="text-[10px] font-bold opacity-75 mb-0.5">{msg.name}</div>}
                  <div>{msg.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="space-y-3 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Solidarity Reputation Algorithm</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                Give today, be amplified tomorrow.
              </h3>
              <p className="text-emerald-100 text-sm sm:text-base max-w-lg leading-relaxed">
                Every euro you give directly increases your Solidarity Score. When you eventually launch a campaign of your own, our algorithm boosts your visibility to high-impact backers.
              </p>
            </div>

            <div className="flex-shrink-0 z-10">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center min-w-[160px]">
                <Sparkles className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
                <div className="text-3xl font-black">+10 Pts</div>
                <div className="text-xs text-emerald-200 font-bold mt-1">Per Backed Idea</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Process
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mt-4 mb-4">
              How Circular Giving Works
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Three transparent steps to fund micro-initiatives or get backing for your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 relative group hover:border-emerald-400 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-lg mb-6 shadow-md shadow-emerald-600/30">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Publish In 2 Minutes</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Describe your startup prototype or acute community need with transparent target amounts and milestones.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 relative group hover:border-emerald-400 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-lg mb-6 shadow-md shadow-emerald-600/30">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Direct Peer Micro-Backing</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Supporters transfer micro-grants directly without bank holds or middleman deductions, chatting 1-on-1.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 relative group hover:border-emerald-400 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-lg mb-6 shadow-md shadow-emerald-600/30">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Pass It Forward</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Funded creators return to the platform to back other initiatives, keeping the solidarity circle active.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 rounded-3xl p-10 sm:p-16 text-center text-white shadow-2xl shadow-emerald-900/20 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-emerald-100 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>Join 5,000+ Active Members Today</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Ready to give or receive your first micro-grant?
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              Create your account in 30 seconds. No credit card required, 100% free forever.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-black text-emerald-950 bg-white hover:bg-emerald-50 active:scale-95 shadow-xl transition-all text-base"
              >
                Join Solidarity Circle
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl font-bold text-white border border-white/30 hover:bg-white/10 active:scale-95 transition-all text-base"
              >
                Member Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

export default LandingPage;
