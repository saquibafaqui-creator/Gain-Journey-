import React, { useState } from 'react';
import {
  TrendingUp,
  Flame,
  Award,
  Lock,
  Unlock,
  CheckCircle,
  Clock,
  Sparkles,
  DollarSign,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  Rocket
} from 'lucide-react';
import { RoutineTask, TrackName, UserSubscription } from '../types';

interface RoutineTabProps {
  currentTrack: TrackName;
  onSelectTrack: (track: TrackName) => void;
  routineTasks: RoutineTask[];
  completedDays: number[];
  onToggleDayCompleted: (dayNumber: number) => void;
  subscription: UserSubscription;
  onUpgradeToPremium: () => void;
}

export default function RoutineTab({
  currentTrack,
  onSelectTrack,
  routineTasks,
  completedDays,
  onToggleDayCompleted,
  subscription,
  onUpgradeToPremium,
}: RoutineTabProps) {
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutCard, setCheckoutCard] = useState('');
  const [checkoutName, setCheckoutName] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Active Selected Day Task
  const activeDayTask = routineTasks.find((t) => t.dayNumber === selectedDayNumber) || routineTasks[0];

  // Percent Progress
  const percentCompleted = routineTasks.length
    ? Math.round((completedDays.length / routineTasks.length) * 100)
    : 0;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate safe API callback
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        onUpgradeToPremium();
        setShowCheckoutModal(false);
        setPaymentSuccess(false);
        setCheckoutCard('');
        setCheckoutName('');
      }, 1500);
    }, 1800);
  };

  return (
    <div className="flex flex-col gap-5 p-4 pb-20 text-slate-100 relative">
      
      {/* 🏅 Premium Gold Status Badge Indicator */}
      <div className="flex items-center justify-between bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-2">
          {subscription.isPremium ? (
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-500/20">
              <Award className="h-5 w-5 text-slate-950" />
            </div>
          ) : (
            <div className="h-9 w-9 rounded-full bg-slate-800 flex items-center justify-center">
              <Lock className="h-4 w-4 text-amber-500" />
            </div>
          )}
          <div>
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase">Tier Membership</h4>
            <p className="text-sm font-black font-sans bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-amber-200">
              {subscription.isPremium ? '★ PREMIUM ULTIMATE ACTIVE' : '♢ EST. BASIC FREE PLAN'}
            </p>
          </div>
        </div>

        {!subscription.isPremium && (
          <button
            id="trigger_pro_checkout"
            onClick={() => setShowCheckoutModal(true)}
            className="text-[10px] px-3 py-1.5 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded-lg active:scale-95 transition-all shadow-md flex items-center gap-1 hover:brightness-105"
          >
            <Sparkles className="h-3 w-3" /> Unlock Active Pro ($9.99/mo)
          </button>
        )}
      </div>

      {/* Track Chooser Tabs */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400">CHOOSE YOUR 30-DAY JOURNEY</span>
        <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-1 rounded-2xl border border-slate-900">
          <button
            id="track_salary"
            onClick={() => {
              onSelectTrack('salary_booster');
              setSelectedDayNumber(1);
            }}
            className={`py-3 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
              currentTrack === 'salary_booster'
                ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <DollarSign className="h-4 w-4" />
            <span>Salary Boost</span>
          </button>

          <button
            id="track_loss"
            onClick={() => {
              onSelectTrack('weight_loss');
              setSelectedDayNumber(1);
            }}
            className={`py-3 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
              currentTrack === 'weight_loss'
                ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <Flame className="h-4 w-4" />
            <span>Weight Loss</span>
          </button>

          <button
            id="track_gain"
            onClick={() => {
              onSelectTrack('weight_gain');
              setSelectedDayNumber(1);
            }}
            className={`py-3 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
              currentTrack === 'weight_gain'
                ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            <span>Weight Gain</span>
          </button>
        </div>
      </div>

      {/* Target Progress Card */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl flex items-center justify-between">
        <div className="flex-1">
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Workout Accomplishment</h3>
          <p className="text-xl font-extrabold text-white mt-0.5">30-Day Routine Progress</p>
          <div className="w-full bg-slate-950 h-3 rounded-full mt-3 overflow-hidden border border-slate-850">
            <div
              className={`h-full bg-gradient-to-r transition-all duration-500 ${
                currentTrack === 'salary_booster'
                  ? 'from-indigo-500 to-purple-500'
                  : currentTrack === 'weight_loss'
                  ? 'from-emerald-500 to-teal-500'
                  : 'from-amber-500 to-orange-500'
              }`}
              style={{ width: `${percentCompleted}%` }}
            ></div>
          </div>
        </div>
        <div className="ml-4 text-center shrink-0">
          <p className="text-2xl font-black text-emerald-400 font-mono leading-none">{percentCompleted}%</p>
          <span className="text-[9px] text-slate-400 font-mono mt-1 block">
            {completedDays.length}/30 Days
          </span>
        </div>
      </div>

      {/* Active Day Detail Display Panel */}
      {activeDayTask && (
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-5 rounded-3xl flex flex-col gap-4 shadow-xl relative overflow-hidden">
          
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xs font-mono font-bold text-emerald-400">
                D{activeDayTask.dayNumber}
              </span>
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{activeDayTask.category} TRACK</span>
                <h3 className="text-base font-extrabold text-white">{activeDayTask.title}</h3>
              </div>
            </div>
            
            {activeDayTask.type === 'premium' && !subscription.isPremium && (
              <span className="text-[8px] font-mono font-black uppercase text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-0.5">
                <Lock className="h-2 w-2" /> PREMIUM
              </span>
            )}
          </div>

          {activeDayTask.type === 'premium' && !subscription.isPremium ? (
            /* locked screen */
            <div className="bg-slate-950/80 p-6 rounded-2xl border border-amber-500/10 text-center flex flex-col items-center gap-3 py-10 relative">
              <div className="h-10 w-10 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center border border-amber-500/20">
                <Lock className="h-5 w-5" />
              </div>
              <h4 className="text-xs font-mono text-amber-300 font-bold tracking-widest uppercase">Premium Strategy Content Locked</h4>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                Days 16–30 are high-level advanced guidelines! Unlock the premium membership for $9.99 for expert blueprints, exercises, and target planners.
              </p>
              <button
                id="modal_trigger_upsell"
                onClick={() => setShowCheckoutModal(true)}
                className="mt-2 py-2 px-6 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 text-xs font-black rounded-xl active:scale-95 transition-all shadow-md hover:brightness-105"
              >
                Access Premium Tracks ($9.99)
              </button>
            </div>
          ) : (
            /* active unlocked day content */
            <div className="flex flex-col gap-3">
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 border border-slate-850 p-3.5 rounded-2xl">
                {activeDayTask.taskDescription}
              </p>

              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400">SUCCESS CHECKPOINTS FOR TODAY</span>
                <div className="flex flex-col gap-1.5">
                  {activeDayTask.tips.map((tip, tIdx) => (
                    <div key={tIdx} className="flex items-start gap-2 text-[11px] text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-2 shrink-0"></span>
                      <span className="leading-relaxed">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Complete Task checkbox button */}
              <div className="flex w-full gap-2.5 mt-2">
                <button
                  id={`toggle_day_${activeDayTask.dayNumber}`}
                  onClick={() => onToggleDayCompleted(activeDayTask.dayNumber)}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    completedDays.includes(activeDayTask.dayNumber)
                      ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                      : 'bg-emerald-500 text-slate-950 shadow-md active:scale-95 hover:brightness-105'
                  }`}
                >
                  <CheckCircle className={`h-4.5 w-4.5 ${completedDays.includes(activeDayTask.dayNumber) ? 'text-emerald-400 fill-emerald-500/20' : ''}`} />
                  {completedDays.includes(activeDayTask.dayNumber) ? 'Completed! Reset Day' : 'Mark Day Completed'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 30-Day Grid Panel */}
      <div className="flex flex-col gap-3">
        <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400">SELECT TIMELINE DAY (1-30)</h4>
        <div className="grid grid-cols-6 gap-1.5">
          {Array.from({ length: 30 }, (_, index) => {
            const dayNum = index + 1;
            const isCompleted = completedDays.includes(dayNum);
            const isPremium = dayNum > 15;
            const isSelected = selectedDayNumber === dayNum;

            return (
              <button
                key={dayNum}
                id={`select_day_button_${dayNum}`}
                onClick={() => setSelectedDayNumber(dayNum)}
                className={`h-11 rounded-xl text-xs font-bold transition-all flex flex-col justify-center items-center relative ${
                  isSelected
                    ? 'ring-2 ring-emerald-400 bg-slate-900 border border-slate-700'
                    : isCompleted
                    ? 'bg-emerald-950/40 border border-emerald-800 text-emerald-400'
                    : isPremium && !subscription.isPremium
                    ? 'bg-slate-950/60 border border-slate-900 text-slate-600'
                    : 'bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <span>{dayNum}</span>
                {isCompleted && (
                  <CheckCircle className="h-2 w-2 text-emerald-400 absolute top-1 right-1 fill-emerald-405" />
                )}
                {isPremium && !subscription.isPremium && (
                  <Lock className="h-2 w-2 text-amber-500 absolute bottom-1 right-1" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 💳 Premium Purchase Simulated Checkout Slideover/Modal Overlay */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-[370px] rounded-[32px] p-6 shadow-2xl flex flex-col gap-4 relative animate-scale-up">
            
            {/* Header branding */}
            <div className="text-center flex flex-col items-center gap-1.5 relative">
              <div className="h-10 w-10 bg-amber-400 text-slate-950 rounded-full flex items-center justify-center shadow-lg shadow-amber-400/20">
                <Rocket className="h-5 w-5 text-slate-950" />
              </div>
              <h3 className="text-lg font-black text-white font-sans mt-1">Upgrade to Premium Gold</h3>
              <p className="text-[11px] text-slate-400 font-mono tracking-tight">30-DAY COMPLETE PATH ACCELERATOR</p>
              
              <div className="mt-3 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-850 flex items-center justify-center gap-2">
                <span className="text-2xl font-black text-amber-400">$9.99</span>
                <span className="text-xs text-slate-400">/ Monthly billing</span>
              </div>
            </div>

            {/* Premium Perks Checked list */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-850 flex flex-col gap-2 text-[11px] text-slate-300">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>Unlock Career Days 16-30 Negotiation Blueprints</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>Custom hypertrophic workout calculations</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>Advanced protein mass recipe templates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>Custom alerts & priority push notification integration</span>
              </div>
            </div>

            {/* Sim checkout input form */}
            {paymentSuccess ? (
              <div className="py-8 text-center flex flex-col items-center gap-2">
                <div className="text-4xl">🎉</div>
                <h4 className="text-sm font-bold text-emerald-400">Payment Processed Successfully!</h4>
                <p className="text-xs text-slate-400">Unlocking custom premium content tracks...</p>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1 text-xs">
                  <span className="text-slate-400 font-semibold">Cardholders Name</span>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-400"
                  />
                </div>

                <div className="flex flex-col gap-1 text-xs">
                  <span className="text-slate-400 font-semibold">Mock Card Account Number</span>
                  <div className="relative">
                    <input
                      required
                      type="text"
                      placeholder="4111 2222 3333 4444"
                      maxLength={19}
                      value={checkoutCard}
                      onChange={(e) => setCheckoutCard(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 outline-none w-full focus:border-amber-400"
                    />
                    <CreditCard className="h-4 w-4 text-slate-500 absolute left-3 top-2.5" />
                  </div>
                </div>

                {/* Confirm purchase */}
                <button
                  id="checkout_purchase_button"
                  type="submit"
                  disabled={isProcessing}
                  className="mt-3 py-3 w-full bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 text-slate-950 text-xs font-black rounded-xl active:scale-95 transition-all shadow-md flex items-center justify-center gap-1"
                >
                  {isProcessing ? 'Processing SECURE API Link...' : `Initialize Checkout ($9.99)`}
                </button>
              </form>
            )}

            <button
              onClick={() => setShowCheckoutModal(false)}
              className="text-[10px] text-slate-500 hover:text-slate-200 text-center transition-all cursor-pointer py-1 block"
            >
              Cancel & Continue Basic Track
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
