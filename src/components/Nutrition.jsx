import { useState } from 'react';
import { useFitnessStore } from '../store';
import { Plus, Apple, Flame } from 'lucide-react';

const mealTemplates = [
  { name: 'Oatmeal', calories: 150, protein: 5, carbs: 27, fat: 3, type: 'Breakfast' },
  { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, type: 'Lunch' },
  { name: 'Greek Yogurt', calories: 100, protein: 17, carbs: 6, fat: 0.4, type: 'Snack' },
  { name: 'Salmon', calories: 206, protein: 22, carbs: 0, fat: 13, type: 'Dinner' },
];

export default function Nutrition() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '', type: '' });
  const { meals, addMeal, getTodayCalories, goals } = useFitnessStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    addMeal(formData);
    setFormData({ name: '', calories: '', protein: '', carbs: '', fat: '', type: '' });
    setShowForm(false);
  };

  const quickAdd = (template) => {
    addMeal(template);
  };

  const todayCalories = getTodayCalories();
  const calorieProgress = (todayCalories / goals.dailyCalories) * 100;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-2">Nutrition</h2>
          <p className="text-gray-400">Track your meals</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Add Meal
        </button>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-400">Daily Calories</p>
            <p className="text-3xl font-bold">{todayCalories} / {goals.dailyCalories}</p>
          </div>
          <Flame size={48} className="text-orange-400" />
        </div>
        <div className="w-full bg-gray-700 rounded-full h-4">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 h-4 rounded-full transition-all" style={{ width: `${Math.min(calorieProgress, 100)}%` }}></div>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Log Meal</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Meal name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" required />
            <div className="grid grid-cols-2 gap-4">
              <input type="number" placeholder="Calories" value={formData.calories} onChange={(e) => setFormData({ ...formData, calories: e.target.value })} className="input-field" required />
              <input type="text" placeholder="Type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="input-field" required />
            </div>
            <button type="submit" className="btn-primary w-full">Save Meal</button>
          </form>
        </div>
      )}

      <div>
        <h3 className="text-xl font-bold mb-4">Quick Add</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mealTemplates.map((template, idx) => (
            <div key={idx} className="card cursor-pointer hover:scale-105" onClick={() => quickAdd(template)}>
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                  <Apple size={20} />
                </div>
                <div>
                  <p className="font-semibold">{template.name}</p>
                  <p className="text-xs text-gray-400">{template.type}</p>
                </div>
              </div>
              <p className="text-sm text-orange-400 font-semibold">{template.calories} cal</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4">Recent Meals</h3>
        <div className="space-y-3">
          {meals.slice(-10).reverse().map((meal) => (
            <div key={meal.id} className="card">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                    <Apple size={20} />
                  </div>
                  <div>
                    <p className="font-semibold">{meal.name}</p>
                    <p className="text-sm text-gray-400">{new Date(meal.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-orange-400">{meal.calories} cal</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
