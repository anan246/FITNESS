import { useFitnessStore } from '../store';
import { Activity, Flame, Target, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { goals, getTodayWorkouts, getTodayCalories, progress } = useFitnessStore();
  const todayWorkouts = getTodayWorkouts();
  const todayCalories = getTodayCalories();

  const stats = [
    { icon: Activity, label: 'Workouts Today', value: todayWorkouts.length, color: 'from-blue-500 to-cyan-500' },
    { icon: Flame, label: 'Calories', value: todayCalories, target: goals.dailyCalories, color: 'from-orange-500 to-red-500' },
    { icon: Target, label: 'Weekly Goal', value: `${todayWorkouts.length}/${goals.weeklyWorkouts}`, color: 'from-green-500 to-emerald-500' },
    { icon: TrendingUp, label: 'Progress', value: progress.length, color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div><h2 className="text-3xl font-bold mb-2">Dashboard</h2><p className="text-gray-400">Track your fitness journey</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="card">
            <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-xl w-fit mb-3`}><stat.icon size={24} /></div>
            <p className="text-gray-400 text-sm">{stat.label}</p>
            <p className="text-3xl font-bold mt-1">{stat.value}{stat.target && <span className="text-lg text-gray-400">/{stat.target}</span>}</p>
          </div>
        ))}
      </div>
      {progress.length > 0 && (
        <div className="card"><h3 className="text-xl font-bold mb-4">Weight Progress</h3><ResponsiveContainer width="100%" height={300}><LineChart data={progress}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" /><XAxis dataKey="date" stroke="#9ca3af" /><YAxis stroke="#9ca3af" /><Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }} /><Line type="monotone" dataKey="weight" stroke="#8b5cf6" strokeWidth={2} /></LineChart></ResponsiveContainer></div>
      )}
    </div>
  );
}
