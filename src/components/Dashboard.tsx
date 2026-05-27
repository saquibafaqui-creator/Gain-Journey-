import React, { useState } from 'react';
import {
  Flame,
  Award,
  DollarSign,
  TrendingUp,
  TrendingDown,
  GlassWater,
  Sparkles,
  Camera,
  ChevronRight,
  Settings,
  X,
  Target
} from 'lucide-react';
import { Meal, Drink, GalleryPhoto, TrackName, UserSubscription, DailyGoalLimits } from '../types';

interface DashboardProps {
  meals: Meal[];
  drinks: Drink[];
  photos: GalleryPhoto[];
  currentTrack: TrackName;
  completedDays: number[];
  subscription: UserSubscription;
  goals: DailyGoalLimits;
  onUpdateGoals: (goals: Partial<DailyGoalLimits>) => void;
  onSetTab: (tab: string) => void;
}

export default function Dashboard({
  meals,
  drinks,
  photos,
  currentTrack,
  completedDays,
  subscription,
  goals,
  onUpdateGoals,
  onSetTab,
}: DashboardProps) {
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [kcalInput, setKcalInput] = useState(goals.caloriesGoal.toString());
  const [proteinInput, setProteinInput] = useState(goals.proteinGoal.toString());
  const [waterInput, setWaterInput] = useState(goals.waterGoalMl.toString());

  // Calculations
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalWaterMl = drinks.reduce((sum, d) => sum + d.amountMl, 0);

  // Remaining Calorie Logic
  const caloriesLeft = Math.max(0, goals.caloriesGoal - totalCalories);
  const calPercent = Math.min(100, (totalCalories / goals.caloriesGoal) * 100);

  // Interactive SVG Donut Ring metrics
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (calPercent / 100) * circumference;

  // Active track visual details
  const trackLabels = {
    salary_booster: {
      title: 'Salary Growth Track COMP',
      desc: 'Targeting a +25% salary negotiation comp benchmark',
      icon: DollarSign,
      color: 'from-indigo-500 to-purple-600',
    },
    weight_loss: {
      title: 'Weight Deficit Trim Burn',
      desc: 'Sustaining -500 kcal deficit and active conditioning',
      icon: TrendingDown,
      color: 'from-emerald-500 to-teal-600',
    },
    weight_gain: {
      title: 'Weight Overload Bulking Mass',
      desc: 'Sustaining +400 kcal surplus and heavy compound overload lifts',
      icon: TrendingUp,
      color: 'from-amber-500 to-orange-600',
    },
  };

  const activeTrackInfo = trackLabels[currentTrack];

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGoals({
      caloriesGoal: Number(kcalInput) || 2000,
      proteinGoal: Number(proteinInput) || 120,
      waterGoalMl: Number(waterInput) || 2500,
    });
    setShowConfigModal(false);
  };

  return (
    <div className="flex flex-col gap-5 p-4 pb-20 text-slate-100 select-none">
      
      {/* 🚀 Top Streak Row Info */}
      <div className="flex justify-between items-center bg-slate-900/40 p-1.5 px-3 rounded-2xl border border-slate-900">
        <div className="flex items-center gap-1.5 text-xs">
          <span className="flex items-center gap-1 font-extrabold text-orange-400">
            🔥 {completedDays.length + 3} Day Active Streak
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400 font-mono font-bold text-[10px]">ROUTINELY NATIVE ACTIVE</span>
        </div>
        <button
          onClick={() => setShowConfigModal(true)}
          className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-all"
          title="Account parameters configuration"
        >
          <Settings className="h-4 w-4" />
        </button>
      </div>

      {/* 🎯 Central Calorie Ring visual card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-5 rounded-[28px] border border-slate-800/80 shadow-xl relative overflow-hidden flex items-center justify-between">
        
        {/* Left indicators side */}
        <div className="flex-1 pr-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Day Summary</span>
          <h2 className="text-[20px] font-black text-white font-sans mt-0.5">Energy Budget</h2>
          
          <div className="mt-4 flex flex-col gap-2">
            <div className="text-xs">
              <span className="text-slate-400">Eaten:</span>{' '}
              <span className="text-emerald-400 font-extrabold font-mono">{totalCalories} / {goals.caloriesGoal} kcal</span>
            </div>
            <div className="text-xs">
              <span className="text-slate-400">Protein:</span>{' '}
              <span className="text-rose-400 font-extrabold font-mono">{totalProtein}g / {goals.proteinGoal}g</span>
            </div>
            <div className="text-xs">
              <span className="text-slate-400">Leftover:</span>{' '}
              <span className="text-sky-300 font-extrabold font-mono">{caloriesLeft} kcal</span>
            </div>
          </div>
        </div>

        {/* Right Circle Gauge Visual */}
        <div className="relative h-32 w-32 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background ring */}
            <circle
              cx="64"
              cy="64"
              r={radius}
              className="stroke-slate-800"
              strokeWidth="9"
              fill="transparent"
            />
            {/* Dynamic foreground progress ring */}
            <circle
              cx="64"
              cy="64"
              r={radius}
              className="stroke-emerald-400 transition-all duration-700 ease-out"
              strokeWidth="9"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-sm font-black text-white font-mono leading-none">{calPercent}%</span>
            <span className="text-[9px] text-slate-500 font-mono font-bold mt-1 uppercase tracking-wider">Goal</span>
          </div>
        </div>

      </div>

      {/* 💧 Hydro and Track Bento Row split */}
      <div className="grid grid-cols-2 gap-4">
        
        {/* Hydration quick view */}
        <div
          onClick={() => onSetTab('tracker')}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-4.5 flex flex-col justify-between shadow hover:border-sky-500/20 active:scale-98 transition-all cursor-pointer select-none group"
        >
          <div className="flex justify-between items-start">
            <div className="h-9 w-9 rounded-2xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
              <GlassWater className="h-5 w-5" />
            </div>
            <span className="text-[9px] font-mono font-bold text-sky-400 px-1.5 py-0.5 bg-sky-500/10 rounded-md">
              {goals.waterGoalMl}ml Goal
            </span>
          </div>
          
          <div className="mt-4">
            <p className="text-[10px] font-mono text-slate-400 uppercase">HYDRATION</p>
            <h3 className="text-lg font-black text-white mt-0.5 group-hover:text-sky-300 transition-colors">
              {totalWaterMl} ml
            </h3>
            <span className="text-[9px] text-slate-500 font-mono font-bold">
              {Math.min(100, Math.round((totalWaterMl / goals.waterGoalMl) * 100))}% Cleared
            </span>
          </div>
        </div>

        {/* 30-Day Routine Progress */}
        <div
          onClick={() => onSetTab('routines')}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-4.5 flex flex-col justify-between shadow hover:border-indigo-500/20 active:scale-98 transition-all cursor-pointer select-none group"
        >
          <div className="flex justify-between items-start">
            <div className="h-9 w-9 rounded-2xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
              <Award className="h-5 w-5" />
            </div>
            <span className="text-[9px] font-mono font-bold text-indigo-400 px-1.5 py-0.5 bg-indigo-500/10 rounded-md">
              30 Days Plan
            </span>
          </div>

          <div className="mt-4">
            <p className="text-[10px] font-mono text-slate-400 uppercase">ROUTINE TRACK</p>
            <h3 className="text-lg font-black text-white mt-0.5 group-hover:text-indigo-300 transition-colors">
              Day {completedDays.length + 1}
            </h3>
            <span className="text-[9px] text-slate-500 font-mono font-bold">
              {completedDays.length} / 30 Cleared
            </span>
          </div>
        </div>

      </div>

      {/* 💼 Active Goal Strategy Widget */}
      <div
        onClick={() => onSetTab('routines')}
        className="bg-slate-900 border border-slate-800 p-4.5 rounded-3xl flex items-center gap-4 hover:border-slate-700 active:scale-98 transition-all cursor-pointer relative overflow-hidden group"
      >
        <div className={`p-3 rounded-2xl bg-gradient-to-br ${activeTrackInfo.color} text-slate-950 shrink-0`}>
          <activeTrackInfo.icon className="h-6 w-6 text-white" />
        </div>

        <div className="flex-1 min-w-0 pr-4">
          <p className="text-[10px] font-mono uppercase font-bold text-slate-400">Current active path</p>
          <h3 className="text-sm font-black text-slate-100 mt-0.5 truncate group-hover:text-emerald-400 transition-colors">
            {activeTrackInfo.title}
          </h3>
          <p className="text-slate-400 text-xs mt-1 truncate leading-tight">
            {activeTrackInfo.desc}
          </p>
        </div>

        <ChevronRight className="h-5 w-5 text-slate-500 shrink-0" />
      </div>

      {/* 🖼️ Quick Gallery Collage snapshot */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 bg-slate-950 p-1 px-2.5 rounded-xl border border-slate-900">
            <Camera className="h-3.5 w-3.5 text-emerald-400" /> Meal Gallery Diary
          </h4>
          <button
            onClick={() => onSetTab('gallery')}
            className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-0.5"
          >
            Review all <ChevronRight className="h-3 w-3" />
          </button>
        </div>

        {photos.length === 0 ? (
          <div
            onClick={() => onSetTab('gallery')}
            className="bg-slate-900/30 border border-dashed border-slate-850 p-6 rounded-2xl text-center text-xs text-slate-500 cursor-pointer hover:border-slate-700 transition"
          >
            Your dynamic table photography is empty. Click here to snap meals or upload meal logs in the feed!
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {photos.slice(-3).reverse().map((p) => (
              <div
                key={p.id}
                onClick={() => onSetTab('gallery')}
                className="aspect-square bg-slate-950 rounded-2xl overflow-hidden border border-slate-850 hover:scale-95 active:scale-90 transition-all cursor-pointer relative"
              >
                <img
                  src={p.base64Url}
                  alt={p.caption}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
            {photos.length < 3 && (
              <div
                onClick={() => onSetTab('gallery')}
                className="aspect-square bg-slate-950 rounded-2xl border border-dashed border-slate-850 hover:bg-slate-900 flex flex-col items-center justify-center p-3 text-center cursor-pointer transition-all active:scale-95"
              >
                <PlusIcon className="h-5 w-5 text-emerald-400 animate-pulse" />
                <span className="text-[8px] mt-1 text-slate-500">Quick Log</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 🔧 Configuration Settings Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSaveConfig}
            className="bg-slate-900 border border-slate-800 w-full max-w-[340px] rounded-3xl p-5 shadow-2xl flex flex-col gap-4 relative"
          >
            <button
              type="button"
              onClick={() => setShowConfigModal(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-emerald-400" />
              <h3 className="text-base font-black text-white">Target Dashboard Goals</h3>
            </div>

            <div className="flex flex-col gap-3 mt-1 text-xs">
              <div className="flex flex-col gap-1">
                <span className="text-slate-400 font-semibold mb-0.5">Energy Target (kcal per day)</span>
                <input
                  required
                  type="number"
                  value={kcalInput}
                  onChange={(e) => setKcalInput(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 outline-none focus:border-emerald-400"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-400 font-semibold mb-0.5">Protein Target (grams per day)</span>
                <input
                  required
                  type="number"
                  value={proteinInput}
                  onChange={(e) => setProteinInput(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 outline-none focus:border-emerald-400"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-slate-400 font-semibold mb-0.5">Hydration Target (ml per day)</span>
                <input
                  required
                  type="number"
                  value={waterInput}
                  onChange={(e) => setWaterInput(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="py-2.5 bg-emerald-500 text-slate-950 text-xs font-black rounded-xl active:scale-95 transition-all w-full text-center mt-2 shadow-md"
            >
              Commit Dashboard Targets
            </button>
          </form>
        </div>
      )}

    </div>
  );
}

// Inline Plus icon simple code helper
function PlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}
