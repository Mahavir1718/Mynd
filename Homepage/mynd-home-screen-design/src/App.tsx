import { useEffect, useState } from 'react';
import Toto from './components/Toto';
import FinanceScreen from './screens/FinanceScreen';
import TotoScreen from './screens/TotoScreen';

/* ========================================================================
   TIME-BASED THEME
======================================================================== */
type TimePhase = 'morning' | 'afternoon' | 'evening' | 'night';
type AppScreen = 'home' | 'toto' | 'finance';

function getPhase(): TimePhase {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'morning';
  if (h >= 12 && h < 17) return 'afternoon';
  if (h >= 17 && h < 20) return 'evening';
  return 'night';
}

const PHASE_DATA: Record<TimePhase, {
  bg: string;
  greeting: string;
  icon: string;
  quote: string;
  author: string;
  accent: string;
}> = {
  morning: {
    bg: 'bg-morning',
    greeting: 'Good Morning',
    icon: '☀️',
    quote: 'You do not rise to the level of your goals. You fall to the level of your systems.',
    author: 'James Clear',
    accent: 'from-orange-300/40 to-amber-200/20',
  },
  afternoon: {
    bg: 'bg-afternoon',
    greeting: 'Good Afternoon',
    icon: '🌤️',
    quote: 'Action is the foundational key to all success. Start before you feel ready.',
    author: 'Pablo Picasso',
    accent: 'from-violet-400/40 to-indigo-300/20',
  },
  evening: {
    bg: 'bg-evening',
    greeting: 'Good Evening',
    icon: '🌅',
    quote: 'Rest is not idleness. It is the soul catching up with the body.',
    author: 'John Lubbock',
    accent: 'from-pink-400/40 to-amber-300/20',
  },
  night: {
    bg: 'bg-night',
    greeting: 'Good Night',
    icon: '🌙',
    quote: 'Finish each day and be done with it. Tomorrow is a new beginning.',
    author: 'Ralph Waldo Emerson',
    accent: 'from-indigo-500/40 to-purple-400/20',
  },
};

/* ========================================================================
   HERO SECTION (MATCHING REFERENCE IMAGE)
======================================================================== */
function Hero({ phase, userName }: { phase: TimePhase; userName: string }) {
  const data = PHASE_DATA[phase];

  // Specific quote as requested in the reference image
  const displayQuote = "Small disciplines repeated daily lead to extraordinary results.";

  return (
    <section className="relative overflow-hidden rounded-[32px] mx-4 mt-4 pt-10 pb-8 bg-gradient-to-b from-[#1c183a] via-[#16122d] to-[#120e25] border border-white/5 shadow-2xl">
      {/* Dynamic atmospheric ambient glow in corner */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-purple-900/10 blur-2xl" />

      {/* Hero content exactly styled like reference image */}
      <div className="relative z-10 px-6">
        <div className="flex items-center gap-5">
          {/* Toto Panda mascot on the top left */}
          <div className="shrink-0 relative">
            {/* Soft background aura behind Toto */}
            <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-xl animate-pulse" />
            <Toto variant="head" size={82} className="relative z-10" />
          </div>

          {/* Greeting text on the right */}
          <div className="flex-1">
            <h1 className="font-heading text-2xl font-bold leading-tight text-white/95 tracking-wide">
              {data.greeting},<br />
              <span className="text-white drop-shadow-sm font-extrabold flex items-center gap-1.5 mt-0.5">
                {userName} <span className="text-xl inline-block animate-float">{data.icon}</span>
              </span>
            </h1>
          </div>
        </div>

        {/* Elegant Quote Section */}
        <div className="mt-8 px-1">
          <p className="font-body text-[15px] font-medium leading-relaxed text-zinc-300 italic opacity-95">
            "{displayQuote}"
          </p>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================
   THREE STAT BOXES SECTION (MATCHES PHOTO STYLE - NO MOMENTUM SCORE)
======================================================================== */
function StatBoxes() {
  const stats = [
    {
      id: 'tasks',
      label: 'TASKS COMPLETED',
      value: '18',
      desc: 'completed',
      icon: (
        <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
          <svg className="w-4.5 h-4.5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
      )
    },
    {
      id: 'saved',
      label: 'MONEY SAVED',
      value: '₹4,500',
      desc: 'saved this week',
      icon: (
        <div className="w-9 h-9 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
          <span className="text-base">💰</span>
        </div>
      )
    },
    {
      id: 'workouts',
      label: 'WORKOUTS DONE',
      value: '4',
      desc: 'workouts completed',
      icon: (
        <div className="w-9 h-9 rounded-full bg-pink-500/10 flex items-center justify-center border border-pink-500/20">
          <span className="text-base">🏋️</span>
        </div>
      )
    }
  ];

  return (
    <section className="px-4 mt-6 grid grid-cols-3 gap-3 animate-fade-up">
      {stats.map((item) => (
        <div 
          key={item.id} 
          className="rounded-[22px] bg-[#121216] border border-white/[0.04] p-4 flex flex-col items-center justify-center text-center shadow-lg shadow-black/40 transition hover:bg-[#16161c] hover:border-white/[0.08]"
        >
          {/* Icon */}
          <div className="mb-2">
            {item.icon}
          </div>
          
          {/* Main big value */}
          <div className="flex items-baseline justify-center">
            <span className="font-heading text-lg font-extrabold text-white tracking-tight">{item.value}</span>
          </div>

          {/* Subtitle label */}
          <span className="font-heading text-[9px] font-bold text-zinc-400 tracking-wider mt-1">{item.label}</span>
          <span className="font-body text-[8px] text-zinc-500 mt-0.5">{item.desc}</span>
        </div>
      ))}
    </section>
  );
}

/* ========================================================================
   SECTION: TODAY'S PLAN (TABBED INTERFACE)
======================================================================== */
interface Task {
  id: string;
  time: string;
  title: string;
  done: boolean;
}

function TodaysPlan() {
  const [activeTab, setActiveTab] = useState<'professional' | 'personal'>('professional');
  const [professional, setProfessional] = useState<Task[]>([
    { id: 'p1', time: '11:00 AM', title: 'Product Review', done: false },
    { id: 'p2', time: '2:00 PM', title: 'Assignment Submission', done: true },
    { id: 'p3', time: '4:30 PM', title: 'Client Sync Call', done: false },
  ]);
  const [personal, setPersonal] = useState<Task[]>([
    { id: 'r1', time: '6:00 PM', title: 'Gym Session', done: false },
    { id: 'r2', time: '8:30 PM', title: 'Call Parents', done: false },
    { id: 'r3', time: '10:00 PM', title: 'Read 20 pages', done: false },
  ]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('12:00 PM');

  const startEdit = (t: Task) => {
    setEditingId(t.id);
    setEditingValue(t.title);
  };

  const commitEdit = (setter: React.Dispatch<React.SetStateAction<Task[]>>) => {
    if (editingId && editingValue.trim()) {
      setter(list => list.map(t => t.id === editingId ? { ...t, title: editingValue } : t));
    }
    setEditingId(null);
    setEditingValue('');
  };

  const toggleDone = (id: string, setter: React.Dispatch<React.SetStateAction<Task[]>>) => {
    setter(list => list.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      time: newTaskTime,
      title: newTaskTitle,
      done: false
    };

    if (activeTab === 'professional') {
      setProfessional(prev => [...prev, newTask]);
    } else {
      setPersonal(prev => [...prev, newTask]);
    }

    setNewTaskTitle('');
  };

  const activeList = activeTab === 'professional' ? professional : personal;
  const activeSetter = activeTab === 'professional' ? setProfessional : setPersonal;
  const accentColor = activeTab === 'professional' ? 'bg-violet-500' : 'bg-pink-500';

  return (
    <Section title="Today's Mission" icon="🎯" accentIcon>
      <div className="rounded-[28px] bg-[#121215] border border-white/[0.04] p-5 shadow-xl relative overflow-hidden">
        {/* Soft layout decorative glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 blur-2xl pointer-events-none" />

        {/* Tab Header Selector */}
        <div className="flex bg-[#18181c] p-1.5 rounded-2xl mb-5 border border-white/[0.02] relative">
          <button
            onClick={() => setActiveTab('professional')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-heading text-xs font-bold transition-all relative z-10 ${
              activeTab === 'professional' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span>💼</span>
            <span>Professional</span>
            <span className="text-[10px] bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-full border border-violet-500/10">
              {professional.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('personal')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-heading text-xs font-bold transition-all relative z-10 ${
              activeTab === 'personal' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span>🏡</span>
            <span>Personal</span>
            <span className="text-[10px] bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full border border-pink-500/10">
              {personal.length}
            </span>
          </button>

          {/* Absolute slide backdrop */}
          <div
            className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl bg-[#23232c] border border-white/[0.05] transition-all duration-300 shadow-md ${
              activeTab === 'professional' ? 'left-1.5' : 'left-[50%]'
            }`}
          />
        </div>

        {/* Tasks List */}
        <div className="space-y-2.5">
          {activeList.map(t => (
            <div key={t.id} className="group flex items-center gap-3 rounded-2xl bg-[#18181c]/60 hover:bg-[#1c1c22] border border-white/[0.02] px-4 py-3 transition-all">
              <button
                onClick={() => toggleDone(t.id, activeSetter)}
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                  t.done ? `${accentColor} border-transparent` : 'border-white/20 hover:border-white/40'
                }`}
              >
                {t.done && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
              <span className="font-body text-xs font-semibold text-zinc-500 w-16 shrink-0">{t.time}</span>
              {editingId === t.id ? (
                <input
                  autoFocus
                  value={editingValue}
                  onChange={e => setEditingValue(e.target.value)}
                  onBlur={() => commitEdit(activeSetter)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') commitEdit(activeSetter);
                    if (e.key === 'Escape') { setEditingId(null); setEditingValue(''); }
                  }}
                  className="flex-1 bg-transparent font-body text-sm text-white border-b border-violet-400/50 focus:border-violet-400"
                />
              ) : (
                <span
                  onClick={() => startEdit(t)}
                  className={`flex-1 font-body text-sm cursor-text transition-colors ${t.done ? 'text-zinc-600 line-through' : 'text-white/90'}`}
                >
                  {t.title}
                </span>
              )}
            </div>
          ))}

          {activeList.length === 0 && (
            <div className="text-center py-8">
              <p className="font-body text-sm text-zinc-500">All tasks completed! Feel free to rest 🌸</p>
            </div>
          )}
        </div>

        {/* Add Task Quick Bar */}
        <form onSubmit={handleAddTask} className="mt-5 pt-4 border-t border-white/[0.03] flex items-center gap-2">
          <input
            type="text"
            placeholder="Add quick task directly..."
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            className="flex-1 bg-[#18181c] border border-white/[0.03] text-sm text-white rounded-xl px-4 py-3 placeholder:text-zinc-600 focus:border-violet-500/50 focus:bg-[#1a1a22] transition-all"
          />
          <select 
            value={newTaskTime} 
            onChange={e => setNewTaskTime(e.target.value)}
            className="bg-[#18181c] border border-white/[0.03] text-xs text-zinc-400 rounded-xl px-3 py-3 focus:border-violet-500/50 transition-all outline-none"
          >
            {['08:00 AM', '09:30 AM', '11:00 AM', '12:00 PM', '02:00 PM', '04:30 PM', '06:00 PM', '08:00 PM', '10:00 PM'].map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
          <button 
            type="submit"
            className="w-11 h-11 rounded-xl bg-violet-600 hover:bg-violet-500 flex items-center justify-center font-heading text-lg font-bold text-white transition-all shadow-md active:scale-95"
          >
            +
          </button>
        </form>
      </div>
    </Section>
  );
}

// WeeklyWins component removed as per user's design preference

/* ========================================================================
   SECTION: FINANCE PULSE
======================================================================== */
/* ========================================================================
   SECTION: FINANCE PULSE (MATCHES PROVIDED SCREENSHOT EXACTLY)
======================================================================== */
function FinancePulse() {
  const spent = 18200;
  const budget = 40000;
  const remaining = budget - spent;
  const pct = Math.min((spent / budget) * 100, 100);

  return (
    <div className="rounded-[28px] bg-[#121215] border border-white/[0.04] p-6 shadow-xl relative overflow-hidden transition duration-300 hover:border-white/[0.07]">
      {/* Soft violet backdrop glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />

      {/* Internal header matching Photo 2 */}
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/[0.03]">
        <div className="flex items-center gap-2">
          <span className="text-sm">💳</span>
          <span className="font-heading text-sm font-bold text-white">Financial Pulse</span>
        </div>
        <button className="font-body text-xs text-zinc-400 hover:text-zinc-200 transition">Details</button>
      </div>

      {/* Monthly Budget Title & Progress Row */}
      <div className="flex items-center justify-between mb-2">
        <span className="font-heading text-[11px] font-bold text-zinc-400 tracking-wider">MONTHLY BUDGET</span>
        <span className="font-heading text-[11px] font-bold text-zinc-400 tracking-wider">Remaining</span>
      </div>

      {/* Values Row */}
      <div className="flex items-baseline justify-between mb-4">
        <div className="flex items-baseline gap-1">
          <span className="font-heading text-2xl font-extrabold text-white">₹{spent.toLocaleString('en-IN')}</span>
          <span className="font-body text-xs text-zinc-500 font-semibold">/ ₹{budget.toLocaleString('en-IN')}</span>
        </div>
        <span className="font-heading text-base font-extrabold text-emerald-400">₹{remaining.toLocaleString('en-IN')}</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 rounded-full bg-zinc-800/60 overflow-hidden mb-6">
        <div 
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Friends Owe & Reimbursement Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-2xl bg-zinc-900/40 border border-white/[0.03] p-4 flex flex-col justify-between">
          <span className="font-heading text-[10px] font-bold text-zinc-400 tracking-wider uppercase">Friends owe you</span>
          <span className="font-heading text-xl font-extrabold text-white mt-1">₹4,200</span>
          <span className="font-body text-[10px] text-zinc-500 font-medium mt-1">3 people</span>
        </div>
        <div className="rounded-2xl bg-zinc-900/40 border border-white/[0.03] p-4 flex flex-col justify-between">
          <span className="font-heading text-[10px] font-bold text-zinc-400 tracking-wider uppercase">Reimbursements</span>
          <span className="font-heading text-xl font-extrabold text-white mt-1">₹2,150</span>
          <span className="font-body text-[10px] text-zinc-500 font-medium mt-1">2 pending</span>
        </div>
      </div>

      {/* Upcoming Payments Header */}
      <div className="border-t border-white/[0.03] pt-4 mb-3">
        <span className="font-heading text-[11px] font-bold text-zinc-400 tracking-wider uppercase">Upcoming Payments</span>
      </div>

      {/* Payments List */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-2xl bg-zinc-900/30 border border-white/[0.02] p-3 hover:bg-zinc-900/50 transition">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center font-heading text-sm font-black text-rose-500">
              N
            </div>
            <div>
              <p className="font-heading text-xs font-bold text-white">Netflix</p>
              <p className="font-body text-[10px] text-zinc-500">in 2 days</p>
            </div>
          </div>
          <span className="font-heading text-xs font-extrabold text-white">₹649</span>
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-zinc-900/30 border border-white/[0.02] p-3 hover:bg-zinc-900/50 transition">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-heading text-sm font-black text-emerald-500">
              S
            </div>
            <div>
              <p className="font-heading text-xs font-bold text-white">Spotify</p>
              <p className="font-body text-[10px] text-zinc-500">tomorrow</p>
            </div>
          </div>
          <span className="font-heading text-xs font-extrabold text-white">₹119</span>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================
   SECTION: HEALTH PULSE (MATCHES PROVIDED SCREENSHOT EXACTLY)
======================================================================== */
function HealthPulse() {
  const [water, setWater] = useState(1.5);
  const waterGoal = 3;
  const pct = Math.min((water / waterGoal) * 100, 100);

  const addWater = () => {
    setWater(w => parseFloat((w + 0.25).toFixed(2)));
  };

  return (
    <div className="rounded-[28px] bg-[#121215] border border-white/[0.04] p-6 shadow-xl relative overflow-hidden transition duration-300 hover:border-white/[0.07]">
      {/* Soft hydration light-blue background glow */}
      <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-sky-500/5 blur-3xl pointer-events-none" />

      {/* Internal header matching Photo 1 */}
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/[0.03]">
        <div className="flex items-center gap-2">
          <span className="text-sm">❤️</span>
          <span className="font-heading text-sm font-bold text-white">Health Pulse</span>
        </div>
        <button className="font-body text-xs text-zinc-400 hover:text-zinc-200 transition">Log</button>
      </div>

      {/* 1. Hydration Block */}
      <div className="flex items-center gap-6 mb-6">
        {/* Elegant capsule-shaped water cup exactly styled as in screenshot */}
        <div className="w-20 h-28 rounded-b-2xl rounded-t-lg border-2 border-zinc-700/50 bg-[#16161c] relative overflow-hidden flex items-end">
          <div 
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sky-600 to-sky-400 transition-all duration-500"
            style={{ height: `${pct}%` }}
          />
          {/* Gloss reflection line */}
          <div className="absolute top-2 left-2 w-1.5 h-14 bg-white/10 rounded-full" />
          <div className="absolute inset-0 flex items-center justify-center font-heading text-[10px] font-black text-white/30 tracking-widest uppercase pointer-events-none">
            WATER
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-xs text-sky-400">💧</span>
            <span className="font-heading text-[10px] font-extrabold text-sky-400/80 tracking-wider">HYDRATION</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-heading text-2xl font-extrabold text-white">{water}L</span>
            <span className="font-body text-xs text-zinc-500 font-semibold">/ {waterGoal}L</span>
          </div>
          {/* Interactive '+ 250ml' button styled exactly as screenshot */}
          <button 
            onClick={addWater}
            className="mt-3.5 bg-[#232742] hover:bg-[#2b2f54] text-sky-300 hover:text-white font-body text-xs font-bold px-4 py-2 rounded-full border border-sky-500/10 flex items-center gap-1.5 shadow-sm transition active:scale-95"
          >
            <span>+ 250ml</span>
          </button>
        </div>
      </div>

      {/* 2. Sleep Intelligence Block */}
      <div className="border-t border-white/[0.03] pt-5 mb-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-indigo-300 text-sm">🌙</span>
            <span className="font-heading text-sm font-bold text-white">Sleep Intelligence</span>
          </div>
          <span className="font-heading text-[11px] font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-400/10 px-2 py-1 rounded-full">
            7h 20m avg
          </span>
        </div>

        <div className="rounded-2xl bg-[#171721] border border-indigo-400/10 p-4 relative overflow-hidden">
          <div className="absolute -top-10 -right-8 w-28 h-28 rounded-full bg-indigo-500/15 blur-2xl" />
          <div className="relative flex items-end justify-between gap-3">
            <div>
              <p className="font-body text-[10px] font-bold uppercase tracking-wider text-zinc-500">Recovery quality</p>
              <p className="font-heading mt-1 text-3xl font-extrabold text-white">86<span className="text-sm text-zinc-500">/100</span></p>
              <p className="font-body mt-1 text-[10px] text-zinc-500">Deep sleep improved 18% this week.</p>
            </div>
            <div className="h-24 flex-1 min-w-0">
              <svg viewBox="0 0 210 92" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="sleepFill" x1="0" x2="1" y1="0" y2="0">
                    <stop stopColor="#6366F1" />
                    <stop offset="1" stopColor="#A78BFA" />
                  </linearGradient>
                </defs>
                {[18, 38, 58, 78].map(y => <line key={y} x1="0" y1={y} x2="210" y2={y} stroke="rgba(255,255,255,0.05)" />)}
                {[54, 42, 62, 35, 30, 44, 26].map((height, index) => (
                  <rect key={index} x={index * 30 + 6} y={86 - height} width="14" height={height} rx="7" fill="rgba(167,139,250,0.18)" />
                ))}
                <path d="M10 62 C34 48 48 66 70 44 C94 20 108 36 132 28 C156 20 174 38 202 18" stroke="url(#sleepFill)" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M10 62 C34 48 48 66 70 44 C94 20 108 36 132 28 C156 20 174 38 202 18 L202 90 L10 90 Z" fill="rgba(139,92,246,0.12)" />
                <circle cx="202" cy="18" r="5" fill="#A78BFA" className="animate-pulse" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Gym / Exercise Streak Block */}
      <div className="border-t border-white/[0.03] pt-5 mb-5">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <span className="text-purple-400 text-sm">🏋️</span>
            <span className="font-heading text-sm font-bold text-white">Gym / Exercise Streak</span>
          </div>
          <span className="font-heading text-[11px] font-bold text-amber-400/90 flex items-center gap-1">
            🔥 4 days
          </span>
        </div>

        {/* Week circles */}
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
            const active = idx < 4; // Mon, Tue, Wed, Thu checked
            return (
              <div key={day} className="flex flex-col items-center gap-1.5">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  active 
                    ? 'bg-violet-500 border border-violet-400 shadow-md shadow-violet-500/20' 
                    : 'bg-[#18181c] border border-white/[0.03]'
                }`}>
                  {active ? (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <span className="font-heading text-[10px] font-bold text-zinc-600">{day[0]}</span>
                  )}
                </div>
                <span className="font-body text-[9px] text-zinc-500 font-semibold">{day}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ['Strength', '2x'],
            ['Cardio', '1x'],
            ['Mobility', '1x'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-white/[0.03] border border-white/[0.03] px-3 py-2 text-center">
              <p className="font-heading text-sm font-bold text-white">{value}</p>
              <p className="font-body text-[9px] text-zinc-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Weight Goal Block */}
      <div className="border-t border-white/[0.03] pt-5 mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 text-sm">📈</span>
            <span className="font-heading text-xs font-bold text-white">Weight Goal</span>
          </div>
          <span className="font-heading text-xs font-extrabold text-emerald-400">
            82kg → <span className="text-white bg-emerald-500/20 px-2 py-0.5 rounded-md border border-emerald-500/20">75kg</span>
          </span>
        </div>

        {/* Simple progress bar */}
        <div className="w-full h-1.5 rounded-full bg-zinc-800/60 overflow-hidden mb-2">
          <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full" style={{ width: '55%' }} />
        </div>
        <p className="font-body text-[10px] text-zinc-500 font-semibold">
          3kg down · <span className="text-zinc-400">4kg to go</span>
        </p>
      </div>

      {/* 4. Banner Alert at Bottom */}
      <div className="rounded-2xl bg-[#141b2e] border border-sky-500/10 p-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm">💧</span>
          <span className="font-body text-[11px] text-sky-200 font-semibold">
            Only 1.5L more water today to hit your goal!
          </span>
        </div>
        <span className="text-sky-400 text-xs font-bold">▲</span>
      </div>
    </div>
  );
}

/* ========================================================================
   SECTION: SCHEDULE TIMELINE (NEWLY ADDED)
======================================================================== */
function Schedule() {
  const [events, setEvents] = useState([
    { id: '1', time: '09:30 AM', title: 'Daily Engineering Sync', type: 'professional', desc: 'Sync with frontend team on Toto engine' },
    { id: '2', time: '01:00 PM', title: 'Lunch with Arjun & Priya', type: 'personal', desc: 'Healthy Mediterranean bowl' },
    { id: '3', time: '04:00 PM', title: 'Toto design review session', type: 'professional', desc: 'Verify eye tracking with mascot' },
    { id: '4', time: '07:30 PM', title: 'Cardio & Strength Workout', type: 'personal', desc: 'Hit the gym for 45 minutes' },
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('02:00 PM');
  const [newType, setNewType] = useState('professional');

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item = {
      id: Math.random().toString(),
      time: newTime,
      title: newTitle,
      type: newType,
      desc: newType === 'professional' ? 'Direct priority task' : 'Personal life system block'
    };
    setEvents(prev => [...prev, item].sort((a, b) => a.time.localeCompare(b.time)));
    setNewTitle('');
  };

  return (
    <Section title="Today's Schedule" icon="🗓️" accentIcon>
      <div className="rounded-[28px] bg-[#121215] border border-white/[0.04] p-6 shadow-xl relative overflow-hidden">
        {/* Glowing backdrop */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B5CF6]/5 blur-2xl pointer-events-none" />

        {/* Timeline */}
        <div className="relative border-l border-dashed border-white/10 ml-3.5 pl-6 space-y-6">
          {events.map((ev) => (
            <div key={ev.id} className="relative group">
              {/* Timeline dot */}
              <div className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-[#121215] flex items-center justify-center ${
                ev.type === 'professional' ? 'bg-violet-500 shadow-md shadow-violet-500/30' : 'bg-pink-500 shadow-md shadow-pink-500/30'
              }`}>
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>

              {/* Card content */}
              <div className="rounded-2xl bg-zinc-900/30 hover:bg-zinc-900/50 border border-white/[0.02] p-4 transition-all duration-300">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-body text-xs font-bold text-zinc-400">{ev.time}</span>
                  <span className={`font-heading text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                    ev.type === 'professional' 
                      ? 'bg-violet-500/15 text-violet-300 border-violet-500/10' 
                      : 'bg-pink-500/15 text-pink-300 border-pink-500/10'
                  }`}>
                    {ev.type}
                  </span>
                </div>
                <h4 className="font-heading text-sm font-bold text-white leading-snug">{ev.title}</h4>
                <p className="font-body text-xs text-zinc-500 mt-1">{ev.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form to add schedule block */}
        <form onSubmit={handleAddEvent} className="mt-6 pt-4 border-t border-white/[0.03] space-y-3">
          <span className="font-heading text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Add calendar event</span>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="What are you doing today?"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              className="flex-1 bg-[#18181c] border border-white/[0.03] text-xs text-white rounded-xl px-4 py-3 placeholder:text-zinc-600 focus:border-violet-500/50 focus:bg-[#1a1a22] transition-all"
            />
            <div className="flex gap-2">
              <select 
                value={newTime} 
                onChange={e => setNewTime(e.target.value)}
                className="bg-[#18181c] border border-white/[0.03] text-xs text-zinc-400 rounded-xl px-3 py-3 focus:border-violet-500/50 transition-all outline-none"
              >
                {['08:00 AM', '09:30 AM', '11:00 AM', '01:00 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM', '09:00 PM'].map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
              <select 
                value={newType} 
                onChange={e => setNewType(e.target.value)}
                className="bg-[#18181c] border border-white/[0.03] text-xs text-zinc-400 rounded-xl px-3 py-3 focus:border-violet-500/50 transition-all outline-none"
              >
                <option value="professional">Professional</option>
                <option value="personal">Personal</option>
              </select>
              <button 
                type="submit"
                className="bg-violet-600 hover:bg-violet-500 text-xs font-bold text-white px-4 rounded-xl shadow-md transition-all active:scale-95 whitespace-nowrap"
              >
                Add
              </button>
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
}

/* ========================================================================
   SECTION: IMPORTANT ALERTS
======================================================================== */
function Alerts() {
  const alerts = [
    { icon: '💳', title: 'Credit Card bill due', subtitle: 'HDFC Regalia · ₹24,500', time: 'in 5 days', urgency: 'high' },
    { icon: '📄', title: 'Resume needs update', subtitle: 'Last updated 4 months ago', time: 'Action needed', urgency: 'medium' },
    { icon: '🛂', title: 'Passport expiring', subtitle: 'Expiry: 15 Dec 2026', time: 'in 1 month', urgency: 'high' },
    { icon: '🧾', title: 'Tax filing deadline', subtitle: 'ITR for FY 2025-26', time: 'Approaching', urgency: 'medium' },
  ];

  const urgencyStyles: Record<string, string> = {
    high: 'from-rose-500/20 to-orange-500/10 border-rose-500/30',
    medium: 'from-amber-500/20 to-yellow-500/10 border-amber-500/30',
  };

  return (
    <Section
      title="Important Alerts"
      icon="⚠️"
      accentIcon
      helper={<MiniToto message="2 urgent — let's tackle them" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {alerts.map((a, i) => (
          <div
            key={a.title}
            className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${urgencyStyles[a.urgency]} p-4 animate-fade-up`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg shrink-0">
                {a.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-heading text-sm font-semibold text-white">{a.title}</p>
                <p className="font-body text-xs text-white/60 mt-0.5">{a.subtitle}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse text-rose-300" />
                  <span className="font-body text-[10px] font-semibold uppercase tracking-wider text-white/70">{a.time}</span>
                </div>
              </div>
              <button className="shrink-0 font-body text-[10px] font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/10 px-3 py-1.5 rounded-full transition">
                Resolve
              </button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ========================================================================
   SECTION: TOTO INSIGHTS (THE STAR)
======================================================================== */
function TotoInsights({ onOpenToto }: { onOpenToto: () => void }) {
  return (
    <section className="px-4 mt-8">
      <button onClick={onOpenToto} className="group w-full rounded-[28px] border border-violet-400/15 bg-gradient-to-br from-violet-500/14 to-[#121215] p-5 text-left shadow-xl transition hover:border-violet-400/30 active:scale-[0.99]">
        <div className="flex items-center gap-4">
          <Toto variant="head" size={62} />
          <div className="flex-1">
            <h3 className="font-heading text-base font-bold text-white">Tell Toto what's happening.</h3>
            <p className="font-body mt-1 text-xs leading-relaxed text-zinc-400">Add a thought, a task, a spending note, a reminder, or anything Toto should quietly remember.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Paid ₹200 on food', 'Remind me later', 'Save this thought'].map(prompt => (
                <span key={prompt} className="rounded-full border border-violet-400/15 bg-violet-500/10 px-3 py-1 font-body text-[10px] font-bold text-violet-200">{prompt}</span>
              ))}
            </div>
          </div>
          <span className="font-heading text-violet-200 transition group-hover:translate-x-1">→</span>
        </div>
      </button>
    </section>
  );
}

/* ========================================================================
   HELPERS
======================================================================== */
function Section({
  title, icon, accentIcon, helper, children,
}: {
  title: string; icon: string; accentIcon?: boolean; helper?: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <section className="px-4 mt-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className={accentIcon ? 'text-lg' : 'text-base'}>{icon}</span>
          <h2 className="font-heading text-lg font-bold text-white">{title}</h2>
        </div>
        {helper || <button className="font-body text-xs text-white/40 hover:text-white/70 transition">See all</button>}
      </div>
      {children}
    </section>
  );
}

// CategoryCard removed to prevent lint errors

function MiniToto({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/20 px-2 py-1 pr-3 hover:bg-violet-500/15 transition cursor-pointer">
      <Toto variant="small" />
      <span className="font-insight text-[10px] text-violet-200 hidden sm:inline">{message}</span>
    </div>
  );
}

/* ========================================================================
   BOTTOM NAV
======================================================================== */
function BottomNav({
  currentScreen,
  onNavigate,
}: {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}) {
  const [active, setActive] = useState('home');
  const items = [
    { id: 'home', label: 'Home', icon: 'M3 12l9-9 9 9M5 10v10h14V10' },
    { id: 'finance', label: 'Finance', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v8m0 0v2m0-10V6m9 6a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'health', label: 'Health', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
    { id: 'profile', label: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  ];

  const handleNavClick = (id: string) => {
    setActive(id);
    if (id === 'home') onNavigate('home');
    if (id === 'finance') onNavigate('finance');
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 pointer-events-none">
      <div className="max-w-md mx-auto relative pointer-events-auto">
        {/* Glass bar */}
        <div className="glass-strong rounded-3xl px-2 py-2.5 flex items-center justify-around border border-white/10 shadow-2xl shadow-black/60">
          {items.slice(0, 2).map(item => (
            <NavButton key={item.id} item={item} active={currentScreen === item.id || (currentScreen === 'home' && active === item.id)} onClick={() => handleNavClick(item.id)} />
          ))}
          {/* Spacer for center button */}
          <div className="w-16" />
          {items.slice(2).map(item => (
            <NavButton key={item.id} item={item} active={currentScreen === item.id || (currentScreen === 'home' && active === item.id)} onClick={() => handleNavClick(item.id)} />
          ))}
        </div>

        {/* Floating center button */}
        <button
          className="absolute left-1/2 -top-6 -translate-x-1/2 group"
          onClick={() => {
            setActive('toto');
            onNavigate('toto');
          }}
        >
          <div className="absolute inset-0 rounded-full bg-violet-500 blur-xl opacity-60 group-hover:opacity-90 transition animate-glow-pulse" />
          <div className="absolute inset-0 rounded-full animate-ring-pulse bg-violet-400" />
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 via-violet-600 to-fuchsia-600 flex flex-col items-center justify-center shadow-2xl shadow-violet-500/50 border-4 border-[#09090B] group-hover:scale-105 transition-transform">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
              <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
            </svg>
          </div>
          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-insight text-[10px] font-semibold text-violet-200 bg-[#09090B]/80 backdrop-blur px-2 py-0.5 rounded-full border border-violet-500/30">
            Talk to Toto
          </span>
        </button>
      </div>
    </nav>
  );
}

function NavButton({ item, active, onClick }: { item: { id: string; label: string; icon: string }; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1 px-3 py-1.5 transition">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#A78BFA' : 'rgba(255,255,255,0.4)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={item.icon} />
      </svg>
      <span className={`font-body text-[10px] ${active ? 'text-violet-300 font-semibold' : 'text-white/40'}`}>{item.label}</span>
    </button>
  );
}

/* ========================================================================
   APP
======================================================================== */
export default function App() {
  const [phase, setPhase] = useState<TimePhase>(() => getPhase());
  const [screen, setScreen] = useState<AppScreen>('home');
  const [totoContext, setTotoContext] = useState<'finance' | undefined>();
  const userName = 'Mahavir';

  useEffect(() => {
    const id = setInterval(() => setPhase(getPhase()), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  return (
    <div className="min-h-screen bg-[#09090B] text-white pb-36">
      {/* Top ambient glow */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-3xl" />

      {screen === 'toto' ? (
        <TotoScreen userName={userName} phase={phase} context={totoContext} />
      ) : screen === 'finance' ? (
        <FinanceScreen onOpenToto={() => {
          setTotoContext('finance');
          setScreen('toto');
        }} />
      ) : (
        <>

      {/* Status bar spacer — just visual padding for mobile feel */}
      <div className="h-2" />

      {/* Header */}
      <header className="px-4 pt-3 pb-2 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <span className="font-heading text-base font-bold text-white">M</span>
          </div>
          <div>
            <p className="font-heading text-base font-bold text-white leading-none">MYnd</p>
            <p className="font-body text-[10px] text-white/40 mt-0.5">Your intelligent companion</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition relative">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
          </button>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-pink-500 flex items-center justify-center font-heading text-xs font-bold text-white">
            {userName[0]}
          </div>
        </div>
      </header>

      {/* Hero */}
      <Hero phase={phase} userName={userName} />

      {/* Stat Boxes */}
      <StatBoxes />

      {/* Today's Mission (Tabbed) */}
      <TodaysPlan />

      {/* Toto Insights — STAR SECTION */}
      <TotoInsights onOpenToto={() => {
        setTotoContext(undefined);
        setScreen('toto');
      }} />

{/* Weekly Wins section removed to focus on other core pulse metrics */}

      {/* Combined Pulse Ecosystem to remove breaks and make design seamless */}
      <section className="px-4 mt-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚡</span>
            <h2 className="font-heading text-lg font-bold text-white">Life Pulse Ecosystem</h2>
          </div>
          <span className="font-body text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">Synced & Connected</span>
        </div>

        <div className="space-y-4">
          {/* Finance Pulse Card */}
          <FinancePulse />

          {/* Seamless visual connector */}
          <div className="flex justify-center -my-2 relative z-20">
            <div className="h-6 w-[2px] bg-gradient-to-b from-violet-500/80 to-sky-400/80 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#121215] border border-violet-500/50 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping" />
              </div>
            </div>
          </div>

          {/* Health Pulse Card */}
          <HealthPulse />
        </div>
      </section>

      {/* Today's Schedule */}
      <Schedule />

      {/* Alerts Section (Moved to the bottom) */}
      <Alerts />

      {/* Bottom signature */}
      <div className="mt-12 text-center">
        <p className="font-insight text-xs text-white/30 italic">Made with 💜 by Toto & the MYnd team</p>
      </div>
        </>
      )}

      {screen !== 'toto' && (
        <button
          onClick={() => {
            setTotoContext(screen === 'finance' ? 'finance' : undefined);
            setScreen('toto');
          }}
          className="fixed right-3 top-1/2 z-40 -translate-y-1/2 rounded-full border border-violet-300/20 bg-[#111116]/85 p-2 shadow-2xl shadow-violet-950/50 backdrop-blur-2xl transition active:scale-95"
          aria-label="Open Toto"
        >
          <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-xl" />
          <div className="relative flex items-center">
            <Toto variant="head" size={42} />
          </div>
        </button>
      )}

      <BottomNav currentScreen={screen} onNavigate={(nextScreen) => {
        setTotoContext(undefined);
        setScreen(nextScreen);
      }} />
    </div>
  );
}
