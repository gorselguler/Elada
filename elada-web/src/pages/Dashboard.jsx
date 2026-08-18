import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, HeartHandshake, Lightbulb, PlusCircle, 
  ArrowRight, ShieldCheck, TrendingUp, Users, MessageSquare, 
  Search, CheckCircle2, Flame, Heart, Share2 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user, profile } = useAuth();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const stats = [
    { title: 'Solidarity Score', value: `${profile?.solidarity_score || 120} pts`, sub: 'Level: Generous Backer', icon: Sparkles, color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Total Backed', value: '€240', sub: 'Across 4 initiatives', icon: HeartHandshake, color: 'text-teal-600 bg-teal-50' },
    { title: 'My Initiatives', value: '1 Active', sub: 'Goal: €850 (64% funded)', icon: Lightbulb, color: 'text-amber-600 bg-amber-50' },
    { title: 'Community Impact', value: '98%', sub: 'Direct P2P delivery', icon: ShieldCheck, color: 'text-indigo-600 bg-indigo-50' },
  ];

  const initiatives = [
    {
      id: '1',
      title: 'Solar-Powered Irrigation Prototype for Rural Farmers',
      creator: 'Caner Yilmaz',
      creatorRole: 'Engineering Student',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      category: 'idea',
      categoryLabel: 'Startup Idea',
      categoryColor: 'bg-emerald-100 text-emerald-800',
      description: 'Building an affordable, IoT-driven drip irrigation pump to help smallholder farmers adapt to severe drought conditions in Anatolia.',
      target: 1200,
      raised: 890,
      backers: 24,
      daysLeft: 12
    },
    {
      id: '2',
      title: 'Emergency Medical Prescriptions for Stray Animal Shelter',
      creator: 'Pinar Aksu',
      creatorRole: 'Volunteer Vet Tech',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      category: 'need',
      categoryLabel: 'Acute Relief',
      categoryColor: 'bg-rose-100 text-rose-700',
      description: 'Urgent anti-parasitic treatment and antibiotics needed for 35 rescued dogs and cats recovered from abandoned shelters.',
      target: 650,
      raised: 520,
      backers: 31,
      daysLeft: 4
    },
    {
      id: '3',
      title: 'Open Source Coding Kits for Village Schools',
      creator: 'Ahmet Demir',
      creatorRole: 'Software Developer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      category: 'idea',
      categoryLabel: 'Education Tool',
      categoryColor: 'bg-emerald-100 text-emerald-800',
      description: 'Distributing 20 micro:bit hardware kits and offline curriculum to enable robotics and software literacy in underserved regional schools.',
      target: 950,
      raised: 410,
      backers: 16,
      daysLeft: 18
    },
    {
      id: '4',
      title: 'Wheelchair Replacement for High School Student',
      creator: 'Merve Korkmaz',
      creatorRole: 'Community Advocate',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      category: 'need',
      categoryLabel: 'Critical Need',
      categoryColor: 'bg-rose-100 text-rose-700',
      description: 'Funding an ergonomic lightweight wheelchair for Selim so he can attend his university entrance preparation exams with mobility.',
      target: 1400,
      raised: 1150,
      backers: 42,
      daysLeft: 6
    }
  ];

  const filteredInitiatives = initiatives.filter(item => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'ideas') return item.category === 'idea';
    if (selectedFilter === 'needs') return item.category === 'need';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 rounded-3xl p-6 sm:p-10 text-white shadow-xl shadow-emerald-900/10 mb-10 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-emerald-200 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>Welcome Back to the Circle</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
              Hello, {profile?.full_name || user?.email?.split('@')[0]}!
            </h1>
            <p className="text-emerald-100 text-sm sm:text-base max-w-xl leading-relaxed">
              Every micro-donation you make boosts your Solidarity Score, unlocking greater backing when you launch your own initiatives.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/create-campaign"
              className="px-5 py-3 rounded-xl font-bold text-emerald-950 bg-white hover:bg-emerald-50 active:scale-95 shadow-md shadow-black/10 transition-all flex items-center gap-2 text-sm"
            >
              <PlusCircle className="w-4 h-4 text-emerald-600" />
              <span>Launch Initiative</span>
            </Link>
            <Link
              to="/explore"
              className="px-5 py-3 rounded-xl font-bold text-white bg-emerald-600/60 hover:bg-emerald-600/80 border border-white/20 active:scale-95 transition-all flex items-center gap-2 text-sm"
            >
              <Search className="w-4 h-4" />
              <span>Explore Needs</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{stat.title}</span>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">{stat.sub}</div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Active Community Feed
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Discover peer-funded ideas and urgent mutual aid campaigns.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedFilter === 'all'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Initiatives
          </button>
          <button
            onClick={() => setSelectedFilter('ideas')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedFilter === 'ideas'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Startup & Ideas
          </button>
          <button
            onClick={() => setSelectedFilter('needs')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedFilter === 'needs'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Acute Needs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {filteredInitiatives.map((item) => {
          const percent = Math.min(100, Math.round((item.raised / item.target) * 100));
          return (
            <div key={item.id} className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-lg transition-all p-6 sm:p-7 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.categoryColor}`}>
                    {item.categoryLabel}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {item.daysLeft} days left
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors line-clamp-2 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                  {item.description}
                </p>
              </div>

              <div>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-emerald-700">€{item.raised} raised</span>
                    <span className="text-slate-500">Goal: €{item.target} ({percent}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.category === 'need' ? 'bg-rose-500' : 'bg-emerald-600'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img src={item.avatar} alt={item.creator} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                    <div>
                      <div className="text-xs font-bold text-slate-900 leading-none">{item.creator}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{item.creatorRole}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => alert(`Backing flow for: ${item.title}`)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5"
                  >
                    <span>Back Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard;
