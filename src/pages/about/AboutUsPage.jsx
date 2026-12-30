import React, { useState } from 'react';
import {
  Info,
  Sparkles,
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
  CheckCircle2,
  HelpCircle,
  Download,
  Shield,
  Layers,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Flame,
  Zap,
  Globe,
  Compass,
  Star
} from 'lucide-react';

export const AboutUsPage = ({ setActiveTab }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaqIdx(prev => prev === idx ? null : idx);
  };

  const FAQS = [
    {
      q: 'Do I need to create an account or sign in to use PlateSync?',
      a: 'No! You can immediately use the Barbell Weight Calculator and Weight Conversion tools for free as a guest without signing in. Creating a free Athlete account unlocks Cloud Sync, saving your custom barbell rack setups to Profile Favorites, logging workout sessions, and saving your weekly routines.'
    },
    {
      q: 'How does the Barbell Plate Solver work?',
      a: 'Enter your desired total target weight (e.g., 100 kg or 225 lbs), choose your bar weight (e.g. Olympic 20kg/45lb), and PlateSync automatically calculates the exact mathematical combination of plates required for each sleeve, ordering them from heaviest near the collar to lightest near the edge.'
    },
    {
      q: 'How does the 45-Degree Leg Press calculation work?',
      a: 'Standard 45° leg press machines move on an incline where effective resistance is calculated based on plate weight along the incline plane, while excluding sled weight. PlateSync provides a dedicated 45° Leg Press mode with twin sleeves and center horn loading.'
    },
    {
      q: 'Can I install PlateSync as a native app on my iPhone or Android?',
      a: 'Yes! PlateSync is a Progressive Web App (PWA). On Android or Chrome, simply tap the "Install" button in the header. On iPhone/Safari, tap the Share icon and choose "Add to Home Screen". It installs cleanly with offline support and zero lag.'
    },
    {
      q: 'How do I transfer calculated barbell weights to my Workout Tracker?',
      a: 'In the Weight Calculator, tap "Use In Workout" or ⭐ "Favorite Rack". In the Workout Tracker, you will see a banner with your staged weight and a "Paste Calc" button on set rows to instantly apply that weight with one click!'
    },
    {
      q: 'How does the Gym Attendance Calendar & Sunday Rest Day work?',
      a: 'Sign in and open Gym Attendance to mark today as Present in one click, or tap any date to set Present (Green), Absent (Red), or Rest Day (Yellow). Enable "Sunday as Rest Day" below the status buttons to keep unmarked Sundays yellow so your streak continues without breaking.'
    }
  ];

  const CORE_STEPS = [
    {
      step: '01',
      title: 'Calculate Barbell Plates (No Mental Gym Math)',
      desc: 'Pick your barbell type (Olympic 20kg/45lb, Women\'s 15kg, EZ-Curl, or 45° Leg Press). Add plates by tapping plate denominations (25kg, 20kg, 15kg, 10kg, 5kg, 2.5kg, 1.25kg or 45lb, 35lb, 25lb, 10lb, 5lb, 2.5lb). Or use the Auto Plate Solver to enter any target weight!',
      actionLabel: 'Try Weight Calculator',
      tabId: 'calculator',
      icon: Calculator,
      color: 'text-neon-cyan'
    },
    {
      step: '02',
      title: 'Convert Between KG and LBS in Real Time',
      desc: 'Ever trained in a gym with mixed kilograms and pounds plates? PlateSync features exact dual-direction conversion with 2-decimal precision (1 KG = 2.20462 LBS) so you never second-guess your loaded barbell.',
      actionLabel: 'Open Weight Converter',
      tabId: 'converter',
      icon: ArrowLeftRight,
      color: 'text-neon-violet'
    },
    {
      step: '03',
      title: 'Log Live Workouts with Auto Rest Timers',
      desc: 'Start an active training session in the Workout Tracker. Log sets, weights, and reps. Rest timer countdowns feature audio chimes and haptic vibrations so you know exactly when your next set begins.',
      actionLabel: 'Open Workout Tracker',
      tabId: 'tracker',
      icon: Dumbbell,
      color: 'text-emerald-400'
    },
    {
      step: '04',
      title: 'Plan Your 7-Day Training Routine',
      desc: 'Structure your week from Monday through Sunday. Build push/pull/legs, upper/lower, or custom splits, and launch any scheduled day straight into the live Workout Tracker with one tap.',
      actionLabel: 'View Weekly Planner',
      tabId: 'planner',
      icon: Calendar,
      color: 'text-amber-400'
    },
    {
      step: '05',
      title: 'Explore 160+ Exercises with Form Guides',
      desc: 'Browse movements categorized by Chest, Back, Shoulders, Legs, Arms, Core, and Compound lifts with primary/secondary muscle targets. Includes instant English and Hindi language translation guides.',
      actionLabel: 'Explore Exercise Library',
      tabId: 'library',
      icon: BookOpen,
      color: 'text-blue-400'
    },
    {
      step: '06',
      title: 'Track PRs, Bodyweight & Long-Term Analytics',
      desc: 'Log daily body weigh-ins, celebrate Personal Record (PR) milestones, and visualize total tonnage volume and consistency streaks on your personal athlete dashboard.',
      actionLabel: 'View Analytics & PRs',
      tabId: 'analytics',
      icon: TrendingUp,
      color: 'text-fuchsia-400'
    },
    {
      step: '07',
      title: 'Log Gym Attendance & Protect Your Streak',
      desc: 'Use the 1-click "Mark Today as Gym Attended" shortcut or tap any date on the monthly calendar to mark Present, Absent, or Rest Day. Toggle "Sunday as Rest Day" so unmarked Sundays turn yellow and keep your streak alive.',
      actionLabel: 'Open Gym Attendance',
      tabId: 'attendance',
      icon: CalendarCheck2,
      color: 'text-emerald-400'
    }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-300 pb-10">
      
      {/* 1. Header Hero Banner */}
      <div className="bg-midnight-card border border-midnight-border rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-card">
        {/* Ambient glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-neon-violet/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-xs font-bold font-mono">
            <Info className="w-3.5 h-3.5" />
            <span>PLATFORM OVERVIEW &amp; USER GUIDE</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
            What is <span className="text-neon-cyan">PlateSync</span> &amp; How Does It Work?
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            PlateSync is the smart workout platform built specifically for barbell athletes, powerlifters, and gym enthusiasts. It eliminates <strong>&quot;mental gym math&quot;</strong>, balances plate sleeves, converts KG and LBS in real time, and logs workouts seamlessly.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className="px-5 py-2.5 rounded-xl bg-neon-cyan hover:bg-[#29bfcd] text-slate-950 font-black text-xs transition shadow-lg shadow-neon-cyan/25 active:scale-95 flex items-center gap-2"
            >
              <Calculator className="w-4 h-4" />
              <span>Launch Barbell Calculator</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('home')}
              className="px-4 py-2.5 rounded-xl bg-midnight-elevated hover:bg-[#1e2f50] text-slate-200 border border-midnight-border text-xs font-bold transition active:scale-95 flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-neon-cyan" />
              <span>Back to Home Screen</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Key Problems Solved Grid */}
      <div className="space-y-4">
        <div className="text-center sm:text-left space-y-1">
          <h2 className="text-lg sm:text-xl font-black text-white flex items-center justify-center sm:justify-start gap-2">
            <Sparkles className="w-5 h-5 text-neon-cyan" />
            <span>Why Athletes Love PlateSync</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Engineered to solve the common frustrations experienced inside heavy weight rooms
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-midnight-card border border-midnight-border space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center text-neon-cyan">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">No More Mental Gym Math</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              When you are exhausted between sets of squats or deadlifts, doing mental division and subtracting bar weight is prone to errors. PlateSync gives you the exact plate stack immediately.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-midnight-card border border-midnight-border space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-neon-violet/10 border border-neon-violet/30 flex items-center justify-center text-neon-violet">
              <ArrowLeftRight className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Mixed-Unit Gyms (KG ⇄ LBS)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Whether your gym has 20kg plates or 45lb plates, or a mix of both, PlateSync calculates exact equivalencies down to 2 decimal places so your progressive overload is always true.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-midnight-card border border-midnight-border space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Dumbbell className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">45-Degree Leg Press Physics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              45-degree angled sleds follow incline mechanics where sled weight is not felt identically to free weights. PlateSync offers a specialized 45° Leg Press solver with center horns.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-midnight-card border border-midnight-border space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <Star className="w-5 h-5 fill-amber-400" />
            </div>
            <h3 className="text-sm font-bold text-white">Rack Favorites &amp; 1-Click Load</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Bookmark your favorite barbell setups (PR warmups, working sets). From your profile favorites, load them directly onto any workout movement with 1 click!
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-midnight-card border border-midnight-border space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Download className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Works 100% Offline (PWA)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Basement gym with spotty reception? PlateSync functions completely offline as an installed app on iOS and Android with instant responsiveness.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-midnight-card border border-midnight-border space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center text-fuchsia-400">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Bilingual (English &amp; Hindi)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Switch languages on the fly between English and Hindi, complete with localized exercise names, coaching tips, and workout instructions.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Step-by-Step How To Use Guide */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-neon-cyan" />
            <span>How to Use PlateSync (Step-by-Step)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A quick walkthrough of how all tools connect into a seamless training workflow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORE_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="p-5 rounded-2xl bg-midnight-card border border-midnight-border flex flex-col justify-between space-y-3 relative group hover:border-neon-cyan/40 transition shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black font-mono px-2 py-0.5 rounded bg-midnight-bg text-slate-400 border border-midnight-border">
                      STEP {step.step}
                    </span>
                    <Icon className={`w-5 h-5 ${step.color}`} />
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-neon-cyan transition">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab(step.tabId)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-neon-cyan hover:text-white pt-2 transition group-hover:translate-x-1"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Frequently Asked Questions (Accordion) */}
      <div className="space-y-3 bg-midnight-card border border-midnight-border rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-2">
          <HelpCircle className="w-5 h-5 text-neon-cyan" />
          <h2 className="text-lg font-black text-white">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="border border-midnight-border rounded-xl bg-midnight-bg overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-white hover:text-neon-cyan transition"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-neon-cyan shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-midnight-border/50 animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Bottom Ready to Lift Call-To-Action */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-midnight-card via-midnight-elevated to-midnight-card border border-neon-cyan/30 text-center space-y-3 relative overflow-hidden shadow-card">
        <div className="w-12 h-12 rounded-2xl bg-neon-cyan/15 border border-neon-cyan/40 text-neon-cyan flex items-center justify-center mx-auto">
          <Zap className="w-6 h-6 fill-neon-cyan" />
        </div>
        <h3 className="text-lg sm:text-xl font-black text-white">
          Ready to Stop the Gym Math?
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
          Jump straight into the Smart Weight Calculator, or head over to the Home screen to explore all features.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('calculator')}
            className="px-5 py-2.5 bg-neon-cyan hover:bg-[#29bfcd] text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-neon-cyan/25 transition active:scale-95"
          >
            Open Calculator
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="px-5 py-2.5 bg-midnight-bg hover:bg-midnight-card text-white font-bold text-xs rounded-xl border border-midnight-border transition active:scale-95"
          >
            Explore Home Features
          </button>
        </div>
      </div>

    </div>
  );
};
