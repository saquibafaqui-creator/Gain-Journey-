import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  UtensilsCrossed,
  Images,
  CalendarDays,
  Bell,
  HeartPulse,
  Sparkles
} from 'lucide-react';

// Subcomponents
import AndroidFrame from './components/AndroidFrame';
import Dashboard from './components/Dashboard';
import FoodHydrationTab from './components/FoodHydrationTab';
import GalleryTab from './components/GalleryTab';
import RoutineTab from './components/RoutineTab';
import NotificationsPanel from './components/NotificationsPanel';

// Core Types and Data
import { Meal, Drink, GalleryPhoto, TrackName, UserSubscription, DailyGoalLimits, NotificationItem } from './types';
import { getRoutineForTrack, INITIAL_PRESET_GOALS } from './data/routinesData';

// Safe seed initialization helper
const SEED_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo_1',
    base64Url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    caption: 'My breakfast power bowl with acai, bananas & seeds! 🍓',
    category: 'meal',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'photo_2',
    base64Url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    caption: 'Post-conditioning green recovery shake! Oats and spinach drink.',
    category: 'drink',
    timestamp: new Date().toISOString(),
  },
];

const SEED_MEALS: Meal[] = [
  {
    id: 'meal_1',
    name: '🍳 Poached Egg Oats bowl',
    calories: 420,
    protein: 22,
    carbs: 45,
    fat: 12,
    mealType: 'breakfast',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'meal_2',
    name: '🥛 Double scoop whey shake',
    calories: 280,
    protein: 40,
    carbs: 8,
    fat: 3,
    mealType: 'snack',
    timestamp: new Date().toISOString(),
  }
];

const SEED_DRINKS: Drink[] = [
  {
    id: 'drink_1',
    amountMl: 500,
    type: 'water',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'drink_2',
    amountMl: 350,
    type: 'protein_shake',
    timestamp: new Date().toISOString(),
  }
];

const SEED_NOTIFS: NotificationItem[] = [
  {
    id: 'n_1',
    title: '🔔 Routine Unloaded: Let us begin!',
    body: 'Welcome to Diet & Routine Tracker! Complete Day 1 objectives and check items off to update your status bars.',
    status: 'unread',
    timestamp: new Date().toISOString(),
    type: 'system',
  },
  {
    id: 'n_2',
    title: '💪 Calibration Check: Protein high',
    body: 'A high-protein intake is necessary to preserve muscles during a loss track and synthesize fibers during bulking.',
    status: 'unread',
    timestamp: new Date().toISOString(),
    type: 'routine',
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Shared state variables with lazy local storage recovery
  const [meals, setMeals] = useState<Meal[]>(() => {
    const saved = localStorage.getItem('routinely_meals');
    return saved ? JSON.parse(saved) : SEED_MEALS;
  });

  const [drinks, setDrinks] = useState<Drink[]>(() => {
    const saved = localStorage.getItem('routinely_drinks');
    return saved ? JSON.parse(saved) : SEED_DRINKS;
  });

  const [photos, setPhotos] = useState<GalleryPhoto[]>(() => {
    const saved = localStorage.getItem('routinely_photos');
    return saved ? JSON.parse(saved) : SEED_PHOTOS;
  });

  const [currentTrack, setCurrentTrack] = useState<TrackName>(() => {
    const saved = localStorage.getItem('routinely_track');
    return (saved as TrackName) || 'weight_loss';
  });

  const [completedDaysByTrack, setCompletedDaysByTrack] = useState<Record<TrackName, number[]>>(() => {
    const saved = localStorage.getItem('routinely_completed_days');
    return saved
      ? JSON.parse(saved)
      : { salary_booster: [1, 2], weight_loss: [1, 2, 3], weight_gain: [1] };
  });

  const [subscription, setSubscription] = useState<UserSubscription>(() => {
    const saved = localStorage.getItem('routinely_subs');
    return saved ? JSON.parse(saved) : { isPremium: false, activePlan: 'free' };
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('routinely_notifications');
    return saved ? JSON.parse(saved) : SEED_NOTIFS;
  });

  const [goals, setGoals] = useState<DailyGoalLimits>(() => {
    const saved = localStorage.getItem('routinely_goals_limits');
    if (saved) return JSON.parse(saved);
    // fallback to preset of active track
    return INITIAL_PRESET_GOALS[currentTrack];
  });

  // Watchers to update local storage parameters
  useEffect(() => {
    localStorage.setItem('routinely_meals', JSON.stringify(meals));
  }, [meals]);

  useEffect(() => {
    localStorage.setItem('routinely_drinks', JSON.stringify(drinks));
  }, [drinks]);

  useEffect(() => {
    localStorage.setItem('routinely_photos', JSON.stringify(photos));
  }, [photos]);

  useEffect(() => {
    localStorage.setItem('routinely_track', currentTrack);
    // Align default goals dynamically if user has not customized yet
    const hasCustomGoals = localStorage.getItem('routinely_goals_limits');
    if (!hasCustomGoals) {
      setGoals(INITIAL_PRESET_GOALS[currentTrack]);
    }
  }, [currentTrack]);

  useEffect(() => {
    localStorage.setItem('routinely_completed_days', JSON.stringify(completedDaysByTrack));
  }, [completedDaysByTrack]);

  useEffect(() => {
    localStorage.setItem('routinely_subs', JSON.stringify(subscription));
  }, [subscription]);

  useEffect(() => {
    localStorage.setItem('routinely_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('routinely_goals_limits', JSON.stringify(goals));
  }, [goals]);

  // Actions
  const handleAddMeal = (newMeal: Omit<Meal, 'id' | 'timestamp'>) => {
    const meal: Meal = {
      ...newMeal,
      id: `meal_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };
    setMeals((prev) => [...prev, meal]);

    // Send visual notification feedback
    handleAddNotification({
      title: '🍔 Food Log Update',
      body: `Enjoy your ${meal.name}! Added ${meal.calories} kcal to your dynamic index.`,
      status: 'unread',
      type: 'tracker',
    });
  };

  const handleDeleteMeal = (id: string) => {
    setMeals((prev) => prev.filter((m) => m.id !== id));
  };

  const handleAddDrink = (newDrink: Omit<Drink, 'id' | 'timestamp'>) => {
    const drink: Drink = {
      ...newDrink,
      id: `drink_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };
    setDrinks((prev) => [...prev, drink]);

    // Send visual notification feedback
    handleAddNotification({
      title: '💧 Hydration Logged!',
      body: `Excellent habit! Added +${drink.amountMl}ml of fluids to your beaker.`,
      status: 'unread',
      type: 'tracker',
    });
  };

  const handleDeleteDrink = (id: string) => {
    setDrinks((prev) => prev.filter((d) => d.id !== id));
  };

  const handleAddPhoto = (newPhoto: Omit<GalleryPhoto, 'id' | 'timestamp'>) => {
    const photo: GalleryPhoto = {
      ...newPhoto,
      id: `photo_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };
    setPhotos((prev) => [...prev, photo]);

    // Send notification feedback
    handleAddNotification({
      title: '📸 Photo Saved to Diary',
      body: `Sustained visual milestone logged: "${photo.caption.slice(0, 32)}..."`,
      status: 'unread',
      type: 'tracker',
    });
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleToggleDayCompleted = (dayNumber: number) => {
    setCompletedDaysByTrack((prev) => {
      const alreadyCompleted = prev[currentTrack];
      const isCompleted = alreadyCompleted.includes(dayNumber);
      let updated: number[];
      
      if (isCompleted) {
        updated = alreadyCompleted.filter((d) => d !== dayNumber);
      } else {
        updated = [...alreadyCompleted, dayNumber].sort((a, b) => a - b);
      }

      // If completing, trigger premium alert toast
      if (!isCompleted) {
        handleAddNotification({
          title: '🔥 Routine Goal Completed!',
          body: `Day ${dayNumber} successfully checked! Keep your steak thriving.`,
          status: 'unread',
          type: 'routine',
        });
      }

      return {
        ...prev,
        [currentTrack]: updated,
      };
    });
  };

  const handleAddNotification = (newNotif: Omit<NotificationItem, 'id' | 'timestamp'>) => {
    const notif: NotificationItem = {
      ...newNotif,
      id: `n_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };
    setNotifications((prev) => [...prev, notif]);
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, status: 'read' })));
  };

  const handleUpgradeToPremium = () => {
    setSubscription({
      isPremium: true,
      activePlan: 'premium',
      unlockedAt: new Date().toISOString(),
    });

    handleAddNotification({
      title: '⭐ Premium Gold Unlocked!',
      body: 'Thank you! Comprehensive 30-Day expert tracks, custom exercises, and advanced checklists are fully activated.',
      status: 'unread',
      type: 'billing',
    });
  };

  const handleUpdateGoals = (newGoals: Partial<DailyGoalLimits>) => {
    setGoals((prev) => ({
      ...prev,
      ...newGoals,
    }));
  };

  // Generate tasks for current track view
  const activeRoutineTasks = getRoutineForTrack(currentTrack, subscription.isPremium);
  const completedDays = completedDaysByTrack[currentTrack] || [];
  const unreadNotifsCount = notifications.filter((n) => n.status === 'unread').length;

  return (
    <AndroidFrame title="Diet & Routine Tracker">
      {/* Scrollable Main Content Container */}
      <div className="flex-1 overflow-y-auto bg-slate-950 pb-20">
        
        {/* Immersive Top Brand Banner */}
        <div className="bg-gradient-to-r from-emerald-500/10 via-slate-900 to-teal-500/10 border-b border-slate-900 px-5 py-4 flex justify-between items-center select-none">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-6 w-6 text-emerald-400" />
            <div>
              <h1 className="text-sm font-black text-white tracking-wide font-sans">ROUTINELY & DIET</h1>
              <span className="text-[9px] font-mono text-emerald-400/90 font-bold tracking-widest block -mt-1.5 uppercase">
                Life Companion Shell
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('notifications')}
              className="relative p-1.5 bg-slate-950 rounded-xl border border-slate-800 hover:text-slate-200 transition-colors"
              title="Notification Centre inbox"
            >
              <Bell className="h-4.2 w-4.2 text-slate-300" />
              {unreadNotifsCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-rose-500 rounded-full text-[8.5px] font-black text-white flex items-center justify-center border border-slate-950">
                  {unreadNotifsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Tab-driven visual displays */}
        {activeTab === 'dashboard' && (
          <Dashboard
            meals={meals}
            drinks={drinks}
            photos={photos}
            currentTrack={currentTrack}
            completedDays={completedDays}
            subscription={subscription}
            goals={goals}
            onUpdateGoals={handleUpdateGoals}
            onSetTab={setActiveTab}
          />
        )}

        {activeTab === 'tracker' && (
          <FoodHydrationTab
            meals={meals}
            drinks={drinks}
            goals={goals}
            onAddMeal={handleAddMeal}
            onDeleteMeal={handleDeleteMeal}
            onAddDrink={handleAddDrink}
            onDeleteDrink={handleDeleteDrink}
          />
        )}

        {activeTab === 'gallery' && (
          <GalleryTab
            photos={photos}
            onAddPhoto={handleAddPhoto}
            onDeletePhoto={handleDeletePhoto}
          />
        )}

        {activeTab === 'routines' && (
          <RoutineTab
            currentTrack={currentTrack}
            onSelectTrack={setCurrentTrack}
            routineTasks={activeRoutineTasks}
            completedDays={completedDays}
            onToggleDayCompleted={handleToggleDayCompleted}
            subscription={subscription}
            onUpgradeToPremium={handleUpgradeToPremium}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsPanel
            notifications={notifications}
            onAddNotification={handleAddNotification}
            onClearNotifications={handleClearNotifications}
            onMarkAllRead={handleMarkAllRead}
          />
        )}

      </div>

      {/* 📱 Sticky Bottom Mobile Drawer Navigation Bar */}
      <div className="absolute bottom-0 inset-x-0 bg-slate-950 border-t border-slate-850 px-2 py-1 flex items-center justify-around z-30 select-none backdrop-blur-md bg-opacity-95">
        
        <button
          id="btn_nav_dashboard"
          onClick={() => setActiveTab('dashboard')}
          className={`relative py-2 px-3 rounded-xl flex flex-col items-center gap-0.5 transition-all text-center shrink-0 w-16 ${
            activeTab === 'dashboard' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Home Summary"
        >
          <LayoutDashboard className="h-5 w-5" />
          <span className="text-[9px] font-bold font-sans tracking-wide">Home</span>
          {activeTab === 'dashboard' && (
            <span className="absolute bottom-0 h-1 w-4 bg-emerald-400 rounded-full"></span>
          )}
        </button>

        <button
          id="btn_nav_tracker"
          onClick={() => setActiveTab('tracker')}
          className={`relative py-2 px-3 rounded-xl flex flex-col items-center gap-0.5 transition-all text-center shrink-0 w-16 ${
            activeTab === 'tracker' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Log Calories"
        >
          <UtensilsCrossed className="h-5 w-5" />
          <span className="text-[9px] font-bold font-sans tracking-wide">Log Food</span>
          {activeTab === 'tracker' && (
            <span className="absolute bottom-0 h-1 w-4 bg-emerald-400 rounded-full"></span>
          )}
        </button>

        <button
          id="btn_nav_gallery"
          onClick={() => setActiveTab('gallery')}
          className={`relative py-2 px-3 rounded-xl flex flex-col items-center gap-0.5 transition-all text-center shrink-0 w-16 ${
            activeTab === 'gallery' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Meal Photography Diary"
        >
          <Images className="h-5 w-5" />
          <span className="text-[9px] font-bold font-sans tracking-wide">Gallery</span>
          {activeTab === 'gallery' && (
            <span className="absolute bottom-0 h-1 w-4 bg-emerald-400 rounded-full"></span>
          )}
        </button>

        <button
          id="btn_nav_routines"
          onClick={() => setActiveTab('routines')}
          className={`relative py-2 px-3 rounded-xl flex flex-col items-center gap-0.5 transition-all text-center shrink-0 w-16 ${
            activeTab === 'routines' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="30-Days Masterclasses"
        >
          <CalendarDays className="h-5 w-5" />
          <span className="text-[9px] font-bold font-sans tracking-wide">Routines</span>
          {activeTab === 'routines' && (
            <span className="absolute bottom-0 h-1 w-4 bg-emerald-400 rounded-full"></span>
          )}
        </button>

        <button
          id="btn_nav_alerts"
          onClick={() => setActiveTab('notifications')}
          className={`relative py-2 px-3 rounded-xl flex flex-col items-center gap-0.5 transition-all text-center shrink-0 w-16 ${
            activeTab === 'notifications' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
          }`}
          title="Alerts Tray"
        >
          <Bell className="h-5 w-5" />
          <span className="text-[9px] font-bold font-sans tracking-wide">Alerts</span>
          {unreadNotifsCount > 0 && (
            <span className="absolute top-1.5 right-3 h-2 w-2 rounded-full bg-rose-500 border border-slate-950 animate-pulse"></span>
          )}
          {activeTab === 'notifications' && (
            <span className="absolute bottom-0 h-1 w-4 bg-emerald-400 rounded-full"></span>
          )}
        </button>

      </div>
    </AndroidFrame>
  );
}
