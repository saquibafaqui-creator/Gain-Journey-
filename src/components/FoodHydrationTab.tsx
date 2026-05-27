import React, { useState } from 'react';
import { Plus, Trash2, Fuel, GlassWater, Coffee, Sparkles, Flame, Apple, Utensils } from 'lucide-react';
import { Meal, Drink, DailyGoalLimits } from '../types';

interface FoodHydrationTabProps {
  meals: Meal[];
  drinks: Drink[];
  goals: DailyGoalLimits;
  onAddMeal: (meal: Omit<Meal, 'id' | 'timestamp'>) => void;
  onDeleteMeal: (id: string) => void;
  onAddDrink: (drink: Omit<Drink, 'id' | 'timestamp'>) => void;
  onDeleteDrink: (id: string) => void;
}

const QUICK_MEALS = [
  { name: '🍳 Egg & Oats Bowl', calories: 420, protein: 22, carbs: 45, fat: 12, mealType: 'breakfast' as const },
  { name: '🍗 Chicken Breast & Rice', calories: 580, protein: 48, carbs: 65, fat: 8, mealType: 'lunch' as const },
  { name: '🥩 Steak & Sweet Potato', calories: 720, protein: 55, carbs: 50, fat: 22, mealType: 'dinner' as const },
  { name: '🥛 Protein Shake (Double)', calories: 280, protein: 40, carbs: 8, fat: 3, mealType: 'snack' as const },
  { name: '🥑 Salmon & Avocado Toast', calories: 490, protein: 28, carbs: 32, fat: 18, mealType: 'breakfast' as const },
  { name: '🍎 Greek Yogurt & Berries', calories: 180, protein: 15, carbs: 22, fat: 2, mealType: 'snack' as const },
];

export default function FoodHydrationTab({
  meals,
  drinks,
  goals,
  onAddMeal,
  onDeleteMeal,
  onAddDrink,
  onDeleteDrink,
}: FoodHydrationTabProps) {
  // Meal Form State
  const [mealName, setMealName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [showManualMeal, setShowManualMeal] = useState(false);

  // Totals
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = meals.reduce((sum, m) => sum + m.fat, 0);
  const totalWaterMl = drinks.reduce((sum, d) => sum + d.amountMl, 0);

  // Progress Percentages
  const calPercent = Math.min(100, Math.round((totalCalories / goals.caloriesGoal) * 100));
  const proteinPercent = Math.min(100, Math.round((totalProtein / goals.proteinGoal) * 100));
  const carbsPercent = Math.min(100, Math.round((totalCarbs / goals.carbsGoal) * 100));
  const fatPercent = Math.min(100, Math.round((totalFat / goals.fatGoal) * 100));
  const waterPercent = Math.min(100, Math.round((totalWaterMl / goals.waterGoalMl) * 100));

  const handleAddManualMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName.trim()) return;

    onAddMeal({
      name: mealName,
      calories: Number(calories) || 0,
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
      mealType,
    });

    // Reset Form
    setMealName('');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFat('');
    setShowManualMeal(false);
  };

  return (
    <div className="flex flex-col gap-5 p-4 pb-20 text-slate-100">
      
      {/* 🚀 Dynamic Calories & Macro Dashboard Card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-5 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Flame className="h-40 w-40 text-emerald-400" />
        </div>

        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">Daily Balance</h3>
            <h2 className="text-2xl font-black text-white font-sans mt-0.5">Energy Intake</h2>
          </div>
          <div className="text-right">
            <span className="text-xs px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded-full font-mono font-bold">
              {goals.caloriesGoal} kcal Target
            </span>
          </div>
        </div>

        {/* Ring / Percentage Bar Visual */}
        <div className="mt-2">
          <div className="flex justify-between text-xs font-mono text-slate-400 mb-1.5">
            <span className="flex items-center gap-1"><Flame className="h-3.5 w-3.5 text-orange-500 fill-orange-500" /> {totalCalories} kcal Consumed</span>
            <span>{calPercent}%</span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500 rounded-full"
              style={{ width: `${calPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Macros Breakdown Bento Row */}
        <div className="grid grid-cols-3 gap-3.5 mt-5">
          <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800/60 text-center">
            <span className="text-[10px] uppercase font-mono tracking-wider text-rose-400">Protein</span>
            <p className="text-lg font-extrabold text-slate-100 mt-1">{totalProtein}g</p>
            <span className="text-[9px] text-slate-400 font-mono">/ {goals.proteinGoal}g ({proteinPercent}%)</span>
            <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-rose-500 transition-all" style={{ width: `${proteinPercent}%` }}></div>
            </div>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800/60 text-center">
            <span className="text-[10px] uppercase font-mono tracking-wider text-amber-400">Carbs</span>
            <p className="text-lg font-extrabold text-slate-100 mt-1">{totalCarbs}g</p>
            <span className="text-[9px] text-slate-400 font-mono">/ {goals.carbsGoal}g ({carbsPercent}%)</span>
            <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-amber-500 transition-all" style={{ width: `${carbsPercent}%` }}></div>
            </div>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800/60 text-center">
            <span className="text-[10px] uppercase font-mono tracking-wider text-sky-400">Fat</span>
            <p className="text-lg font-extrabold text-slate-100 mt-1">{totalFat}g</p>
            <span className="text-[9px] text-slate-400 font-mono">/ {goals.fatGoal}g ({fatPercent}%)</span>
            <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-sky-400 transition-all" style={{ width: `${fatPercent}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* 💧 Interactive Hydration Beaker Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-1.5">
            <GlassWater className="h-5 w-5 text-sky-400" />
            <h3 className="font-extrabold text-white text-lg">Intelligent Hydration</h3>
          </div>
          <span className="text-xs font-mono font-bold text-sky-400 px-2 py-0.5 bg-sky-500/10 rounded-full">
            Goal: {goals.waterGoalMl}ml
          </span>
        </div>

        <div className="flex items-center gap-4 py-1">
          {/* Beaker Liquid Dynamic Column */}
          <div className="w-16 h-28 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col justify-end overflow-hidden relative shadow-sm shrink-0">
            <div
              className="w-full bg-gradient-to-t from-sky-600 via-sky-400 to-sky-300 transition-all duration-700 ease-out flex items-center justify-center text-[10px] text-white font-extrabold font-mono"
              style={{ height: `${waterPercent}%` }}
            >
              {waterPercent > 15 && `${waterPercent}%`}
            </div>
            {/* Overlay Grid markings */}
            <div className="absolute inset-0 bg-transparent flex flex-col justify-between p-1 opacity-20 text-[6px] font-mono select-none pointer-events-none">
              <span>---- MAX</span>
              <span>---- 75%</span>
              <span>---- 50%</span>
              <span>---- 25%</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-2.5">
            <div className="text-slate-400 text-xs">
              Currently Logged:{' '}
              <span className="text-sky-300 font-extrabold text-sm">{totalWaterMl}ml</span>
            </div>

            {/* Quick Add Cups Row */}
            <div className="grid grid-cols-2 gap-2">
              <button
                id="add_water_250"
                onClick={() => onAddDrink({ amountMl: 250, type: 'water' })}
                className="py-2 px-3 bg-sky-500/10 border border-sky-500/20 rounded-xl text-[11px] font-semibold text-sky-300 hover:bg-sky-500/20 active:scale-95 transition-all flex items-center justify-center gap-1"
              >
                <GlassWater className="h-3.5 w-3.5" />
                +250 ml Glass
              </button>
              <button
                id="add_water_500"
                onClick={() => onAddDrink({ amountMl: 500, type: 'water' })}
                className="py-2 px-3 bg-sky-500/15 border border-sky-500/30 rounded-xl text-[11px] font-semibold text-sky-200 hover:bg-sky-500/25 active:scale-95 transition-all flex items-center justify-center gap-1"
              >
                <GlassWater className="h-3.5 w-3.5" />
                +500 ml Bottle
              </button>
              <button
                id="add_shake_400"
                onClick={() => onAddDrink({ amountMl: 350, type: 'protein_shake' })}
                className="py-2 px-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/20 active:scale-95 transition-all col-span-2 flex items-center justify-center gap-1"
              >
                <Coffee className="h-3.5 w-3.5 text-emerald-400" />
                +350 ml Protein Shake
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 🍽️ Meal Log Section */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1 text-slate-200">
            <Utensils className="h-4.5 w-4.5 text-emerald-400" />
            <h3 className="font-extrabold text-sm tracking-tight">Today's Meal Ledger</h3>
          </div>
          <button
            id="toggle_manual_meal"
            onClick={() => setShowManualMeal(!showManualMeal)}
            className="text-[11px] px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl font-bold flex items-center gap-1 shadow-sm text-slate-300 hover:bg-slate-830 active:scale-95 transition-all"
          >
            <Plus className="h-3 w-3 text-emerald-400" />
            {showManualMeal ? 'Hide Form' : 'Add Custom'}
          </button>
        </div>

        {/* Dynamic Manual Meal creation form */}
        {showManualMeal && (
          <form
            id="manual_meal_form"
            onSubmit={handleAddManualMeal}
            className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col gap-3.5"
          >
            <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Log Customized Food
            </h4>
            
            <div className="flex flex-col gap-1 text-xs">
              <label className="text-slate-400 font-semibold mb-0.5">Meal Classification</label>
              <div className="grid grid-cols-4 gap-1 bg-slate-950 p-0.5 rounded-xl border border-slate-850">
                {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMealType(t)}
                    className={`py-1 text-[9px] capitalize rounded-lg font-bold transition-all ${
                      mealType === t ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <input
                id="input_meal_name"
                required
                type="text"
                placeholder="e.g. Scrambled Eggs with Sourdough Bread"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] text-slate-400 font-mono font-bold">KCAL</span>
                <input
                  id="input_meal_calories"
                  type="number"
                  placeholder="350"
                  value={calories}
                  onChange={(e) => setCalories(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-center text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] text-rose-400 font-mono font-bold">PROT(g)</span>
                <input
                  id="input_meal_protein"
                  type="number"
                  placeholder="25"
                  value={protein}
                  onChange={(e) => setProtein(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-center text-white focus:outline-none focus:border-rose-500"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] text-amber-400 font-mono font-bold">CARB(g)</span>
                <input
                  id="input_meal_carbs"
                  type="number"
                  placeholder="40"
                  value={carbs}
                  onChange={(e) => setCarbs(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-center text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] text-sky-400 font-mono font-bold">FAT(g)</span>
                <input
                  id="input_meal_fat"
                  type="number"
                  placeholder="10"
                  value={fat}
                  onChange={(e) => setFat(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-center text-white focus:outline-none focus:border-sky-550"
                />
              </div>
            </div>

            <button
              id="submit_manual_meal"
              type="submit"
              className="py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black rounded-xl text-xs shadow-md active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
            >
              <Apple className="h-4 w-4" />
              Commit Meal to Log
            </button>
          </form>
        )}

        {/* Super Quick Presets Shelf */}
        <div className="bg-slate-900/40 border border-slate-850 p-3.5 rounded-2xl">
          <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 flex items-center gap-1 mb-2">
            <Sparkles className="h-3.3 w-3.3 text-emerald-400" /> TAP TO QUICK-LOG HEALTHY PRESETS
          </span>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {QUICK_MEALS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => onAddMeal(q)}
                className="shrink-0 bg-slate-950 border border-slate-800 hover:border-emerald-500/40 p-2.5 rounded-xl flex flex-col justify-between items-start text-left w-[125px] active:scale-95 transition-all"
              >
                <span className="text-[11px] font-bold text-slate-200 truncate w-full">{q.name}</span>
                <div className="mt-1.5 flex flex-col gap-0.5 w-full">
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold">{q.calories} kcal</span>
                  <span className="text-[8px] text-slate-400 font-mono truncate">P:{q.protein}g C:{q.carbs}g F:{q.fat}g</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Added Food items list */}
        <div className="mt-1 flex flex-col gap-2">
          {meals.length === 0 ? (
            <div className="bg-slate-900/20 border border-dashed border-slate-800 p-8 rounded-2xl text-center text-slate-500 text-xs">
              No food logs committing today. Choose a quick-add preset or enter custom food above!
            </div>
          ) : (
            meals.slice().reverse().map((m) => (
              <div
                key={m.id}
                className="bg-slate-900 border border-slate-800/80 p-3 rounded-2xl flex items-center justify-between shadow-sm"
              >
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] uppercase tracking-wide font-bold px-1.5 py-0.5 bg-slate-850 text-emerald-400 rounded-md">
                      {m.mealType}
                    </span>
                    <h4 className="text-xs font-bold text-slate-100 truncate">{m.name}</h4>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[9px] font-mono text-slate-400">
                    <span className="text-emerald-400 font-bold">{m.calories} kcal</span>
                    <span>• Prot: {m.protein}g</span>
                    <span>• Carb: {m.carbs}g</span>
                    <span>• Fat: {m.fat}g</span>
                  </div>
                </div>
                <button
                  onClick={() => onDeleteMeal(m.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-slate-850/80 rounded-xl transition-all active:scale-90"
                  title="Remove food log entry"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
