import React from 'react';
import {
  LayoutDashboard,
  Calculator,
  ArrowLeftRight,
  Dumbbell,
  Calendar,
  CalendarCheck2,
  BookOpen,
  History,
  TrendingUp,
  Trophy,
  Scale,
  Sparkles,
  Info,
  ChevronRight,
  Zap,
  Flame,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWorkout } from '../../context/WorkoutContext';

export const HOME_FEATURES = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    shortLabel: 'Dashboard',
    badge: 'Stats',
    icon: LayoutDashboard,
    color: 'from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30',
    description: 'Athlete training metrics & activity summary'
  },
  {
    id: 'calculator',
    label: 'Weight Calculator',
    shortLabel: 'Calculator',
    badge: 'Core',
    icon: Calculator,
    color: 'from-cyan-400/20 to-teal-500/20 text-neon-cyan border-neon-cyan/40',
    description: 'Visual barbell solver & sleeve plate arrangements'
  },
  {
    id: 'converter',
    label: 'Weight Conversion',
    shortLabel: 'Converter',
    badge: 'KG⇄LB',
    icon: ArrowLeftRight,
    color: 'from-violet-500/20 to-purple-500/20 text-neon-violet border-neon-violet/40',
    description: 'Instant dual-direction metric & imperial conversions'
  },
  {
    id: 'attendance',
    label: 'Gym Attendance',
    shortLabel: 'Attendance',
    badge: 'Streak',
    icon: CalendarCheck2,
    color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/40',
    description: 'Monthly gym calendar, 1-click check-in & streak tracker'
  },
  {
    id: 'tracker',
    label: 'Workout Tracker',
    shortLabel: 'Tracker',
    badge: 'Live',
    icon: Dumbbell,
    color: 'from-emerald-500/20 to-cyan-500/20 text-emerald-400 border-emerald-500/30',
    description: 'Log live sets, reps, weight & rest timer'
  },
  {
    id: 'planner',
    label: 'Weekly Planner',
    shortLabel: 'Planner',
    badge: '7-Day',
    icon: Calendar,
    color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30',
    description: 'Organize routines from Monday through Sunday'
  },
  {
    id: 'library',
    label: 'Exercise Library',
    shortLabel: 'Exercises',
    badge: '160+',
    icon: BookOpen,
    color: 'from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30',
    description: '160+ movements with muscle guides & Hindi/English'
  },
  {
    id: 'history',
    label: 'Workout History',
    shortLabel: 'History',
    badge: 'Logs',
    icon: History,
    color: 'from-slate-500/20 to-zinc-500/20 text-slate-300 border-slate-500/30',
    description: 'Review previous sessions, volumes and dates'
  },
  {
    id: 'analytics',
    label: 'Progress & Analytics',
    shortLabel: 'Analytics',
    badge: 'Charts',
    icon: TrendingUp,
    color: 'from-fuchsia-500/20 to-pink-500/20 text-fuchsia-400 border-fuchsia-500/30',
    description: 'Volume progression and body performance trends'
  },
  {
    id: 'records',
    label: 'Personal Records',
    shortLabel: 'PR Records',
    badge: 'PRs',
    icon: Trophy,
    color: 'from-amber-400/20 to-yellow-500/20 text-amber-300 border-amber-400/40',
    description: 'Lifetime best lifts and strength milestones'
  },
  {
    id: 'bodyweight',
    label: 'Body Weight',
    shortLabel: 'Body Weight',
    badge: 'Track',
    icon: Scale,
    color: 'from-rose-500/20 to-orange-500/20 text-rose-400 border-rose-500/30',
    description: 'Log daily weigh-ins and bodyweight momentum'
  }
];

export const HomePage = ({ setActiveTab }) => {
  const { currentUser, isDemoMode } = useAuth();
  const { workouts = [] } = useWorkout();

  // Check if active workout session exists in storage
  const hasActiveSession = (() => {
    try {
      return Boolean(localStorage.getItem('platesync_live_workout'));
    } catch (e) {
      return false;
    }
  })();

  const todayDateString = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Hero Welcome Header Banner */}
      <div className="bg-midnight-card border border-midnight-border rounded-3xl p-5 sm:p-7 relative overflow-hidden shadow-card">
        {/* Ambient Subtle Glows */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-neon-cyan/10 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-60 h-60 bg-neon-violet/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] uppercase font-black tracking-wider px-2.5 py-1 rounded-md bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                <span>PlateSync Strength Hub</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 bg-midnight-bg px-2.5 py-1 rounded-md border border-midnight-border">
                {todayDateString}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">
              Welcome, {currentUser?.displayName || (isDemoMode ? 'Demo Athlete' : 'Athlete')}!
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-medium">
              Stop the gym math. Choose a feature below to solve barbell plates, convert units, track your live workout, or plan your week.
            </p>
          </div>

          {/* Quick Action Pill / Active Session Alert */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {hasActiveSession ? (
              <button
                type="button"
                onClick={() => setActiveTab('tracker')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neon-cyan hover:bg-[#29bfcd] text-slate-950 font-black text-xs transition shadow-lg shadow-neon-cyan/25 active:scale-95 animate-pulse"
              >
                <Flame className="w-4 h-4 fill-slate-950" />
                <span>Resume Active Workout</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab('calculator')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neon-cyan hover:bg-[#29bfcd] text-slate-950 font-black text-xs transition shadow-lg shadow-neon-cyan/25 active:scale-95"
              >
                <Calculator className="w-4 h-4" />
                <span>Open Calculator</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-midnight-elevated hover:bg-[#1e2f50] text-slate-200 hover:text-white border border-midnight-border text-xs font-bold transition active:scale-95"
            >
              <Info className="w-3.5 h-3.5 text-neon-cyan" />
              <span>About &amp; Guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Feature Hub: Exactly 3 Columns on Phone, Responsive on Tablet/Desktop */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-neon-cyan" />
              <span>Features in Home</span>
            </h2>
            <p className="text-[11px] text-slate-400">
              Tap any feature card to launch directly into that tool
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            {HOME_FEATURES.length} Tools
          </span>
        </div>

        {/* The Square Boxes Grid: STRICTLY 3 Columns on phone, auto-flow rows depending on requirement */}
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
          {HOME_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => setActiveTab(feat.id)}
                className="aspect-square bg-midnight-card hover:bg-midnight-elevated border border-midnight-border hover:border-neon-cyan/50 rounded-2xl p-2 sm:p-3 flex flex-col items-center justify-center text-center relative group transition-all duration-200 active:scale-95 shadow-sm hover:shadow-[0_0_18px_rgba(53,217,232,0.15)] cursor-pointer overflow-hidden"
              >
                {/* Subtle Ambient Hover Glow in Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-neon-cyan/5 rounded-full blur-xl group-hover:bg-neon-cyan/15 transition-all pointer-events-none" />

                {/* Badge if present */}
                {feat.badge && (
                  <span className="absolute top-1.5 right-1.5 text-[8px] sm:text-[9px] font-black px-1.5 py-0.2 rounded-md bg-midnight-bg border border-midnight-border text-neon-cyan group-hover:border-neon-cyan/40 transition">
                    {feat.badge}
                  </span>
                )}

                {/* Icon Container with glowing styling */}
                <div className={`w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${feat.color} border flex items-center justify-center mb-1.5 sm:mb-2 group-hover:scale-110 transition-transform shadow-sm`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                </div>

                {/* Feature Label: Optimized for 3-column phone display */}
                <h3 className="text-[11px] sm:text-xs md:text-sm font-black text-white group-hover:text-neon-cyan transition-colors line-clamp-2 leading-tight px-0.5">
                  <span className="sm:hidden">{feat.shortLabel}</span>
                  <span className="hidden sm:inline">{feat.label}</span>
                </h3>

                {/* Subtle Desktop Subtitle */}
                <span className="hidden md:block text-[9px] text-slate-400 mt-1 line-clamp-1 px-1 font-mono">
                  {feat.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. New to PlateSync? Quick Explainer Card */}
      <div className="p-4 sm:p-5 rounded-3xl bg-midnight-card/80 border border-midnight-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white">
              New to PlateSync? Learn How It Works
            </h4>
            <p className="text-[11px] sm:text-xs text-slate-400 max-w-xl mt-0.5">
              Read our comprehensive user guide to discover barbell plate solving, metric/imperial live conversions, workout logging, and PR tracking.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('about')}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400/15 hover:bg-amber-400 text-amber-300 hover:text-slate-950 font-bold text-xs border border-amber-400/40 transition active:scale-95 shrink-0 shadow-sm"
        >
          <span>About Us &amp; Platform Guide</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4. Quick Highlights / 2-Column Core Action Hub */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card A: Weight Calculator Shortcut */}
        <div 
          onClick={() => setActiveTab('calculator')}
          className="p-5 rounded-3xl bg-midnight-card border border-midnight-border hover:border-neon-cyan/40 transition cursor-pointer group flex items-center justify-between space-x-4 shadow-sm"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-neon-cyan uppercase font-mono">
              <Calculator className="w-3.5 h-3.5" />
              <span>Core Tool</span>
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-neon-cyan transition">
              Smart Barbell Calculator
            </h4>
            <p className="text-xs text-slate-400 line-clamp-2">
              Visual plate sleeves, Auto Plate Solver, Olympic &amp; 45° Leg Press calculation.
            </p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan group-hover:translate-x-1 transition shrink-0">
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>

        {/* Card B: Workout Tracker Shortcut */}
        <div 
          onClick={() => setActiveTab('tracker')}
          className="p-5 rounded-3xl bg-midnight-card border border-midnight-border hover:border-emerald-400/40 transition cursor-pointer group flex items-center justify-between space-x-4 shadow-sm"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 uppercase font-mono">
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Training Tracker</span>
            </div>
            <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
              Live Workout Tracker
            </h4>
            <p className="text-xs text-slate-400 line-clamp-2">
              Rest timers, 1-click weight pasting from calculator, and PR celebration chimes.
            </p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:translate-x-1 transition shrink-0">
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </div>

    </div>
  );
};
