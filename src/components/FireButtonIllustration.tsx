import React from 'react';

export default function FireButtonIllustration() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Wrong Method */}
      <div className="bg-red-50/70 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-2xl p-4 flex flex-col items-center text-center">
        <span className="bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 text-xs font-bold px-2.5 py-0.5 rounded-full mb-3 flex items-center gap-1">
          ❌ WRONG METHOD
        </span>
        
        {/* Visual Frame */}
        <div className="w-full h-32 bg-slate-900 rounded-xl relative overflow-hidden border border-slate-800 flex items-center justify-center">
          {/* Target head */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-[8px] text-zinc-400 font-bold">👤</div>
            <div className="w-6 h-8 bg-slate-800 rounded-t-lg mt-0.5"></div>
          </div>
          
          {/* Bullet tracer missing head */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <line x1="120" y1="105" x2="140" y2="10" stroke="#f87171" strokeWidth="2" strokeDasharray="3,3" />
            <circle cx="140" cy="10" r="3" fill="#f87171" className="animate-ping" />
          </svg>
          
          {/* Fire button - too large */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-11 h-11 rounded-full border-2 border-red-500 bg-red-500/20 flex items-center justify-center relative shadow-lg">
              <div className="w-5 h-5 rounded-full bg-red-600 animate-pulse"></div>
              {/* Giant drag arrow */}
              <div className="absolute -top-12 h-10 w-0.5 bg-red-500">
                <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-red-500 -rotate-45"></div>
              </div>
            </div>
            <span className="text-[9px] text-red-400 font-mono mt-1">Size: 75%</span>
          </div>
          
          {/* Status badge */}
          <div className="absolute top-2 right-2 bg-red-600/95 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
            Missed
          </div>
        </div>
        
        <p className="text-xs text-slate-600 mt-3 font-medium leading-relaxed">
          Button too large limits drag space. Crosshair gets stuck on chest or goes way over the head.
        </p>
      </div>

      {/* Correct Method */}
      <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4 flex flex-col items-center text-center ripple-pulse-effect">
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded-full mb-3 flex items-center gap-1">
          ✅ SWEET SPOT
        </span>
        
        {/* Visual Frame */}
        <div className="w-full h-32 bg-slate-900 rounded-xl relative overflow-hidden border border-slate-800 flex items-center justify-center">
          {/* Target head with red headshot indicator */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-red-600 border border-red-500 flex items-center justify-center text-[8px] text-white font-black animate-bounce">🎯</div>
            <div className="w-6 h-8 bg-slate-800 rounded-t-lg mt-0.5"></div>
          </div>
          
          {/* Bullet tracer locking on head */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <line x1="120" y1="110" x2="120" y2="28" stroke="#3b82f6" strokeWidth="2" />
            <circle cx="120" cy="28" r="4" fill="#3b82f6" />
            {/* Sparkle effect on head */}
            <circle cx="120" cy="28" r="8" stroke="#ef4444" strokeWidth="1" className="animate-ping" />
          </svg>
          
          {/* Fire button - optimized size */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-7 h-7 rounded-full border-2 border-blue-400 bg-blue-500/30 flex items-center justify-center relative shadow-md">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              {/* Perfect Short drag arrow */}
              <div className="absolute -top-7 h-6 w-0.5 bg-blue-400">
                <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-blue-400 -rotate-45"></div>
              </div>
            </div>
          </div>
          
          {/* Status badge */}
          <div className="absolute top-2 right-2 bg-blue-500/95 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse">
            Headshot
          </div>
        </div>
        
        <p className="text-xs text-slate-600 mt-3 font-medium leading-relaxed">
          Short, fast upward flick snaps direct to head. Maximizes screen area for precise swipe tracking.
        </p>
      </div>
    </div>
  );
}
