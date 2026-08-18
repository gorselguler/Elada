import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  HeartHandshake, LayoutDashboard, Compass, MessageSquare, 
  PlusCircle, LogOut, User, Sparkles, Bell, ShieldCheck 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function AppLayout({ children }) {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch {
      navigate('/');
    }
  };

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Explore', path: '/explore', icon: Compass },
    { name: 'Messages', path: '/messages', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-8">
              <Link to="/dashboard" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 group-hover:bg-emerald-700 transition-all">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 leading-none">
                    Elada
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 tracking-wider uppercase mt-0.5">
                    Solidarity Circle
                  </span>
                </div>
              </Link>

              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-700 font-extrabold'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                      <span>{link.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                <span>{profile?.solidarity_score || 0} Solidarity Pts</span>
              </div>

              <Link
                to="/create-campaign"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-md shadow-emerald-600/20 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Start Initiative</span>
              </Link>

              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <Link
                  to="/setup-profile"
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 transition-all"
                  title="Profile Settings"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 font-bold text-xs overflow-hidden">
                    {profile?.avatar_url ? (
                      <img src={profile.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span>{(profile?.full_name || user?.email || 'U')[0].toUpperCase()}</span>
                    )}
                  </div>
                  <span className="hidden lg:inline text-xs font-bold text-slate-800 max-w-[100px] truncate">
                    {profile?.full_name || user?.email?.split('@')[0]}
                  </span>
                </Link>

                <button
                  onClick={handleSignOut}
                  title="Sign Out"
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Elada Solidarity Network. Authenticated Member Portal.</p>
          <div className="flex items-center gap-3">
            <Link to="/explore" className="hover:text-emerald-600">Active Needs</Link>
            <Link to="/setup-profile" className="hover:text-emerald-600">Edit Profile</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AppLayout;
