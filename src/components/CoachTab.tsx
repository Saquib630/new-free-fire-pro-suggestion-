import React, { useState, useEffect, useRef } from 'react';
import { Device, UserProfile, AICoachMode } from '../types';
import { Send, Sparkles, MessageSquare, Bot, User, Trash2, Cpu } from 'lucide-react';

interface CoachTabProps {
  device: Device | null;
  profile: UserProfile;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

const PRESET_QUESTIONS = [
  { text: '💥 How do I drag for perfect One-Taps?', id: 'one-tap' },
  { text: '📱 Is my device DPI setting safe to modify?', id: 'dpi' },
  { text: '🎯 Best sensitivity for headshots?', id: 'headshot-sens' },
  { text: '🔥 How to position my fire button?', id: 'btn-pos' }
];

export default function CoachTab({ device, profile }: CoachTabProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load initial welcome message based on selected personality
  useEffect(() => {
    const welcomeText = getWelcomeMessage(profile.preferredAiMode, profile.nickname, device);
    setMessages([
      {
        id: 'welcome',
        sender: 'ai',
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [profile.preferredAiMode, device]);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getWelcomeMessage = (mode: AICoachMode, name: string, dev: Device | null) => {
    const deviceName = dev ? `${dev.brand} ${dev.model}` : 'your phone';
    switch (mode) {
      case 'roast':
        return `Oh look who crawled in! 💀 Hey ${name}. Ready to stop shooting the clouds? I see you are using ${deviceName}. Honestly, with your current skill level, even a quantum supercomputer couldn't fix your aim, but let's see if we can get you some pity-headshots! Ask me anything, or pick a preset below. 😭`;
      case 'pro':
        return `Greetings, ${name}. 🪖 Tactical AI Coach online. Analyzing hardware: ${deviceName}. For professional league gameplay, your setup requires strict drag velocity discipline. I am here to detail entry angles, crosshair placement, and trigger-button micro-adjustments. State your tactical query.`;
      case 'hype':
        return `LET'S FREAKING GOOO, ${name}!!! 🔥🔥🔥 Welcome to the ultimate aim-god sanctum! 🚀 Your ${deviceName} is absolutely CRANKED and ready to wipe squads! Let's get those red numbers blasting right now! Ask me anything, I am pumped! 💥💥`;
      case 'calm':
        return `Welcome, ${name}. 🧘 Take a slow breath. Let the tension leave your hands. Aim is not about speed; it is about absolute tranquility and perfect crosshair placement. Let's look at your ${deviceName} configuration together. Ask your question in peace.`;
      case 'friendly':
      default:
        return `Hey there, ${name}! 😊 I'm so happy to coach you today! Your ${deviceName} is super capable of hitting beautiful drag shots with the right setup. Don't worry if you miss some shots—we will practice and improve together! What would you like to learn first? 🌟`;
    }
  };

  const generateAIResponse = (questionId: string, customText: string): string => {
    const dName = device ? `${device.brand} ${device.model}` : 'your phone';
    const favWep = profile.favoriteWeapon;
    const mode = profile.preferredAiMode;

    // Direct text analysis
    let topic = questionId;
    if (!topic) {
      const txt = customText.toLowerCase();
      if (txt.includes('one') || txt.includes('tap') || txt.includes('shotgun') || txt.includes('m1014')) topic = 'one-tap';
      else if (txt.includes('dpi') || txt.includes('developer') || txt.includes('width')) topic = 'dpi';
      else if (txt.includes('sens') || txt.includes('general') || txt.includes('red') || txt.includes('look')) topic = 'headshot-sens';
      else if (txt.includes('button') || txt.includes('fire') || txt.includes('pos')) topic = 'btn-pos';
      else topic = 'general';
    }

    if (mode === 'roast') {
      switch (topic) {
        case 'one-tap':
          return `One-taps? 💀 With ${favWep}? First, make sure you aren't pointing at your own feet! For ${dName}, you need to make a fast 'J' motion with your fire button. But honestly, you drag so slowly that the enemy has time to buy a pass, eat a snack, and emote before you fire! Try a quick flick and pray!`;
        case 'dpi':
          return `DPI? Don't touch it unless you want to brick your precious ${dName}! 😭 You'll end up turning your display into a black screen, and your parents will roast you harder than I do. Use our custom ${device ? device.sensitivity.general : '95'} general sensitivity instead of messing with system files!`;
        case 'headshot-sens':
          return `Your sensitivity is set to default, which is why your crosshair is glued to the enemy's stomach! 💀 For ${dName}, crank your General to ${device ? device.sensitivity.general : '96'} and Red Dot to ${device ? device.sensitivity.redDot : '92'}. If you still can't hit, it's a finger issue, not a phone issue!`;
        case 'btn-pos':
          return `Button position? You probably have it right in the middle of the screen like a newbie! 💀 Put that fire button at ${device ? device.fireButtonSize : '43'}% size and drag it to the bottom-right margin. Stop using a 100% button size, you aren't playing with giant boxing gloves!`;
        default:
          return `I read your message and my circuits literally melted. 💀 Play Free Fire on ${dName} with actual focus! Practice in the training ground for 10 minutes instead of complaining! Ask a real question or select a quick option!`;
      }
    } else if (mode === 'pro') {
      switch (topic) {
        case 'one-tap':
          return `Tactical analysis for One-Taps: Using ${favWep} on ${dName} requires 'White Crosshair' locking. Place the crosshair just outside the enemy shoulder line. Once it turns red, pull the fire button down slightly and then whip it straight upward. This J-drag technique overrides the target-lock on the chest and forces a head confirmation.`;
        case 'dpi':
          return `Hardware recommendation: Do not increase your device DPI. On ${dName}, changing DPI degrades touch coordinate grid accuracy, causing aiming micro-jitter. Our recommended sensitivity of ${device ? device.sensitivity.general : '92'} General provides optimal virtual speed without risking software crashes.`;
        case 'headshot-sens':
          return `Optimal Sensitivity matrix for ${dName}: General should be ${device ? device.sensitivity.general : '90'} for 120Hz/90Hz screens to prevent over-aiming. Red Dot must remain at ${device ? device.sensitivity.redDot : '86'} to establish a tight drag-cone. Scope values: 2x at ${device ? device.sensitivity.scope2x : '82'}% and 4x at ${device ? device.sensitivity.scope4x : '78'}% to resist recoil patterns.`;
        case 'btn-pos':
          return `Ergonomic spacing: Fire button must be calibrated to ${device ? device.fireButtonSize : '43'}% size and mapped to the lower right sector. This guarantees 2.5 inches of clean vertical touch-surface. Tap the button at its lowest center point and drag strictly upwards.`;
        default:
          return `Understood. For ${dName} performance optimization, ensure background applications are cleared to free RAM. Maintain a clean, dry thumb surface. Consistent touch friction is as important as sensitivity values.`;
      }
    } else if (mode === 'hype') {
      switch (topic) {
        case 'one-tap':
          return `OH MY GOD! ONE-TAPS ARE THE GOAL! 🔥 Direct red numbers only! With your favorite ${favWep}, it's all about that RAPID FLICK! Put your crosshair right next to their neck, and then BAM! Slam that fire button straight up like you're launching a rocket! No holding back, absolute speed! 🚀💥`;
        case 'dpi':
          return `DPI INQUIRY! 🚀 Listen, some streamers tell you to crank it to 900, but they want you to break your phone! 😂 Your ${dName} is ALREADY A BEAST! Keep DPI stock, use our custom ${device ? device.sensitivity.general : '94'} General Sensitivity, and let the hardware do the heavy lifting! CHICKEN DINNER READY! 🔥`;
        case 'headshot-sens':
          return `CRANK THOSE NUMBERS UP! ⚡ For ${dName}, you want that butter-smooth 360 drag! Set General to ${device ? device.sensitivity.general : '95'} and Red Dot to ${device ? device.sensitivity.redDot : '91'}! Your screen is going to slide so fast they won't even see you coming! BOOM! HEADSHOT! 🎯🔥`;
        case 'btn-pos':
          return `FIRE BUTTON LOCATION! 🔥 Make that bad boy exactly ${device ? device.fireButtonSize : '43'}%! That is the ultimate secret size used by Brazilian tournament gods! Place it lower right, giving your thumb infinite runway to drag upwards! Go try it NOW! 🎮💎`;
        default:
          return `WOAH! THAT'S AN AMAZING QUESTION! 🔥 Free Fire on ${dName} is going to feel like a completely different game with these setups. Keep the energy high, keep dragging, and let's conquer the ranks together! LET'S GOOO! 👑`;
      }
    } else if (mode === 'calm') {
      switch (topic) {
        case 'one-tap':
          return `To perform a steady one-tap with the ${favWep}, avoid frantic swiping. Position your crosshair at head level *before* you scope or shoot. Gently squeeze the fire button with a micro-flick. Let the recoil naturally carry the second bullet into the head. Stay calm.`;
        case 'dpi':
          return `There is no need to modify your system DPI. It creates visual distortion and unstable frame rates on your beautiful ${dName}. Trust your native touch responsiveness and let your muscle memory adjust to our steady ${device ? device.sensitivity.general : '92'} sensitivity. peace of mind is your best setting.`;
        case 'headshot-sens':
          return `A stable mind requires stable sensitivity. For ${dName}, we recommend keeping General at ${device ? device.sensitivity.general : '91'} and Red Dot at ${device ? device.sensitivity.redDot : '87'}. This moderation avoids chaotic screen shaking and permits clean, rhythmic drag patterns.`;
        case 'btn-pos':
          return `Place your fire button in a comfortable, neutral position in the bottom-right quadrant, sized to ${device ? device.fireButtonSize : '44'}%. Relax your hand. Pulling the button upwards should feel like a light, effortless brush.`;
        default:
          return `Aim is a reflection of focus. Avoid tension in your shoulders. Clear your mind, take a deep breath, and let the crosshair glide naturally to the target.`;
      }
    } else {
      // Friendly Companion
      switch (topic) {
        case 'one-tap':
          return `Aww, one-taps are so satisfying! 😍 Since you love using the ${favWep}, here's a super friendly tip: try starting your crosshair just below the enemy's feet. Drag the fire button straight up quickly! On your ${dName}, this makes the crosshair snap beautifully onto the chest and slide up to the head for that sweet red hit! You got this! 🌟`;
        case 'dpi':
          return `Great question! 😊 Actually, I don't recommend changing your phone's DPI in Developer Options. It can sometimes make other apps look tiny or make your ${dName} run hot. Our custom sensitivity of ${device ? device.sensitivity.general : '94'} General is perfectly balanced so you get that super fast swipe speed safely! 📱✨`;
        case 'headshot-sens':
          return `Here are the magical numbers for your ${dName}! ⭐ Set your General Sensitivity to ${device ? device.sensitivity.general : '95'} and Red Dot to ${device ? device.sensitivity.redDot : '90'}. This makes swipe movements super responsive, helping you track moving opponents smoothly! Give it a try, you will do amazing! 🥰`;
        case 'btn-pos':
          return `Finding the perfect button spot is key! 🎯 Try setting your fire button size to ${device ? device.fireButtonSize : '43'}% and dragging it slightly lower in your bottom-right corner. This gives you plenty of screen space to drag your thumb upwards for easy headshots! Good luck! 🌸`;
        default:
          return `That's a very interesting question! 🌟 Practicing on your ${dName} in the training ground for just 5 minutes a day will help build your muscle memory. Let me know how else I can help you succeed!`;
      }
    }
  };

  const handleSendMessage = (text: string, isPreset = false) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate reply delay
    setTimeout(() => {
      const replyText = generateAIResponse(isPreset ? text : '', text);
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const clearChat = () => {
    const welcomeText = getWelcomeMessage(profile.preferredAiMode, profile.nickname, device);
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'ai',
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-h-[700px] bg-white rounded-3xl overflow-hidden border border-slate-100 mx-3 shadow-md animate-fade-in-up">
      {/* Header */}
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center relative">
            <Bot className="w-5 h-5 text-blue-600" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white"></div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-extrabold text-slate-900">AI Coach</span>
              <span className="text-[9px] font-extrabold uppercase bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded tracking-wide border border-blue-100">
                {profile.preferredAiMode}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 flex items-center gap-1 font-bold">
              <Cpu className="w-3 h-3 text-slate-400" /> Calibrated for {device ? device.model : 'Universal'}
            </p>
          </div>
        </div>
        <button
          onClick={clearChat}
          title="Clear Chat History"
          className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-white">
        {messages.map((msg) => {
          const isAI = msg.sender === 'ai';
          return (
            <div
              key={msg.id}
              className={`flex gap-2.5 max-w-[85%] ${
                isAI ? 'self-start' : 'self-end flex-row-reverse'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs ${
                  isAI
                    ? 'bg-blue-50 border border-blue-100 text-blue-600'
                    : 'bg-slate-100 text-slate-500 border border-slate-200/50'
                }`}
              >
                {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              
              <div className="flex flex-col gap-1">
                <div
                  className={`p-3.5 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm ${
                    isAI
                      ? 'bg-slate-50 border border-slate-100 text-slate-700 rounded-tl-none'
                      : 'bg-blue-600 text-white rounded-tr-none'
                  }`}
                >
                  {msg.text}
                </div>
                <span className={`text-[9px] text-slate-400 font-mono font-extrabold ${isAI ? 'self-start pl-1' : 'self-end pr-1'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex gap-2.5 max-w-[80%] self-start">
            <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
              <Bot className="w-4 h-4 animate-bounce" />
            </div>
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl rounded-tl-none flex items-center gap-1 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Replies presets */}
      <div className="px-3 pb-2 pt-2 border-t border-slate-100 bg-slate-50/60 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none">
        {PRESET_QUESTIONS.map((q) => (
          <button
            key={q.id}
            onClick={() => handleSendMessage(q.text, true)}
            disabled={isTyping}
            className="inline-block bg-white hover:bg-slate-50 border border-slate-150 text-slate-700 rounded-full px-3.5 py-1.5 text-[10px] font-bold shadow-sm transition-all shrink-0 cursor-pointer disabled:opacity-50"
          >
            {q.text}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="p-3 border-t border-slate-100 bg-slate-50 flex gap-2 items-center">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
          placeholder={`Type message to AI Coach (${profile.preferredAiMode})...`}
          disabled={isTyping}
          className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-bold disabled:opacity-50 shadow-sm"
        />
        <button
          onClick={() => handleSendMessage(inputText)}
          disabled={!inputText.trim() || isTyping}
          className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white p-2.5 rounded-xl transition-all shadow-md shrink-0 flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:bg-slate-100 disabled:text-slate-400"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
