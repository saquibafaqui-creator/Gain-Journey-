export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: string;
  photoId?: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface Drink {
  id: string;
  amountMl: number;
  type: 'water' | 'coffee' | 'juice' | 'soda' | 'protein_shake';
  timestamp: string;
}

export interface GalleryPhoto {
  id: string;
  base64Url: string;
  caption: string;
  timestamp: string;
  category: 'meal' | 'drink' | 'progress' | 'other';
}

export interface RoutineTask {
  dayNumber: number;
  title: string;
  taskDescription: string;
  tips: string[];
  type: 'free' | 'premium';
  category: 'career' | 'workout' | 'nutrition' | 'mindset';
  durationMin?: number;
}

export type TrackName = 'salary_booster' | 'weight_loss' | 'weight_gain';

export interface ActiveTrackState {
  trackName: TrackName;
  currentDay: number;
  completedDays: number[]; // Completed day numbers (e.g., [1, 2, 3])
  customProgramDays: RoutineTask[]; // Auto-generated/prepared days
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  status: 'unread' | 'read';
  timestamp: string;
  type: 'routine' | 'tracker' | 'billing' | 'system';
}

export interface UserSubscription {
  isPremium: boolean;
  unlockedAt?: string;
  activePlan: 'free' | 'premium';
}

export interface DailyGoalLimits {
  caloriesGoal: number;
  proteinGoal: number;
  carbsGoal: number;
  fatGoal: number;
  waterGoalMl: number;
}
