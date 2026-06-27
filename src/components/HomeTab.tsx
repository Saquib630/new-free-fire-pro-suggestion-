import React from 'react';
import { Device, UserProfile } from '../types';
import { 
  Flame, Award, Target, Trophy, ChevronRight, User, ShieldCheck, 
  Sparkles, Crosshair, HelpCircle, ArrowRight, Star
} from 'lucide-react';

interface HomeTabProps {
  device: Device | null;
  profile: UserProfile;
  onNavigateToOptimize: () => void;
}

const FREE_FIRE_TIPS = [
  {
    title: '🔴 The J-Drag Secret Technique',
    desc: 'Whip your fire button down slightly, then instantly flick it straight upward in a J-shape. This tricks the auto-aim lock to skip chest-lock and snap directly to head coordinates.'
  },
  {
    title: '⚪ White Crosshair Positioning',
    desc: 'Keep your crosshair slightly to the left of the enemy’s shoulder, keeping it white. Once you initiate the drag swipe, it turns red and locks instantly onto the head with no recoil drift.'
  },
  {
    title: '💨 Resetting Recoil Bloom',
    desc: 'Do not spray continuously. Release your fire button after 3-4 bullets to reset weapon accuracy. This prevents bullet spread from flying wide of the enemy.'
  },
  {
    title: '🧴 Touch Screen Friction',
    desc: 'Make sure your thumb is completely dry. Professional players use a tiny splash of talcum powder or dedicated fiber finger sleeves to maintain perfectly consistent drag speed.'
  }
];

export default function HomeTab({ device, profile, onNavigateToOptimize }: HomeTabProps) {
  return (
    <div className="flex flex-col gap-5 px-4 pb-20 animate-fade-in-up">
      {/* Premium Survivor Greeting Card */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full -mr-8 -mt-8"></div>
        <div className="absolute left-1/3 bottom-0 w-24 h-24 bg-white/5 rounded-full -ml-8 -mb-8"></div>
        
        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-extrabold bg-white/20 text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Ranked S34
              </span>
              <h2 className="text-xl font-extrabold mt-1 tracking-tight">Survivor {profile.nickname}</h2>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <Trophy className="w-5 h-5 text-amber-300" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 mt-1">
            <div>
              <p className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Free Fire UID</p>
              <p className="text-xs font-mono font-bold mt-0.5">{profile.uid}</p>
            </div>
            <div>
              <p className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Favorite Armory</p>
              <p className="text-xs font-bold mt-0.5">{profile.favoriteWeapon}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIVE CALIBRATION SUMMARY */}
      {device ? (
        <div className="bg-white rounded-3xl p-5 shadow-sm text-slate-900 border border-slate-100 flex flex-col gap-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-blue-50 text-blue-600 rounded-xl">
                <Target className="w-4 h-4" />
              </span>
              <h3 className="font-extrabold text-sm text-slate-800 uppercase tracking-wider">Active Device Tuning</h3>
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
              Score: {device.gamingScore}/100
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Calibrated Handset</p>
              <p className="text-base font-extrabold text-slate-800">{device.brand} {device.model}</p>
            </div>
            <button
              onClick={onNavigateToOptimize}
              className="text-xs font-bold text-blue-600 flex items-center gap-0.5 cursor-pointer hover:underline"
            >
              Adjust Settings <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Grid summary */}
          <div className="grid grid-cols-3 gap-2.5 mt-1 bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">General</span>
              <p className="text-sm font-black text-slate-800 mt-0.5 font-mono">{device.sensitivity.general}</p>
            </div>
            <div className="text-center border-x border-slate-100">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Red Dot</span>
              <p className="text-sm font-black text-slate-800 mt-0.5 font-mono">{device.sensitivity.redDot}</p>
            </div>
            <div className="text-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Fire Button</span>
              <p className="text-sm font-black text-slate-800 mt-0.5 font-mono">{device.fireButtonSize}%</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-5 shadow-sm text-slate-900 border border-slate-100 text-center flex flex-col items-center py-6 gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <Crosshair className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-800">No Active Calibration</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-xs px-2 leading-relaxed">
              To unlock customized headshot sensitivities and optimized trigger button layouts, analyze your hardware.
            </p>
          </div>
          <button
            onClick={onNavigateToOptimize}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-5 rounded-xl transition-all shadow-md text-xs flex items-center gap-1.5 cursor-pointer"
          >
            Start Calibration Wizard <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* FREE FIRE MASTERCLASS TIPS */}
      <div className="flex flex-col gap-3.5 mt-2">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 pl-1">
          <Award className="w-4 h-4 text-blue-500" /> Pro Drag-Headshot Masterclass
        </h3>

        <div className="flex flex-col gap-3">
          {FREE_FIRE_TIPS.map((tip, index) => (
            <div 
              key={index}
              className="bg-white border border-slate-100/80 rounded-2xl p-4 flex flex-col gap-1.5 transition-all hover:border-blue-200 shadow-sm"
            >
              <h4 className="text-xs font-extrabold text-slate-800 tracking-wide">{tip.title}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Notice */}
      <div className="bg-white border border-slate-100 p-4 rounded-2xl flex gap-3 items-start shadow-sm">
        <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
        <div className="flex-1">
          <h4 className="text-xs font-bold text-slate-800">100% Anti-Ban Guarantee</h4>
          <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">
            We do NOT inject files, modify game memory, or use dangerous macro scripts. FF Coach AI only provides calculations and layout optimizations based on official guidelines.
          </p>
        </div>
      </div>
    </div>
  );
}
