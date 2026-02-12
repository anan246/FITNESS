import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));

export const useFitnessStore = create(persist((set, get) => ({
  workouts: [],
  meals: [],
  goals: { weight: null, targetWeight: null, dailyCalories: 2000, weeklyWorkouts: 3 },
  progress: [],
  addWorkout: (workout) => {
    const newWorkout = { ...workout, id: Date.now(), date: new Date().toISOString(), duration: Number(workout.duration), calories: Number(workout.calories) };
    set((state) => ({ workouts: [...state.workouts, newWorkout] }));
  },
  addMeal: (meal) => {
    const newMeal = { ...meal, id: Date.now(), date: new Date().toISOString(), calories: Number(meal.calories) };
    set((state) => ({ meals: [...state.meals, newMeal] }));
  },
  updateGoals: (goals) => set((state) => ({ goals: { ...state.goals, ...goals } })),
  addProgress: (data) => set((state) => ({ progress: [...state.progress, { ...data, date: new Date().toISOString() }] })),
  getTodayWorkouts: () => { const today = new Date().toDateString(); return get().workouts.filter(w => new Date(w.date).toDateString() === today); },
  getTodayMeals: () => { const today = new Date().toDateString(); return get().meals.filter(m => new Date(m.date).toDateString() === today); },
  getTodayCalories: () => get().getTodayMeals().reduce((sum, meal) => sum + (meal.calories || 0), 0),
}), { name: 'fitness-storage' }));

export const useChatStore = create((set) => ({
  messages: [],
  addMessage: (message) => set((state) => ({ messages: [...state.messages, { ...message, id: Date.now() }] })),
  clearMessages: () => set({ messages: [] }),
}));
