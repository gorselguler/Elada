import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoadScript, Autocomplete } from '@react-google-maps/api';
import imageCompression from 'browser-image-compression';
import { 
  CheckCircle2, AlertCircle, RefreshCw, UploadCloud, 
  Lightbulb, HeartHandshake, BookOpen, Stethoscope, 
  Dog, Palmtree, Users, Laptop, Palette, UserCheck, 
  HandHeart, Mail, ArrowRight, ArrowLeft, MapPin, 
  Loader2, Camera, Globe, Plane, Compass 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabaseClient';

const MAPS_LIBRARIES = ['places'];

const COUNTRIES = [
  { code: '+90', name: 'Turkey', flag: '🇹🇷', iso: 'tr' },
  { code: '+1', name: 'United States', flag: '🇺🇸', iso: 'us' },
  { code: '+44', name: 'United Kingdom', flag: '🇬🇧', iso: 'gb' },
  { code: '+49', name: 'Germany', flag: '🇩🇪', iso: 'de' },
  { code: '+33', name: 'France', flag: '🇫🇷', iso: 'fr' },
  { code: '+31', name: 'Netherlands', flag: '🇳🇱', iso: 'nl' },
  { code: '+994', name: 'Azerbaijan', flag: '🇦🇿', iso: 'az' },
  { code: '+39', name: 'Italy', flag: '🇮🇹', iso: 'it' },
  { code: '+34', name: 'Spain', flag: '🇪🇸', iso: 'es' },
  { code: '+41', name: 'Switzerland', flag: '🇨🇭', iso: 'ch' },
  { code: '+43', name: 'Austria', flag: '🇦🇹', iso: 'at' },
  { code: '+32', name: 'Belgium', flag: '🇧🇪', iso: 'be' },
  { code: '+971', name: 'United Arab Emirates', flag: '🇦🇪', iso: 'ae' },
  { code: '+966', name: 'Saudi Arabia', flag: '🇸🇦', iso: 'sa' },
  { code: '+81', name: 'Japan', flag: '🇯🇵', iso: 'jp' },
  { code: '+82', name: 'South Korea', flag: '🇰🇷', iso: 'kr' },
  { code: '+61', name: 'Australia', flag: '🇦🇺', iso: 'au' },
  { code: '+1', name: 'Canada', flag: '🇨🇦', iso: 'ca' },
];

function SetupProfile() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [avatarPreview, setAvatarPreview] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [rawPhone, setRawPhone] = useState('');

  const autocompleteRef = useRef(null);

  const rawMapsKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const cleanMapsKey = rawMapsKey.trim().replace(/^['"]|['"]$/g, '');

  const { isLoaded: isMapsLoaded, loadError: mapsLoadError } = useLoadScript({
    googleMapsApiKey: cleanMapsKey,
    libraries: MAPS_LIBRARIES
  });

  const [formData, setFormData] = useState({
    bio: '',
    address: '',
    city: '',
    country: '',
    latitude: null,
    longitude: null,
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
    { id: 'travel', label: 'Travel & Exploration', icon: Plane },
  ];

  useEffect(() => {
    if (user?.email_confirmed_at && currentStep === 1) {
      setCurrentStep(2);
    }
  }, [user, currentStep]);

  const handleRefreshVerification = async () => {
    setIsVerifying(true);
    setError('');
    try {
      await supabase.auth.refreshSession();
      const { data: { user: updatedUser } } = await supabase.auth.getUser();
      if (updatedUser?.email_confirmed_at) {
        setCurrentStep(2);
      } else {
        setError('Email has not been verified yet. Please check your inbox.');
      }
    } catch (err) {
      setError(err.message || 'Verification check failed.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleAutocompleteLoad = (autocomplete) => {
    autocompleteRef.current = autocomplete;
  };

  const handlePlaceChanged = () => {
    if (!autocompleteRef.current) return;
    const place = autocompleteRef.current.getPlace();
    if (!place || !place.geometry) return;

    let extractedCity = '';
    let extractedCountry = '';

    if (place.address_components) {
      for (const component of place.address_components) {
        if (component.types.includes('locality') || component.types.includes('administrative_area_level_1')) {
          extractedCity = component.long_name;
        }
        if (component.types.includes('country')) {
          extractedCountry = component.long_name;
        }
      }
    }

    const lat = place.geometry.location?.lat() ?? null;
    const lng = place.geometry.location?.lng() ?? null;

    setFormData((prev) => ({
      ...prev,
      address: place.formatted_address || '',
      city: extractedCity || prev.city,
      country: extractedCountry || prev.country,
      latitude: lat,
      longitude: lng
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setIsCompressing(true);

    try {
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1024,
        useWebWorker: true,
        initialQuality: 0.8
      };

      const compressedFile = await imageCompression(file, options);
      const previewUrl = URL.createObjectURL(compressedFile);
      setAvatarPreview(previewUrl);

      if (user?.id) {
        const fileExt = file.name.split('.').pop() || 'jpg';
        const fileName = `${user.id}-${Date.now()}.${fileExt}`;
        const filePath = `avatars/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, compressedFile, { upsert: true });

        if (!uploadError) {
          const { data: publicUrlData } = supabase.storage
            .from('avatars')
            .getPublicUrl(filePath);

          if (publicUrlData?.publicUrl) {
            setAvatarUrl(publicUrlData.publicUrl);
          }
        }
      }
    } catch (err) {
      setError(err.message || 'Image compression or upload failed.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (e) => {
    const val = e.target.value;
    setRawPhone(val);
    setFormData(prev => ({
      ...prev,
      phone_number: `${selectedCountry.code} ${val}`.trim()
    }));
  };

  const handleCountryChange = (e) => {
    const country = COUNTRIES.find(c => c.iso === e.target.value) || COUNTRIES[0];
    setSelectedCountry(country);
    setFormData(prev => ({
      ...prev,
      phone_number: `${country.code} ${rawPhone}`.trim()
    }));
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
      if (!formData.address && !formData.city) {
        setError('Please enter your address or city to proceed.');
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
      const payload = {
        bio: formData.bio,
        address: formData.address,
        city: formData.city,
        country: formData.country,
        latitude: formData.latitude,
        longitude: formData.longitude,
        phone_number: formData.phone_number,
        gender: formData.gender,
        focus_areas: formData.focus_areas,
        primary_role: formData.primary_role,
        updated_at: new Date().toISOString()
      };

      if (avatarUrl) {
        payload.avatar_url = avatarUrl;
      }

      const { error: updateError } = await supabase
        .from('profiles')
        .update(payload)
        .eq('id', user.id);

      if (updateError) throw updateError;
      
      navigate('/explore');
    } catch (err) {
      setError(err.message || 'Failed to save profile. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-9 h-9 animate-spin text-emerald-600" />
          <p className="text-sm font-bold text-slate-600">Loading your profile setup...</p>
        </div>
      </div>
    );
  }

  const steps = [
    { num: 1, title: '1. Welcome & Verify', isComplete: !!user?.email_confirmed_at },
    { num: 2, title: '2. Profile Foundation', isComplete: currentStep > 2 },
    { num: 3, title: '3. Focus & Preferences', isComplete: currentStep > 3 }
  ];

  return (
    <div className="min-h-[88vh] bg-slate-50 flex flex-col md:flex-row">
      <div className="w-full md:w-72 lg:w-80 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-6 sm:p-8 flex-shrink-0">
        <div className="sticky top-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Onboarding</span>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 mt-1">Setup Profile</h2>
          </div>
          
          <div className="space-y-6">
            {steps.map((step) => {
              const isActive = currentStep === step.num;
              const isPast = currentStep > step.num || step.isComplete;
              return (
                <div key={step.num} className="flex items-start gap-4">
                  <div className={`mt-0.5 w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all font-bold text-xs ${
                    isPast 
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30' 
                      : isActive 
                        ? 'bg-emerald-100 text-emerald-800 ring-4 ring-emerald-50 border border-emerald-400' 
                        : 'bg-slate-100 text-slate-400'
                  }`}>
                    {isPast ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                  </div>
                  <div>
                    <p className={`text-sm font-bold transition-colors ${isActive ? 'text-emerald-950 font-black' : isPast ? 'text-slate-700' : 'text-slate-400'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {step.num === 1 && 'Account Verification'}
                      {step.num === 2 && 'Personal Details & Location'}
                      {step.num === 3 && 'Category Preferences'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 sm:p-10 lg:p-12 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium flex items-start gap-3 shadow-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {currentStep === 1 && (
            <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5 text-center">
              <div className="w-20 h-20 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Mail className="w-10 h-10 text-emerald-600" />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-3">Welcome to Elada!</h1>
              <p className="text-slate-600 mb-8 max-w-md mx-auto leading-relaxed text-sm sm:text-base">
                We've sent an activation link to <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">{user?.email || 'your email'}</span>. 
                Please check your inbox and click the verification link to proceed.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <button 
                  onClick={handleRefreshVerification}
                  disabled={isVerifying}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 disabled:opacity-70"
                >
                  <RefreshCw className={`w-4 h-4 ${isVerifying ? 'animate-spin' : ''}`} />
                  <span>Refresh Verification Status</span>
                </button>
                <button 
                  onClick={() => setCurrentStep(2)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 transition-all flex items-center justify-center gap-2"
                >
                  <span>I've Verified My Email — Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-900/5">
              <div className="mb-8">
                <h2 className="text-2xl font-black text-slate-900">Profile Foundation</h2>
                <p className="text-sm text-slate-600 mt-1">Configure your personal profile with optimized smart fields.</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                  <div className="relative group">
                    <label className="w-24 h-24 rounded-full bg-white border-2 border-dashed border-emerald-400 flex flex-col items-center justify-center text-slate-400 hover:text-emerald-600 hover:border-emerald-600 hover:bg-emerald-50/50 transition-all cursor-pointer shadow-sm overflow-hidden">
                      {avatarPreview ? (
                        <img src={avatarPreview} alt="Avatar Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-emerald-600">
                          {isCompressing ? (
                            <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
                          ) : (
                            <>
                              <UploadCloud className="w-7 h-7" />
                              <span className="text-[10px] font-bold mt-1 text-slate-500">Upload</span>
                            </>
                          )}
                        </div>
                      )}
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleImageUpload} 
                        disabled={isCompressing}
                        className="hidden" 
                      />
                    </label>
                    <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-emerald-600 rounded-full text-white flex items-center justify-center shadow-md">
                      <Camera className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  
                  <div className="text-center sm:text-left flex-1">
                    <h3 className="font-bold text-slate-900 text-sm">Profile Photo</h3>
                    <p className="text-xs text-slate-500 mt-0.5">JPG, PNG or WEBP. Automatically compressed on-device for speed.</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
                        Client-Side Compression Active
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Address / Street (Google Maps Search)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-600 z-10">
                      <MapPin className="w-4 h-4" />
                    </div>

                    {isMapsLoaded && !mapsLoadError && cleanMapsKey ? (
                      <Autocomplete
                        onLoad={handleAutocompleteLoad}
                        onPlaceChanged={handlePlaceChanged}
                      >
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Start typing your street address, place, or neighborhood..."
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all placeholder:text-slate-400"
                        />
                      </Autocomplete>
                    ) : (
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Enter your street address or neighborhood..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all placeholder:text-slate-400"
                      />
                    )}
                  </div>
                  {cleanMapsKey && !isMapsLoaded && !mapsLoadError && (
                    <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1.5">
                      <Loader2 className="w-3 h-3 animate-spin text-emerald-600" />
                      <span>Loading Google Places service...</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Istanbul"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Country</label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      placeholder="e.g. Turkey"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all placeholder:text-slate-400"
                    />
                  </div>
                  
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      International Phone Number
                    </label>
                    <div className="flex gap-2">
                      <div className="relative">
                        <select
                          value={selectedCountry.iso}
                          onChange={handleCountryChange}
                          className="h-full px-3 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 bg-slate-50 font-medium cursor-pointer"
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c.iso} value={c.iso}>
                              {c.flag} {c.code}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        type="tel"
                        value={rawPhone}
                        onChange={handlePhoneChange}
                        placeholder="555 000 0000"
                        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Gender</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 transition-all bg-white font-medium"
                    >
                      <option value="">Select Gender</option>
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                      <option value="prefer-not">Prefer Not to Say</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Biography</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="Introduce yourself to the community..."
                      rows={3}
                      className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-sm text-slate-900 resize-none transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={handleBack}
                  className="px-6 py-3 rounded-xl font-bold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-all flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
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
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Platform Alignment</span>
                <h2 className="text-2xl font-black text-slate-900 mt-1 mb-2">Primary Focus</h2>
                <p className="text-sm text-slate-600 mb-6">Are you primarily here to...</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPrimaryRole('donor')}
                    className={`p-6 rounded-2xl border-2 text-left transition-all relative ${
                      formData.primary_role === 'donor' 
                        ? 'border-emerald-600 bg-emerald-50/60 shadow-md shadow-emerald-600/5' 
                        : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                      formData.primary_role === 'donor' ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      <HandHeart className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-1">Provide Support (Donor)</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">I want to fund ideas, back grassroots initiatives, or assist critical community needs.</p>
                    {formData.primary_role === 'donor' && (
                      <div className="absolute top-4 right-4 text-emerald-600">
                        <CheckCircle2 className="w-5 h-5 fill-emerald-600 text-white" />
                      </div>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setPrimaryRole('seeker')}
                    className={`p-6 rounded-2xl border-2 text-left transition-all relative ${
                      formData.primary_role === 'seeker' 
                        ? 'border-rose-500 bg-rose-50/60 shadow-md shadow-rose-500/5' 
                        : 'border-slate-200 bg-white hover:border-rose-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                      formData.primary_role === 'seeker' ? 'bg-rose-600 text-white' : 'bg-rose-100 text-rose-700'
                    }`}>
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-1">Seek Support (Needs)</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">I am looking for micro-funding, urgent assistance, or community backing for my ideas.</p>
                    {formData.primary_role === 'seeker' && (
                      <div className="absolute top-4 right-4 text-rose-600">
                        <CheckCircle2 className="w-5 h-5 fill-rose-600 text-white" />
                      </div>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-black text-slate-900 mb-1">Which categories do you connect with most? (Select multiple)</h2>
                <p className="text-sm text-slate-600 mb-6">Choose all topics that match your passions and interests.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {categories.map((category) => {
                    const isSelected = formData.focus_areas.includes(category.id);
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => toggleCategory(category.id)}
                        className={`p-4 rounded-2xl border flex flex-col items-center justify-center text-center gap-3 transition-all hover:scale-[1.02] active:scale-95 ${
                          isSelected 
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm' 
                            : 'border-slate-200 bg-white hover:border-emerald-200 hover:bg-slate-50/70 text-slate-700'
                        }`}
                      >
                        <div className="relative">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          {isSelected && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-600 rounded-full border-2 border-white flex items-center justify-center">
                              <CheckCircle2 className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                        <span className="text-xs sm:text-sm font-bold">{category.label}</span>
                      </button>
                    )
                  })}

                  <div className="sm:col-span-1 md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-br from-emerald-50/90 via-emerald-100/40 to-slate-50 border border-emerald-200/80 shadow-sm">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="w-full sm:w-auto px-4 py-3 rounded-xl font-bold text-slate-600 border border-slate-200 bg-white hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="w-full flex-1 py-3.5 px-5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Saving Profile...</span>
                        </>
                      ) : (
                        <>
                          <span>Complete My Profile & Explore</span>
                          <CheckCircle2 className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SetupProfile;
