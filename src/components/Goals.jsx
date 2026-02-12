import { useState } from 'react';
import { useFitnessStore } from '../store';
import { Target, Save } from 'lucide-react';

export default function Goals() {
  const { goals, updateGoals, addProgress } = useFitnessStore();
  const [formData, setFormData] = useState(goals);
  const [weight, setWeight] = useState('');

  const handleSave = () => {
    updateGoals(formData);
  };

  const handleAddProgress = () => {
    if (weight) {
      addProgress({ weight: parseFloat(weight) });
      setWeight('');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Goals</h2>
        <p className="text-gray-400">Set and track your fitness goals</p>
      </div>

      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl">
            <Target size={24} />
          </div>
          <h3 className="text-xl font-bold">Your Goals</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Current Weight (kg)</label>
            <input type="number" value={formData.weight || ''} onChange={(e) => setFormData({ ...formData, weight: e.target.value })} className="input-field" placeholder="Enter current weight" />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Target Weight (kg)</label>
            <input type="number" value={formData.targetWeight || ''} onChange={(e) => setFormData({ ...formData, targetWeight: e.target.value })} className="input-field" placeholder="Enter target weight" />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Daily Calorie Goal</label>
            <input type="number" value={formData.dailyCalories} onChange={(e) => setFormData({ ...formData, dailyCalories: e.target.value })} className="input-field" />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Weekly Workout Goal</label>
            <input type="number" value={formData.weeklyWorkouts} onChange={(e) => setFormData({ ...formData, weeklyWorkouts: e.target.value })} className="input-field" />
          </div>

          <button onClick={handleSave} className="btn-primary w-full flex items-center justify-center gap-2">
            <Save size={20} />
            Save Goals
          </button>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-bold mb-4">Log Weight Progress</h3>
        <div className="flex gap-2">
          <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="input-field flex-1" placeholder="Enter weight (kg)" />
          <button onClick={handleAddProgress} className="btn-primary">Add</button>
        </div>
      </div>
    </div>
  );
}
