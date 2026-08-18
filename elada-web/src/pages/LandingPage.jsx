import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  HeartHandshake, 
  Lightbulb, 
  AlertCircle, 
  MessageSquare, 
  Award, 
  CheckCircle2, 
  Clock, 
  Users, 
  TrendingUp, 
  Star, 
  ShieldCheck, 
  Zap, 
  Check, 
  ArrowUpRight,
  Send
} from 'lucide-react';

function LandingPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [supportedCards, setSupportedCards] = useState({});
  const [simulatedChatSent, setSimulatedChatSent] = useState(false);
  const [chatMessage, setChatMessage] = useState('');

  const liveMetrics = [
    { id: 1, label: 'Directly Funded', value: '$142,500+', icon: <TrendingUp className="w-5 h-5 text-emerald-600" /> },
    { id: 2, label: 'Solidarity Acts', value: '5,280+', icon: <HeartHandshake className="w-5 h-5 text-emerald-600" /> },
    { id: 3, label: 'Verified Creators', value: '1,420+', icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" /> },
    { id: 4, label: 'P2P Direct Transfers', value: '100%', icon: <Zap className="w-5 h-5 text-emerald-600" /> },
  ];

  const featuredCampaigns = [
    {
      id: 1,
      category: 'Idea',
      type: 'idea',
      tag: 'Eco-Tech & Clean Future',
      title: 'SolarDrop: Decentralized Off-Grid Rainwater Purification',
      summary: 'Building open-source, affordable solar-thermal water filtration kits for off-grid rural communities.',
      author: 'Ayse Kaya & Team',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      verified: true,
      raised: 7850,
      goal: 10000,
      progress: 78,
      daysLeft: 14,
      image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      category: 'Need',
      type: 'need',
      tag: 'Education & Equipment',
      title: 'High-School STEM Lab: Robotics Sensors & Microcontrollers',
      summary: 'Providing our community youth engineering club with essential microcontrollers and soldering tools for the upcoming robotics tournament.',
      author: 'Mert Demir',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      verified: true,
      raised: 2400,
      goal: 2800,
      progress: 85,
      daysLeft: 5,
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      category: 'Idea',
      type: 'idea',
      tag: 'Community & Culture',
      title: 'Mahalle Studio: Shared Open-Access Ceramic & Art Space',
      summary: 'Transforming an abandoned workshop into a collective studio with free workshops for underprivileged neighborhood kids.',
      author: 'Zeynep & Can',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      verified: true,
      raised: 4600,
      goal: 6000,
      progress: 76,
      daysLeft: 21,
      image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const filteredCampaigns = activeTab === 'all' 
    ? featuredCampaigns 
    : featuredCampaigns.filter(c => c.type === activeTab);

  const toggleSupport = (id) => {
    setSupportedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSimulatedChatSubmit = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    setSimulatedChatSent(true);
    setChatMessage('');
    setTimeout(() => {
      setSimulatedChatSent(false);
    }, 4000);
  };

  const steps = [
    {
      step: '01',
      title: 'Share Your Vision or Need',
      description: 'Publish your initiative in minutes. Choose between an entrepreneurial Idea or a Critical Need with clear goals and zero platform listing fees.',
      icon: <Lightbulb className="w-6 h-6 text-emerald-600" />
    },
    {
      step: '02',
      title: 'Connect & Chat Directly',
      description: 'Supporters can initiate 1-on-1 private messaging to ask questions, offer mentorship, or verify progress directly before sending funds.',
      icon: <MessageSquare className="w-6 h-6 text-emerald-600" />
    },
    {
      step: '03',
      title: 'Pass the Solidarity Forward',
      description: 'As your project thrives or your need is fulfilled, earn elevated Solidarity Scores that boost your own future initiatives and credibility.',
      icon: <HeartHandshake className="w-6 h-6 text-emerald-600" />
    }
  ];

  const testimonials = [
    {
      quote: "When our youth robotics team needed emergency funds for travel, three supporters backed us within 48 hours and one of them even mentored our sensor programming via Elada chat!",
      author: "Mert Demir",
      role: "Club Leader",
      location: "Izmir",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      solidarityScore: 98,
      verified: true
    },
    {
      quote: "The dual-role system feels genuinely democratic. I supported two local craft projects in the spring, and when I needed help launching my sustainable packaging prototype, the community answered instantly.",
      author: "Ayse Kaya",
      role: "Eco-Tech Innovator",
      location: "Istanbul",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      solidarityScore: 94,
      verified: true
    },
    {
      quote: "Direct donor-to-creator messaging builds authentic accountability. There is no corporate intermediary holding up the impact. It is raw, transparent human generosity.",
      author: "Sinan Eren",
      role: "Community Backer",
      location: "Ankara",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      solidarityScore: 99,
      verified: true
    }
  ];

  return (
    <div className="bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-emerald-50/60 via-slate-50/40 to-white border-b border-slate-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold shadow-sm hover:border-emerald-300 transition-all">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>The P2P Solidarity Network — Give & Receive</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.15]">
              Where bold ideas and urgent human needs meet{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600">
                direct community funding.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
              Elada is a circular mutual-aid ecosystem. Anyone can fund an aspiring creator, support an urgent emergency, or launch their own campaign with real-time 1-on-1 social conversations.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/explore"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/35 transition-all"
              >
                <span>Explore Initiatives</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm transition-all"
              >
                How Elada Works
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {liveMetrics.map((item) => (
              <div
                key={item.id}
                className="bg-white/90 backdrop-blur-sm p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all flex flex-col items-center text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="dual-engine" className="py-20 md:py-28 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              The Dual Engine
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Two Paths of Solidarity, One Circle
            </h2>
            <p className="text-base text-slate-600">
              Unlike traditional platforms, Elada combines entrepreneurial micro-grants and immediate mutual aid under a unified trust and reputation engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Ideas & Ventures
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">
                  Empower Future Creators
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Micro-fund student prototypes, local community makerspaces, and eco-initiatives before they need institutional capital.
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs font-bold">
                  92%
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  Average milestone delivery rate for verified community ideas.
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-rose-200 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white transition-all">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                    Critical Needs & Relief
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-rose-600 transition-colors">
                  Direct Emergency Mutual Aid
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Provide immediate relief for essential educational gear, medical assistance, or life hardships with verified identity protection.
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 text-xs font-bold">
                  24h
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  Average time for urgent verified needs to reach their initial micro-goal.
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all md:col-span-2 lg:col-span-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Live Chat Feature
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Direct Supporter Dialogue
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Experience human-to-human funding. Ask questions, offer mentorship, or send words of encouragement in real time.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 space-y-2.5">
                <div className="flex items-start gap-2 text-xs">
                  <div className="w-6 h-6 rounded-full bg-slate-300 flex-shrink-0 flex items-center justify-center font-bold text-slate-700">
                    S
                  </div>
                  <div className="bg-white p-2.5 rounded-xl rounded-tl-none border border-slate-200 text-slate-700 shadow-2xl">
                    "Hey Ayse! Love the solar filtration idea. Can I also help mentor the sensor firmware?"
                  </div>
                </div>
                <div className="flex items-start gap-2 justify-end text-xs">
                  <div className="bg-emerald-600 text-white p-2.5 rounded-xl rounded-tr-none shadow-sm max-w-[80%]">
                    "That would be incredible! Let's connect on Elada chat."
                  </div>
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex-shrink-0 flex items-center justify-center font-bold">
                    A
                  </div>
                </div>

                <form onSubmit={handleSimulatedChatSubmit} className="pt-1 flex gap-1.5">
                  <input 
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type an encouragement note..."
                    className="w-full text-xs px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-emerald-500 bg-white"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-600 text-white p-1.5 rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
                {simulatedChatSent && (
                  <div className="text-[10px] text-emerald-700 font-semibold text-center animate-fade-in">
                    ✓ Simulated message sent to creator!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="campaigns" className="py-20 md:py-28 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Active Community Initiatives
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Explore Active Campaigns
              </h2>
              <p className="text-base text-slate-600 max-w-xl">
                Choose to back an innovative initiative or relieve a time-critical personal emergency.
              </p>
            </div>

            <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-full w-fit">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All (3)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('idea')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'idea'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-emerald-700'
                }`}
              >
                Ideas (2)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('need')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'need'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-rose-700'
                }`}
              >
                Needs (1)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCampaigns.map((item) => {
              const isSupported = !!supportedCards[item.id];

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all flex flex-col overflow-hidden group"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm ${
                          item.type === 'idea'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 backdrop-blur-md text-slate-800 shadow-sm">
                        {item.tag}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/60 backdrop-blur-md text-white">
                        <Clock className="w-3 h-3" />
                        {item.daysLeft} days left
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={item.avatar}
                          alt={item.author}
                          className="w-7 h-7 rounded-full object-cover border border-slate-200"
                        />
                        <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                          <span>{item.author}</span>
                          {item.verified && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 fill-emerald-50" />
                          )}
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {item.summary}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-slate-100">
                      <div>
                        <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                          <span className="text-emerald-700">
                            ${(item.raised + (isSupported ? 50 : 0)).toLocaleString()}{' '}
                            <span className="text-slate-500 font-normal">raised</span>
                          </span>
                          <span className="text-slate-700 font-extrabold">
                            {Math.min(100, Math.round(((item.raised + (isSupported ? 50 : 0)) / item.goal) * 100))}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              item.type === 'idea' ? 'bg-emerald-600' : 'bg-rose-500'
                            }`}
                            style={{
                              width: `${Math.min(100, ((item.raised + (isSupported ? 50 : 0)) / item.goal) * 100)}%`
                            }}
                          ></div>
                        </div>
                        <div className="text-[11px] text-slate-500 text-right mt-1">
                          Goal: ${item.goal.toLocaleString()}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleSupport(item.id)}
                          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                            isSupported
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20'
                          }`}
                        >
                          {isSupported ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Supported (+$50)</span>
                            </>
                          ) : (
                            <>
                              <HeartHandshake className="w-4 h-4" />
                              <span>Support Now</span>
                            </>
                          )}
                        </button>

                        <Link
                          to="/explore"
                          className="p-2.5 rounded-xl border border-slate-200 hover:border-emerald-200 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 transition-colors"
                          title="Send Direct Message"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              <span>View all 48 active initiatives on Elada</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 md:py-28 bg-slate-50/70 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Simple 3-Step Flow
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              How Circular Solidarity Works
            </h2>
            <p className="text-base text-slate-600">
              No hidden fees, no complex campaign managers. Just direct peer-to-peer solidarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((stepItem, index) => (
              <div
                key={stepItem.step}
                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative flex flex-col justify-between hover:shadow-lg hover:border-emerald-200 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                      {stepItem.icon}
                    </div>
                    <span className="text-3xl font-black text-slate-300">
                      {stepItem.step}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {stepItem.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <span>Step {index + 1} of 3</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="community" className="py-20 md:py-28 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Community Trust & Voices
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Backed by Verified Human Generosity
            </h2>
            <p className="text-base text-slate-600">
              Hear from creators and backers who are cultivating the circular micro-funding movement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-slate-50/80 rounded-3xl p-8 border border-slate-200 flex flex-col justify-between hover:bg-white hover:shadow-xl hover:border-emerald-200 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-emerald-600">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.author}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-900">
                        <span>{t.author}</span>
                        {t.verified && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {t.role} • {t.location}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      <Award className="w-3 h-3 text-emerald-700" />
                      Score {t.solidarityScore}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-900 p-8 sm:p-14 lg:p-16 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none"></div>
            <div className="relative z-10 max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-600/40 border border-emerald-400/30 text-emerald-100 text-xs font-semibold">
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span>Join over 12,000+ members today</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Ready to launch an initiative or lend a helping hand?
              </h2>

              <p className="text-emerald-100 text-base sm:text-lg font-light leading-relaxed">
                Be part of a network where giving and receiving go hand-in-hand. Create your free account in less than 2 minutes.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold text-emerald-950 bg-white hover:bg-emerald-50 active:scale-95 shadow-xl transition-all"
                >
                  <span>Join the Elada Network</span>
                  <ArrowRight className="w-4 h-4 text-emerald-900" />
                </Link>
                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white bg-emerald-700/50 hover:bg-emerald-700/70 border border-emerald-500/30 transition-all"
                >
                  Explore First
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
