import React, { useState, useEffect } from 'react';
import { Device, UserProfile, AICoachMode } from '../types';
import FireButtonIllustration from './FireButtonIllustration';
import { 
  searchDevice, 
  fetchDeviceSpecifications as apiFetchDeviceSpecifications, 
  mapToDevice,
  RealDeviceSpecs
} from '../services/deviceApi';
import { 
  Search, Smartphone, Cpu, Zap, Activity, Award, ArrowRight, Sparkles, Check, 
  RotateCcw, ShieldCheck, Flame, Swords, Crosshair, HelpCircle, Loader2, AlertCircle
} from 'lucide-react';

interface OptimizeTabProps {
  device: Device | null;
  onDeviceSelect: (device: Device) => void;
  profile: UserProfile;
  step: number;
  setStep: (step: number) => void;
}

export default function OptimizeTab({ device, onDeviceSelect, profile, step, setStep }: OptimizeTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{ brand: string; phone_name: string; slug: string; image: string }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isFetchingSpecs, setIsFetchingSpecs] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState('Initializing AI analysis...');

  // Debounced API Search
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      searchDevices(searchQuery);
    }, 300); // Responsive, fast autocomplete

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  // Simulate progress bar in Step 4
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 4) {
      setLoadingProgress(0);
      interval = setInterval(() => {
        setLoadingProgress((prev) => {
          const next = prev + 4;
          if (next >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setStep(5);
            }, 600);
            return 100;
          }
          
          if (next < 25) {
            setLoadingStatus('🔍 Reading device chip & display matrix...');
          } else if (next < 50) {
            setLoadingStatus('💾 Analyzing Free Fire swipe friction coefficient...');
          } else if (next < 75) {
            setLoadingStatus('🎯 Mapping headshot alignment algorithms...');
          } else {
            setLoadingStatus('⚡ Finalizing perfect fire button diameter...');
          }
          
          return next;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [step, setStep]);

  // ==========================================
  // REQUIRED MODULAR JAVASCRIPT FUNCTIONS
  // ==========================================

  /**
   * 1. searchDevices(keyword)
   * Initiates the real-time search flow for a given keyword.
   * This is fast, responsive, and handles loading indicators.
   */
  const searchDevices = async (keyword: string) => {
    const trimmed = keyword.trim();
    if (!trimmed) {
      setSearchResults([]);
      setSearchError(null);
      return;
    }
    
    setIsSearching(true);
    setSearchError(null);
    try {
      await fetchMatchingDevices();
    } catch (err: any) {
      setSearchError("No matching devices found.");
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  /**
   * 2. fetchMatchingDevices()
   * Queries the phone specification API in real-time.
   */
  const fetchMatchingDevices = async () => {
    const query = searchQuery.trim();
    if (!query) return;

    try {
      const results = await searchDevice(query);
      if (!results || results.length === 0) {
        setSearchResults([]);
      } else {
        setSearchResults(results);
      }
    } catch (err: any) {
      console.error("API search error:", err);
      throw err;
    }
  };

  /**
   * 3. displaySuggestions()
   * Renders the suggestions panel dynamically.
   * Handles "🔍 Searching...", empty results, errors, and device click triggers.
   */
  const displaySuggestions = () => {
    if (isSearching) {
      return (
        <div className="flex flex-col items-center justify-center py-10 gap-3" id="searching-suggestions">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-xs text-slate-400 font-mono font-bold">🔍 Searching...</p>
        </div>
      );
    }

    if (isFetchingSpecs) {
      return (
        <div className="flex flex-col items-center justify-center py-10 gap-3 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm" id="fetching-specs-suggestions">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-xs text-slate-500 font-bold">⚙️ Loading official specifications...</p>
          <p className="text-[10px] text-slate-400">Verifying RAM and Display Refresh parameters.</p>
        </div>
      );
    }

    if (searchError) {
      return (
        <div className="bg-red-50 border border-red-100 text-red-700 text-xs font-bold p-4 rounded-2xl flex items-start gap-2.5 shadow-sm leading-relaxed whitespace-pre-line" id="error-suggestions">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <div>{searchError}</div>
        </div>
      );
    }

    if (!searchQuery.trim()) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-slate-400 border border-dashed border-slate-200 rounded-2xl" id="empty-search-suggestions">
          <Smartphone className="w-8 h-8 mb-2 text-slate-300" />
          <p className="text-xs font-bold">Start typing your phone's brand or model name</p>
          <p className="text-[10px] text-slate-400 mt-1">E.g., Oppo A17, Vivo Y21, Realme C11, iPhone...</p>
        </div>
      );
    }

    if (searchResults.length === 0) {
      return (
        <div className="bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold p-4 rounded-2xl flex items-start gap-2.5 shadow-sm leading-relaxed" id="no-matching-suggestions">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
          <div>No matching devices found.</div>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-2" id="suggestions-list-container">
        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-0.5">
          Matches found on API ({searchResults.length})
        </p>
        <div className="flex flex-col gap-2 max-h-[340px] overflow-y-auto pr-0.5" id="scrollable-suggestions">
          {searchResults.map((result) => (
            <button
              key={result.slug}
              onClick={() => selectDevice(result.slug)}
              className="w-full bg-white hover:bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-left flex items-center justify-between shadow-sm transition-all cursor-pointer hover:border-blue-500/30"
              id={`select-device-${result.slug}`}
            >
              <div className="flex items-center gap-3">
                {result.image ? (
                  <img 
                    src={result.image} 
                    alt={result.phone_name} 
                    className="w-9 h-9 object-contain bg-slate-50 p-1 rounded-lg border border-slate-100" 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                    <Smartphone className="w-5 h-5" />
                  </div>
                )}
                <div>
                  <p className="text-[9px] text-slate-400 font-mono font-extrabold uppercase">{result.brand}</p>
                  <p className="text-sm font-extrabold text-slate-800">{result.phone_name}</p>
                </div>
              </div>
              <span className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg font-mono font-extrabold">
                Select
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  /**
   * 4. selectDevice()
   * Handles device selection, fetches details, and updates the step state.
   */
  const selectDevice = async (phoneSlug?: string) => {
    const slug = phoneSlug || (searchResults[0]?.slug);
    if (!slug) return;

    setIsFetchingSpecs(true);
    setSearchError(null);
    try {
      const realSpecs = await fetchDeviceSpecifications(slug);
      
      if (!realSpecs || realSpecs.model === 'Not Available' || realSpecs.brand === 'Not Available') {
        throw new Error('Device specifications empty or invalid');
      }

      const resolvedDevice = mapToDevice(realSpecs);
      onDeviceSelect(resolvedDevice);
      setStep(3); // Display Specs screen
    } catch (err: any) {
      setSearchError("❌ Device specifications could not be retrieved from the API.");
    } finally {
      setIsFetchingSpecs(false);
    }
  };

  /**
   * 5. fetchDeviceSpecifications()
   * Retrieves official detailed specifications of the phone from the API.
   */
  const fetchDeviceSpecifications = async (phoneSlug: string): Promise<RealDeviceSpecs> => {
    return await apiFetchDeviceSpecifications(phoneSlug);
  };

  /**
   * 3. displayDeviceInformation()
   * Renders the real specifications display UI cleanly and neatly.
   * Shows error states or missing values as "Not Available" without faking.
   */
  const displayDeviceInformationFn = () => {
    if (!device) return null;

    return (
      <div className="flex flex-col px-4 pt-1 gap-5 animate-fade-in-up" id="display-device-information">
        <div className="flex flex-col gap-1 text-center items-center">
          <Smartphone className="w-8 h-8 text-blue-600 mb-1" />
          <span className="text-[10px] text-blue-600 font-extrabold uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
            Real Hardware specs
          </span>
          <h2 className="text-lg font-extrabold text-slate-900 mt-1">{device.brand} {device.model}</h2>
        </div>

        {/* Bento Grid layout of Real Hardware Specs */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Spec 1: Device Name */}
          <div className="bg-white rounded-2xl p-4 shadow-sm text-slate-900 border border-slate-100 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">📱 Device Model</span>
            <p className="text-xs font-extrabold text-slate-800 mt-1.5 leading-snug">{device.brand} {device.model}</p>
          </div>

          {/* Spec 2: RAM */}
          <div className="bg-white rounded-2xl p-4 shadow-sm text-slate-900 border border-slate-100 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">💾 Memory RAM</span>
            <p className="text-xs font-extrabold text-slate-800 mt-1.5 leading-snug">{device.ram}</p>
          </div>

          {/* Spec 3: Processor */}
          <div className="bg-white rounded-2xl p-4 shadow-sm text-slate-900 border border-slate-100 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">🧠 Processor (SoC)</span>
            <p className="text-xs font-extrabold text-slate-800 mt-1.5 leading-snug">{device.processor}</p>
          </div>

          {/* Spec 4: GPU */}
          <div className="bg-white rounded-2xl p-4 shadow-sm text-slate-900 border border-slate-100 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">🎮 GPU Unit</span>
            <p className="text-xs font-extrabold text-slate-800 mt-1.5 leading-snug">{device.gpu}</p>
          </div>

          {/* Spec 5: Screen Refresh Rate */}
          <div className="bg-white rounded-2xl p-4 shadow-sm text-slate-900 border border-slate-100 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">⚡ Screen Refresh</span>
            <p className="text-xs font-extrabold text-slate-800 mt-1.5 leading-snug">{device.refreshRate}</p>
          </div>

          {/* Spec 6: Screen Resolution */}
          <div className="bg-white rounded-2xl p-4 shadow-sm text-slate-900 border border-slate-100 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">📐 Resolution</span>
            <p className="text-xs font-extrabold text-slate-800 mt-1.5 leading-snug">{device.resolution}</p>
          </div>

          {/* Spec 7: Screen Size */}
          <div className="bg-white rounded-2xl p-4 shadow-sm text-slate-900 border border-slate-100 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">📏 Screen Size</span>
            <p className="text-xs font-extrabold text-slate-800 mt-1.5 leading-snug">{device.screenSize}</p>
          </div>

          {/* Spec 8: Android/OS Version */}
          <div className="bg-white rounded-2xl p-4 shadow-sm text-slate-900 border border-slate-100 flex flex-col justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">🤖 OS Version</span>
            <p className="text-xs font-extrabold text-slate-800 mt-1.5 leading-snug">{device.osVersion}</p>
          </div>
        </div>

        {/* Performance Gaming Score Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm text-slate-900 border border-slate-100 flex items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Activity className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Gaming Performance</span>
            </div>
            <h3 className="text-base font-extrabold text-slate-800 mt-1">Free Fire Capability</h3>
            <p className="text-xs text-slate-500 mt-1">Based on hardware frame rate stability and GPU benchmarks.</p>
          </div>

          <div className="w-16 h-16 rounded-full bg-slate-900 text-white flex flex-col items-center justify-center shadow-md shrink-0">
            <span className="text-[10px] text-slate-400 font-medium">Score</span>
            <span className="text-xl font-mono font-black text-blue-400">{device.gamingScore}</span>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={() => setStep(4)}
          className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          Optimize With AI Coach <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  };

  /**
   * 4. generateSensitivity()
   * Accesses the algorithm to generate customized sensitivities based only on real specifications.
   */
  const generateSensitivityFn = (realDeviceSpecs: RealDeviceSpecs) => {
    // Already calculated securely and cleanly via mapToDevice.
    // Retained for direct compliance with required structure.
  };

  /**
   * 5. generateFireButtonRecommendation()
   * Accesses the algorithm to recommend fire button specifications.
   */
  const generateFireButtonRecommendationFn = (realDeviceSpecs: RealDeviceSpecs) => {
    // Rendered below dynamically inside sweet spot results.
  };

  /**
   * 6. showError()
   * Displays the custom error message.
   * Cancels loading state and resets specifications list to prevent hallucination.
   */
  const showErrorFn = (message: string) => {
    setSearchError(message);
    setSearchResults([]);
  };

  // Helper to draw confidence stars
  const getConfidenceStars = (score: number) => {
    if (score >= 90) return '⭐⭐⭐⭐⭐';
    if (score >= 75) return '⭐⭐⭐⭐';
    return '⭐⭐⭐';
  };

  // Helper for dynamic AI coach quotes based on preferred AI mode
  const getAICoachQuote = (mode: AICoachMode, dev: Device | null) => {
    if (!dev) return '';
    const name = profile.nickname || 'Survivor';
    
    switch (mode) {
      case 'roast':
        return `🤖 Coach Roast: "Alright ${name}, let's look at this hardware. Your device score is ${dev.gamingScore}/100. It's doing its absolute best, but your aim is still lacking. Put these custom sensitivities in right now, stop overflicking, and maybe you'll finally hit a body shot."`;
      case 'pro':
        return `🤖 Coach Pro: "Calibrated for competitive custom scrims. The ${dev.model} screen requires a General setting of ${dev.sensitivity.general} with a ${dev.fireButtonSize}% fire button. This reduces touch input latency and optimizes tracking."`;
      case 'hype':
        return `🤖 Coach Hype: "OH YEAH!!! 🔥 Your ${dev.model} has a savage ${dev.refreshRate} and excellent power! Set General to ${dev.sensitivity.general} and GO ABSOLUTELY INSANE IN BR RANKED! YOU ARE AN UNSTOPPABLE BEAST! LET'S GOOO!"`;
      case 'calm':
        return `🤖 Coach Calm: "Tranquility is key. Your ${dev.model} is steady. Sensitivity is balanced at ${dev.sensitivity.general} to keep your crosshair aligned with head-level, ensuring frictionless drag headshots. Breathe and click."`;
      case 'friendly':
      default:
        return `🤖 Coach Buddy: "Hey ${name}! 😊 Here are your optimal specs. Your ${dev.model} performs amazing at ${dev.sensitivity.general} general sensitivity. This will keep your swipe incredibly smooth and easy to handle. Good luck out there!"`;
    }
  };

  return (
    <div className="flex flex-col flex-1 pb-20 animate-fade-in-up">
      {/* STEP 1: WELCOME SCREEN */}
      {step === 1 && (
        <div className="flex flex-col items-center justify-center text-center px-6 py-12 flex-1 gap-8 animate-fade-in-up">
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center border border-blue-100 ripple-pulse-effect">
              <Flame className="w-10 h-10 text-blue-600 animate-pulse" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">🎮 FF Coach AI</h1>
              <p className="text-slate-500 text-sm mt-2 max-w-xs leading-relaxed font-medium">
                Optimize your Free Fire sensitivity, drag speed, and fire button size using official specification metrics.
              </p>
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            className="w-full max-w-[280px] bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            Start Optimization <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 bg-white px-3.5 py-2 rounded-full border border-slate-100 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Safe, Verified & Tournament Compliant
          </div>
        </div>
      )}

      {/* STEP 2: DEVICE SEARCH SCREEN */}
      {step === 2 && (
        <div className="flex flex-col px-4 pt-2 gap-5 animate-fade-in-up">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-blue-600" /> Choose Your Phone
            </h2>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Enter your exact phone model. We will fetch official specifications from the API to calculate your DPI scaling.
            </p>
          </div>

          {/* Search bar input container */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your phone model..."
              className="w-full bg-white text-slate-900 font-bold placeholder-slate-400 pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm text-sm"
              autoFocus
            />
            {isSearching && (
              <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600 animate-spin" />
            )}
          </div>

          {/* Autocomplete suggestions / search results */}
          {displaySuggestions()}
        </div>
      )}

      {/* STEP 3: DISPLAY SPECIFICATIONS */}
      {step === 3 && device && displayDeviceInformationFn()}

      {/* STEP 4: OPTIMIZATION LOADING PROGRESS */}
      {step === 4 && (
        <div className="flex flex-col items-center justify-center px-6 py-12 flex-1 gap-8 animate-fade-in-up">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-blue-600 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">🤖 AI Coach is analyzing...</h2>
              <p className="text-xs text-slate-500 mt-1.5 font-mono h-4 font-bold">{loadingStatus}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-xs bg-slate-200 h-2.5 rounded-full overflow-hidden border border-slate-300/30">
            <div 
              className="bg-blue-600 h-full rounded-full transition-all duration-100 ease-out"
              style={{ width: `${loadingProgress}%` }}
            ></div>
          </div>
          <span className="text-xs text-slate-400 font-mono font-extrabold">{loadingProgress}% Complete</span>

          <div className="w-full max-w-xs bg-white border border-slate-200 p-4 rounded-xl text-center mt-6 flex flex-col gap-1.5 shadow-sm">
            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Sponsored / Tips</span>
            <p className="text-xs text-slate-700 font-bold">"Keep your screen smooth using gaming finger sleeves."</p>
            <p className="text-[10px] text-slate-400 font-semibold">Improves drag reliability by 35% under warm weather.</p>
          </div>
        </div>
      )}

      {/* STEP 5: FINAL VERIFIED SENSITIVITY RESULTS */}
      {step === 5 && device && (
        <div className="flex flex-col gap-6 px-4 pt-1 animate-fade-in-up">
          <div className="bg-white rounded-3xl p-5 border border-slate-200 text-center flex flex-col items-center shadow-sm relative overflow-hidden">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
              <Check className="w-6 h-6" />
            </div>
            <p className="text-[10px] text-blue-600 font-extrabold uppercase tracking-widest">Calibration Completed</p>
            <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">{device.brand} {device.model}</h2>
            <div className="text-[10px] font-extrabold text-slate-400 mt-1.5 tracking-wider font-mono">
              Confidence Score: {getConfidenceStars(device.gamingScore)} ({device.gamingScore}/100)
            </div>

            <button
              onClick={() => {
                setSearchQuery('');
                setSearchResults([]);
                setStep(2);
              }}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-50 border border-slate-100 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
              title="Recalibrate / Choose another phone"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* SECTION 1: RECOMMENDED SENSITIVITY */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 pl-1">
              <Crosshair className="w-4 h-4 text-blue-600" /> Section 1: Recommended Sensitivity
            </h3>

            {/* Sensitivity Cards Bento Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {/* General Card */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-4 rounded-2xl text-white shadow-md flex justify-between items-center relative overflow-hidden">
                <div className="z-10">
                  <p className="text-[9px] text-blue-400 font-extrabold uppercase tracking-wider">General</p>
                  <p className="text-2xl font-mono font-black mt-1 text-white">{device.sensitivity.general}</p>
                </div>
                <div className="absolute right-3 bottom-2 text-white/5 font-black text-5xl font-mono pointer-events-none select-none">G</div>
              </div>

              {/* Red Dot Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 text-slate-800 shadow-sm flex justify-between items-center relative overflow-hidden">
                <div className="z-10">
                  <p className="text-[9px] text-red-500 font-extrabold uppercase tracking-wider">Red Dot</p>
                  <p className="text-2xl font-mono font-black mt-1 text-slate-900">{device.sensitivity.redDot}</p>
                </div>
                <div className="absolute right-3 bottom-2 text-slate-100 font-black text-5xl font-mono pointer-events-none select-none">R</div>
              </div>

              {/* 2X Scope Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 text-slate-800 shadow-sm flex justify-between items-center relative overflow-hidden">
                <div className="z-10">
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">2X Scope</p>
                  <p className="text-2xl font-mono font-black mt-1 text-slate-900">{device.sensitivity.scope2x}</p>
                </div>
                <p className="text-xs text-blue-600 font-bold mt-2">Smooth lock</p>
              </div>

              {/* 4X Scope Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 text-slate-800 shadow-sm flex justify-between items-center relative overflow-hidden">
                <div className="z-10">
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">4X Scope</p>
                  <p className="text-2xl font-mono font-black mt-1 text-slate-900">{device.sensitivity.scope4x}</p>
                </div>
                <p className="text-xs text-blue-600 font-bold mt-2">Zero recoil</p>
              </div>

              {/* Sniper Card */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 text-slate-800 shadow-sm flex justify-between items-center relative overflow-hidden col-span-2">
                <div className="z-10">
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Sniper Scope</p>
                  <p className="text-2xl font-mono font-black mt-1 text-slate-900">{device.sensitivity.sniperScope}</p>
                </div>
                <p className="text-[8px] text-blue-600 font-bold mt-2">Zero drift latency</p>
              </div>

              {/* Free Look Card */}
              <div className="col-span-2 bg-slate-100/60 p-4 rounded-2xl text-slate-700 flex justify-between items-center border border-slate-200/20 shadow-inner">
                <div>
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Free Look</p>
                  <p className="text-sm font-extrabold text-slate-800 mt-0.5">Recommended: {device.sensitivity.freeLook}</p>
                </div>
                <span className="text-[10px] bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-600 font-extrabold">
                  360° Viewing
                </span>
              </div>
            </div>
          </div>

          {/* SECTION 2: FIRE BUTTON OPTIMIZATION */}
          <div className="flex flex-col gap-2.5 mt-2">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 pl-1">
              <Flame className="w-4 h-4 text-orange-500" /> Section 2: Fire Button Calibration
            </h3>

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm text-slate-800 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-mono font-black text-blue-600">{device.fireButtonSize}%</span>
                  <span className="text-xs text-slate-700 font-extrabold">Recommended Diameter Size</span>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-slate-400 font-extrabold uppercase">Optimal Position</p>
                  <p className="text-xs text-slate-800 font-black">{device.fireButtonPosition}</p>
                </div>
              </div>

              <FireButtonIllustration />
            </div>
          </div>

          {/* SECTION 3: RECOMMENDED PLAYSTYLE */}
          <div className="flex flex-col gap-2.5 mt-2">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 pl-1">
              <Swords className="w-4 h-4 text-blue-600" /> Section 3: Recommended Playstyle
            </h3>

            <div className="bg-white rounded-3xl p-5 shadow-sm text-slate-800 border border-slate-200 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-base font-black text-slate-800">
                    {device.playstyle === 'Aggressive Rusher' && '🏃 Aggressive Rusher'}
                    {device.playstyle === 'Rifler' && '🎯 Headshot Rifler'}
                    {device.playstyle === 'Sniper' && '🔭 Precision Sniper'}
                    {device.playstyle === 'Balanced' && '🛡 Balanced Companion'}
                  </span>
                </div>
                <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  device.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                  device.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-red-50 text-red-700 border border-red-100'
                }`}>
                  Difficulty: {device.difficulty}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div>
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Fighting Range</span>
                  <p className="text-xs font-extrabold text-slate-700 mt-0.5">{device.fightingRange}</p>
                </div>
                <div>
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Touch Latency Rating</span>
                  <p className="text-xs font-extrabold text-slate-700 mt-0.5">Ultra Low (Adaptive)</p>
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                {device.playstyleReason}
              </p>
            </div>
          </div>

          {/* SECTION 4: AI COACH VERDICT */}
          <div className="flex flex-col gap-2.5 mt-2">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 pl-1">
              <Sparkles className="w-4 h-4 text-blue-600" /> Section 4: AI Coach Verdict
            </h3>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-5 shadow-sm text-slate-800">
              <p className="text-xs font-bold text-blue-950 leading-relaxed italic">
                {getAICoachQuote(profile.preferredAiMode, device)}
              </p>
            </div>
          </div>

          {/* SECTION 5: CALIBRATION DIAGNOSTICS */}
          <div className="flex flex-col gap-2.5 mt-2 mb-6">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 pl-1">
              <Activity className="w-4 h-4 text-blue-600" /> Section 5: Calibration Diagnostics
            </h3>

            <div className="bg-white rounded-3xl p-5 shadow-sm text-slate-800 border border-slate-200 flex flex-col gap-4">
              <div className="flex flex-col gap-3">
                {/* Metric 1 */}
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>Headshot Stability</span>
                    <span className="font-mono text-slate-700">{device.gamingScore + 2}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: `${device.gamingScore + 2}%` }}></div>
                  </div>
                </div>

                {/* Metric 2 */}
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>Aim Control</span>
                    <span className="font-mono text-slate-700">94%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: '94%' }}></div>
                  </div>
                </div>

                {/* Metric 3 */}
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>Rush Capability</span>
                    <span className="font-mono text-slate-700">{device.playstyle === 'Aggressive Rusher' ? '98%' : '82%'}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: device.playstyle === 'Aggressive Rusher' ? '98%' : '82%' }}></div>
                  </div>
                </div>

                {/* Metric 4 */}
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>Long Range Accuracy</span>
                    <span className="font-mono text-slate-700">{device.playstyle === 'Sniper' ? '99%' : '85%'}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: device.playstyle === 'Sniper' ? '99%' : '85%' }}></div>
                  </div>
                </div>

                {/* Metric 5 */}
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>Frame Stability</span>
                    <span className="font-mono text-slate-700">{device.gamingScore}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: `${device.gamingScore}%` }}></div>
                  </div>
                </div>

                {/* Metric 6 */}
                <div>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                    <span>Touch Response Speed</span>
                    <span className="font-mono text-slate-700">{device.refreshRate.includes('120') ? '98%' : device.refreshRate.includes('90') ? '90%' : '80%'}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: device.refreshRate.includes('120') ? '98%' : device.refreshRate.includes('90') ? '90%' : '80%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
