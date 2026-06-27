import React, { useState, useEffect } from 'react';
import { UserProfile, AICoachMode } from '../types';
import { User, Shield, Target, Flame, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

interface SettingsTabProps {
  profile: UserProfile;
  onProfileUpdate: (newProfile: UserProfile) => void;
}

const AI_MODES = [
  { id: 'friendly' as AICoachMode, label: '😊 Friendly Companion', desc: 'Encouraging, helpful, and sweet.' },
  { id: 'roast' as AICoachMode, label: '💀 Roast Mode', desc: 'Brutally honest, funny, and sarcastic.' },
  { id: 'pro' as AICoachMode, label: '🪖 Pro Coach', desc: 'Tactical, analytical, and tournament-focused.' },
  { id: 'hype' as AICoachMode, label: '😎 Hype Mode', desc: 'Streamer style, energetic, and ecstatic!' },
  { id: 'calm' as AICoachMode, label: '🧘 Calm Mode', desc: 'Tranquil, focused on breath and steady aim.' }
];

const POPULAR_WEAPONS = ['M1014 Shotgun', 'MP40 SMG', 'Desert Eagle', 'Woodpecker Marksman', 'AWM Sniper', 'AK47 Rifle', 'M1887 Shotgun'];

export default function SettingsTab({ profile, onProfileUpdate }: SettingsTabProps) {
  const [uid, setUid] = useState(profile.uid);
  const [nickname, setNickname] = useState(profile.nickname);
  const [favoriteWeapon, setFavoriteWeapon] = useState(profile.favoriteWeapon);
  const [preferredAiMode, setPreferredAiMode] = useState<AICoachMode>(profile.preferredAiMode);
  const [preferredPlaystyle, setPreferredPlaystyle] = useState(profile.preferredPlaystyle);
  const [showSavedToast, setShowSavedToast] = useState(false);

  useEffect(() => {
    setUid(profile.uid);
    setNickname(profile.nickname);
    setFavoriteWeapon(profile.favoriteWeapon);
    setPreferredAiMode(profile.preferredAiMode);
    setPreferredPlaystyle(profile.preferredPlaystyle);
  }, [profile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      uid,
      nickname: nickname || 'Survivor',
      favoriteWeapon,
      preferredAiMode,
      preferredPlaystyle
    };
    onProfileUpdate(updated);
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 2500);
  };

  return (
    <div className="flex flex-col gap-5 px-4 pb-20 animate-fade-in-up">
      <div className="flex items-center justify-between mt-2">
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-600" /> Settings & Profile
        </h2>
        <span className="text-xs bg-blue-50 text-blue-600 font-mono font-bold px-2.5 py-1 rounded-full border border-blue-100">
          v1.0.4-PWA
        </span>
      </div>

      <form onSubmit={handleSave} className="flex flex-col gap-5">
        {/* User Details card */}
        <div className="bg-white rounded-3xl p-5 shadow-sm text-slate-900 border border-slate-100 flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <User className="w-4 h-4 text-blue-600" />
            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Survivor Profile</h3>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500">Free Fire Nickname</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="e.g. FF_SniperGod"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-slate-800 text-sm font-bold shadow-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-500">Free Fire UID</label>
            <input
              type="text"
              value={uid}
              onChange={(e) => setUid(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g. 2847194829"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors text-slate-800 text-sm font-mono font-bold shadow-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500">Favorite Weapon</label>
              <select
                value={favoriteWeapon}
                onChange={(e) => setFavoriteWeapon(e.target.value)}
                className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 text-sm font-bold cursor-pointer shadow-sm"
              >
                {POPULAR_WEAPONS.map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-500">Playstyle Choice</label>
              <select
                value={preferredPlaystyle}
                onChange={(e) => setPreferredPlaystyle(e.target.value)}
                className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 text-sm font-bold cursor-pointer shadow-sm"
              >
                <option value="Aggressive Rusher">🏃 Aggressive Rusher</option>
                <option value="Rifler">🎯 Headshot Rifler</option>
                <option value="Sniper">🔭 Precision Sniper</option>
                <option value="Balanced">🛡 Balanced Player</option>
              </select>
            </div>
          </div>
        </div>

        {/* AI Personality card */}
        <div className="bg-white rounded-3xl p-5 shadow-sm text-slate-900 border border-slate-100 flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">AI Coach Personality</h3>
          </div>
          <p className="text-xs text-slate-400 font-medium leading-relaxed">
            Switching the coach mode alters how the AI delivers recommendations and answers your chat queries.
          </p>

          <div className="flex flex-col gap-2.5">
            {AI_MODES.map((mode) => {
              const isSelected = preferredAiMode === mode.id;
              return (
                <button
                  type="button"
                  key={mode.id}
                  onClick={() => setPreferredAiMode(mode.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50/70 text-blue-900 shadow-sm'
                      : 'border-slate-100 bg-slate-50 hover:bg-slate-100/70 text-slate-800 shadow-sm'
                  }`}
                >
                  <div className="flex-1">
                    <p className="text-sm font-extrabold flex items-center gap-1.5">
                      {mode.label}
                      {isSelected && (
                        <span className="text-[9px] bg-blue-600 text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest scale-90">
                          Active
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 font-bold">{mode.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <CheckCircle2 className="w-5 h-5" />
          Save Changes Locally
        </button>
      </form>

      {/* Toast alert */}
      {showSavedToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-black px-5 py-4 rounded-2xl shadow-xl flex items-center gap-2 animate-bounce z-50 whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Profile updated and saved to local storage!
        </div>
      )}

      {/* Developer note */}
      <div className="text-center text-[10px] text-slate-400 font-extrabold leading-normal px-4 mt-2">
        <p>🔒 100% Offline-Capable Local Storage. No personal data ever leaves your handset.</p>
        <p className="mt-1">Designed for professional Free Fire tournaments & community matches.</p>
      </div>
    </div>
  );
}
