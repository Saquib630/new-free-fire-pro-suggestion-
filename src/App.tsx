import React, { useState, useEffect } from 'react';
import { Device, UserProfile, AICoachMode } from './types';
import HomeTab from './components/HomeTab';
import OptimizeTab from './components/OptimizeTab';
import CoachTab from './components/CoachTab';
import SettingsTab from './components/SettingsTab';
import { 
  Home as HomeIcon, Target as TargetIcon, MessageSquare as CoachIcon, 
  Settings as SettingsIcon, Wifi, Signal, Battery, Bot, Sparkles
} from 'lucide-react';

const DEFAULT_PROFILE: UserProfile = {
  uid: '2985741938',
  nickname: 'Survivor_Elite',
  favoriteWeapon: 'Desert Eagle',
  preferredAiMode: 'friendly',
  preferredPlaystyle: 'Aggressive Rusher'
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'optimize' | 'coach' | 'settings'>('home');
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [optimizeStep, setOptimizeStep] = useState<number>(1);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [currentTime, setCurrentTime] = useState<string>('03:32 AM');

  // Load from local storage
  useEffect(() => {
    const savedProfile = localStorage.getItem('ff_coach_profile');
    if (savedProfile) {
      try {
        setUserProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error('Error parsing profile', e);
      }
    }

    const savedDevice = localStorage.getItem('ff_coach_device');
    if (savedDevice) {
      try {
        const parsed = JSON.parse(savedDevice);
        setSelectedDevice(parsed);
        // If a device was previously optimized, let the optimize wizard start at Result screen (Step 5)
        setOptimizeStep(5);
      } catch (e) {
        console.error('Error parsing device', e);
      }
    }

    // Dynamic Clock in Status Bar
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };

    updateClock();
    const timer = setInterval(updateClock, 30000); // update every 30s
    return () => clearInterval(timer);
  }, []);

  const handleProfileUpdate = (updated: UserProfile) => {
    setUserProfile(updated);
    localStorage.setItem('ff_coach_profile', JSON.stringify(updated));
  };

  const handleDeviceSelect = (device: Device) => {
    setSelectedDevice(device);
    localStorage.setItem('ff_coach_device', JSON.stringify(device));
  };

  const navigateToOptimizeFromHome = () => {
    setActiveTab('optimize');
    // If a device already exists, go directly to search (Step 2) to search again
    setOptimizeStep(selectedDevice ? 2 : 1);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center py-0 sm:py-8 font-sans antialiased">
      {/* Smartphone Mockup Body Container - Bento Theme Style */}
      <div className="w-full max-w-[420px] min-h-screen sm:min-h-[820px] sm:max-h-[860px] bg-slate-50 sm:rounded-[40px] sm:border-[8px] sm:border-slate-900 shadow-2xl overflow-hidden flex flex-col relative sm:ring-4 sm:ring-slate-900/10">
        
        {/* Status Bar (Simulated Phone Header) */}
        <div className="bg-slate-100/90 h-8 px-6 flex justify-between items-center text-[10.5px] text-slate-500 font-bold select-none border-b border-slate-200/40">
          <span>{currentTime}</span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5 text-slate-400" />
            <Wifi className="w-3.5 h-3.5 text-slate-400" />
            <div className="flex items-center gap-0.5">
              <span className="text-[9px]">97%</span>
              <Battery className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Application Header */}
        <div className="bg-white/95 backdrop-blur px-6 py-4 flex items-center justify-between sticky top-0 z-40 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-500/20">
              <Bot className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-black text-slate-900 tracking-wide uppercase flex items-center gap-1">
                FF Coach AI
              </h1>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Free Fire Tuning Hub</p>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-slate-50 px-2.5 py-1.5 rounded-full border border-slate-100 text-[10px] font-bold text-blue-600">
            <Sparkles className="w-3 h-3 text-blue-600" /> Mode: {userProfile.preferredAiMode.toUpperCase()}
          </div>
        </div>

        {/* Scrollable Content Viewport */}
        <div className="flex-1 overflow-y-auto bg-slate-50 pt-2">
          {activeTab === 'home' && (
            <HomeTab 
              device={selectedDevice} 
              profile={userProfile} 
              onNavigateToOptimize={navigateToOptimizeFromHome} 
            />
          )}

          {activeTab === 'optimize' && (
            <OptimizeTab 
              device={selectedDevice} 
              onDeviceSelect={handleDeviceSelect} 
              profile={userProfile}
              step={optimizeStep}
              setStep={setOptimizeStep}
            />
          )}

          {activeTab === 'coach' && (
            <CoachTab 
              device={selectedDevice} 
              profile={userProfile} 
            />
          )}

          {activeTab === 'settings' && (
            <SettingsTab 
              profile={userProfile} 
              onProfileUpdate={handleProfileUpdate} 
            />
          )}
        </div>

        {/* Bottom Navigation Menu (Touch-Friendly) */}
        <div className="bg-white border-t border-slate-100 h-16 flex items-center justify-around px-2 sticky bottom-0 z-40 select-none pb-safe">
          {/* Tab 1: Home */}
          <button
            id="nav-home"
            onClick={() => {
              setActiveTab('home');
            }}
            className={`flex flex-col items-center justify-center w-16 py-1 gap-1 cursor-pointer transition-colors ${
              activeTab === 'home' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-500'
            }`}
          >
            <HomeIcon className="w-5 h-5" />
            <span className="text-[9px] font-extrabold uppercase tracking-wide">Home</span>
          </button>

          {/* Tab 2: Optimize */}
          <button
            id="nav-optimize"
            onClick={() => {
              setActiveTab('optimize');
              if (!selectedDevice) {
                setOptimizeStep(1);
              }
            }}
            className={`flex flex-col items-center justify-center w-16 py-1 gap-1 cursor-pointer transition-colors ${
              activeTab === 'optimize' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-500'
            }`}
          >
            <TargetIcon className="w-5 h-5" />
            <span className="text-[9px] font-extrabold uppercase tracking-wide">Optimize</span>
          </button>

          {/* Tab 3: AI Coach */}
          <button
            id="nav-coach"
            onClick={() => {
              setActiveTab('coach');
            }}
            className={`flex flex-col items-center justify-center w-16 py-1 gap-1 cursor-pointer transition-colors ${
              activeTab === 'coach' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-500'
            }`}
          >
            <CoachIcon className="w-5 h-5" />
            <span className="text-[9px] font-extrabold uppercase tracking-wide">AI Coach</span>
          </button>

          {/* Tab 4: Settings */}
          <button
            id="nav-settings"
            onClick={() => {
              setActiveTab('settings');
            }}
            className={`flex flex-col items-center justify-center w-16 py-1 gap-1 cursor-pointer transition-colors ${
              activeTab === 'settings' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-500'
            }`}
          >
            <SettingsIcon className="w-5 h-5" />
            <span className="text-[9px] font-extrabold uppercase tracking-wide">Settings</span>
          </button>
        </div>

        {/* Screen Decoration Bar */}
        <div className="absolute bottom-1 w-24 h-1 bg-slate-200 rounded-full left-1/2 -translate-x-1/2 hidden sm:block"></div>
      </div>
    </div>
  );
}
