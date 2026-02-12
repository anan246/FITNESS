import { useState } from 'react';
import { useFitnessStore } from '../store';
import { Plus, Dumbbell, Clock, Flame } from 'lucide-react';

const workoutTemplates = [
  { name: 'Push-ups', duration: 15, calories: 50, type: 'Strength' },
  { name: 'Running', duration: 30, calories: 300, type: 'Cardio' },
  { name: 'Yoga', duration: 45, calories: 150, type: 'Flexibility' },
  { name: 'Squats', duration: 20, calories: 100, type: 'Strength' },
];

export default function Workouts() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', duration: '', calories: '', type: '' });
  const { workouts, addWorkout } = useFitnessStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Adding workout:', formData);
    addWorkout(formData);
    setFormData({ name: '', duration: '', calories: '', type: '' });
    setShowForm(false);
  };

  const quickAdd = (template) => {
    console.log('Quick adding:', template);
    addWorkout(template);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-2">Workouts</h2>
          <p className="text-gray-400">Track your exercises</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Add Workout
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Log Workout</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Exercise name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Duration (min)"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="input-field"
                required
              />
              <input
                type="number"
                placeholder="Calories"
                value={formData.calories}
                onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                className="input-field"
                required
              />
            </div>
            <input
              type="text"
              placeholder="Type (e.g., Cardio, Strength)"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="input-field"
              required
            />
            <button type="submit" className="btn-primary w-full">Save Workout</button>
          </form>
        </div>
      )}

      <div>
        <h3 className="text-xl font-bold mb-4">Quick Add</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {workoutTemplates.map((template, idx) => (
            <div key={idx} className="card cursor-pointer hover:scale-105" onClick={() => quickAdd(template)}>
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-2 rounded-lg">
                  <Dumbbell size={20} />
                </div>
                <div>
                  <p className="font-semibold">{template.name}</p>
                  <p className="text-xs text-gray-400">{template.type}</p>
                </div>
              </div>
              <div className="flex gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock size={14} /> {template.duration}m
                </span>
                <span className="flex items-center gap-1">
                  <Flame size={14} /> {template.calories} cal
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4">Recent Workouts ({workouts.length})</h3>
        {workouts.length === 0 ? (
          <p className="text-gray-400">No workouts yet. Add your first workout above!</p>
        ) : (
          <div className="space-y-3">
            {workouts.slice(-10).reverse().map((workout) => (
              <div key={workout.id} className="card">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                      <Dumbbell size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">{workout.name}</p>
                      <p className="text-sm text-gray-400">{new Date(workout.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">{workout.duration} min</p>
                    <p className="text-sm font-semibold text-orange-400">{workout.calories} cal</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
