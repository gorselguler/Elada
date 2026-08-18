import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, AlertCircle, RefreshCw, UploadCloud, 
  Lightbulb, HeartHandshake, BookOpen, Stethoscope, 
  Dog, Palmtree, Users, Laptop, Palette, UserCheck, 
  ArrowRight, ArrowLeft 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';

function SetupProfile() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    bio: '',
    address: '',
    city: '',
    country: '',
    phone_number: '',
    gender: '',
    focus_areas: [],
    primary_role: ''
  });

  const categories = [
    { id: 'startups', label: 'Startups & Ventures', icon: Lightbulb },
    { id: 'acute-relief', label: 'Acute Relief', icon: HeartHandshake },
    { id: 'education', label: 'Education Tools', icon: BookOpen },
    { id: 'medical', label: 'Medical Care', icon: Stethoscope },
    { id: 'pets', label: 'Pet Wellness', icon: Dog },
    { id: 'community', label: 'Community Spaces', icon: Palmtree },
    { id: 'elderly', label: 'Elderly Support', icon: Users },
    { id: 'digital', label: 'Digital Literacy', icon: Laptop },
    { id: 'arts', label: 'Creative Arts', icon: Palette },
  ];

  useEffect(() => {
    if (user?.email_confirmed_at && currentStep === 1) {
      setCurrentStep(2);
    }
  }, [user, currentStep]);

  const handleRefreshVerification = async () => {
    setIsVerifying(true);
    await supabase.auth.refreshSession();
    const { data: { user: updatedUser } } = await supabase.auth.getUser();
    if (updatedUser?.email_confirmed_at) {
      setCurrentStep(2);
    }
    setIsVerifying(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleCategory = (categoryId) => {
    setFormData(prev => {
      const current = prev.focus_areas;
      if (current.includes(categoryId)) {
        return { ...prev, focus_areas: current.filter(id => id !== categoryId) };
      } else {
        return { ...prev, focus_areas: [...current, categoryId] };
      }
    });
  };

  const setPrimaryRole = (role) => {
    setFormData(prev => ({ ...prev, primary_role: role }));
  };

  const handleNext = () => {
    if (currentStep === 2) {
      if (!formData.city || !formData.country) {
        setError('City and Country are required to continue.');
        return;
      }
    }
    setError('');
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setError('');
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!formData.primary_role) {
      setError('Please select a primary focus to continue.');
      return;
    }
    
    setIsSubmitting(true);
    setError('');

    try {
      const { error: updateError } = await supabase
        .from('profiles')
        .update({
          bio: formData.bio,
          address: formData.address,
          city: formData.city,
          country: formData.country,
          phone_number: formData.phone_number,
          gender: formData.gender,
          focus_areas: formData.focus_areas,
          primary_role: formData.primary_role,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (updateError) throw updateError;
      
      navigate('/explore');
    } catch (err) {
      setError(err.message || 'Failed to save profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { num: 1, title: 'Welcome & Verify', isComplete: !!user?.email_confirmed_at },
    { num: 2, title: 'Basic Info & Address', isComplete: currentStep > 2 },
    { num: 3, title: 'Interests & Focus', isComplete: currentStep > 3 }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <div className="w-full md:w-64 lg:w-80 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-6 sm:p-8 flex-shrink-0">
        <div className="sticky top-8">
          <h2 className="text-xl font-black tracking-tight text-slate-900 mb-8">Setup Profile</h2>
          <div className="space-y-6">
            {steps.map((step) => {
              const isActive = currentStep === step.num;
              const isPast = currentStep > step.num || step.isComplete;
              return (
                <div key={step.num} className="flex items-start gap-4">
                  <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    isPast 
                      ? 'bg-emerald-600 text-white' 
                      : isActive 
                        ? 'bg-emerald-100 text-emerald-700 ring-4 ring-emerald-50' 
                        : 'bg-slate-100 text-slate-400'
                  }`}>
                    {isPast ? <CheckCircle2 className="w-3.5 h-3.5" /> : <span className="text-xs font-bold">{step.num}</span>}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${isActive ? 'text-slate-900' : isPast ? 'text-slate-600' : 'text-slate-400'}`}>
                      {step.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 sm:p-10 lg:p-16 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium flex items-start gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {currentStep === 1 && (
            <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5 text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-10 h-10 text-emerald-600" />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-4">Welcome to Elada!</h1>
              <p className="text-slate-600 mb-8 max-w-md mx-auto leading-relaxed">
                We've sent a verification link to <span className="font-bold text-slate-900">{user?.email}</span>. 
                Please check your inbox and click the link to verify your account before proceeding.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={handleRefreshVerification}
                  disabled={isVerifying}
                  className="px-6 py-3.5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 disabled:opacity-70"
                >
                  <RefreshCw className={`w-4 h-4 ${isVerifying ? 'animate-spin' : ''}`} />
                  <span>Refresh Status</span>
                </button>
                {user?.email_confirmed_at && (
                  <button 
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-3.5 rounded-xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all"
                  >
                    Continue
                  </button>
                )}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5">
              <h2 className="text-2xl font-black text-slate-900 mb-8">Basic Profile</h2>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:border-emerald-500 hover:bg-emerald-50 transition-all cursor-pointer">
                    <UploadCloud className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">Profile Photo</h3>
                    <p className="text-xs text-slate-500 max-w-xs">Upload a clear photo of yourself to build trust in the community.</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Biography</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    placeholder="Introduce yourself to the community..."
                    rows={4}
                    className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 resize-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Street Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Street, Building, Apt..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Istanbul"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Country</label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      placeholder="Turkey"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleInputChange}
                      placeholder="+90 555 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Gender</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all bg-white"
                    >
                      <option value="">Select Gender</option>
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                      <option value="prefer-not">Prefer not to say</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={handleBack}
                  className="px-6 py-3 rounded-xl font-bold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="px-6 py-3 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5">
              <div className="mb-10">
                <h2 className="text-2xl font-black text-slate-900 mb-2">Primary Focus</h2>
                <p className="text-sm text-slate-600 mb-4">Are you primarily here to provide support or seek support?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setPrimaryRole('donor')}
                    className={`p-6 rounded-2xl border-2 text-left transition-all ${
                      formData.primary_role === 'donor' 
                        ? 'border-emerald-600 bg-emerald-50/50' 
                        : 'border-slate-100 bg-white hover:border-emerald-200 hover:bg-emerald-50/30'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      formData.primary_role === 'donor' ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      <HeartHandshake className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Provide Support (Donor)</h3>
                    <p className="text-sm text-slate-600">I want to fund ideas or help those in critical need.</p>
                  </button>
                  <button
                    onClick={() => setPrimaryRole('seeker')}
                    className={`p-6 rounded-2xl border-2 text-left transition-all ${
                      formData.primary_role === 'seeker' 
                        ? 'border-rose-600 bg-rose-50/50' 
                        : 'border-slate-100 bg-white hover:border-rose-200 hover:bg-rose-50/30'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      formData.primary_role === 'seeker' ? 'bg-rose-600 text-white' : 'bg-rose-100 text-rose-700'
                    }`}>
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Seek Support (Needs)</h3>
                    <p className="text-sm text-slate-600">I am looking for funding for an idea or a critical need.</p>
                  </button>
                </div>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-black text-slate-900 mb-2">Areas of Interest</h2>
                <p className="text-sm text-slate-600 mb-6">Which categories do you connect with most? (Select multiple)</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {categories.map((category) => {
                    const isSelected = formData.focus_areas.includes(category.id);
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.id}
                        onClick={() => toggleCategory(category.id)}
                        className={`p-4 rounded-2xl border flex flex-col items-center justify-center text-center gap-3 transition-all ${
                          isSelected 
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-800' 
                            : 'border-slate-200 bg-white hover:border-emerald-300 hover:shadow-sm text-slate-700'
                        }`}
                      >
                        <div className="relative">
                          <Icon className={`w-6 h-6 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                          {isSelected && (
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-600 rounded-full border-2 border-white"></div>
                          )}
                        </div>
                        <span className="text-sm font-bold">{category.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={handleBack}
                  className="px-6 py-3 rounded-xl font-bold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span>Saving Profile...</span>
                  ) : (
                    <>
                      <span>Complete My Profile & Explore</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SetupProfile;
