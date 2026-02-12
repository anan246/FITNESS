import { Home, Dumbbell, Apple, Target, MessageCircle, LogOut } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase';
import { useAuthStore } from '../store';

export default function Sidebar({ activeTab, setActiveTab }) {
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await signOut(auth);
    logout();
  };

  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'workouts', icon: Dumbbell, label: 'Workouts' },
    { id: 'nutrition', icon: Apple, label: 'Nutrition' },
    { id: 'goals', icon: Target, label: 'Goals' },
    { id: 'chat', icon: MessageCircle, label: 'AI Coach' },
  ];

  return (
    <div className="glass h-screen w-64 p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">FitAI</h1>
        <p className="text-sm text-gray-400 mt-1">{user?.email}</p>
      </div>

      <nav className="flex-1 space-y-2">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === tab.id ? 'bg-gradient-to-r from-indigo-500 to-purple-600' : 'hover:bg-white/10'}`}>
            <tab.icon size={20} />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/20 text-red-400 transition-all">
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  );
}
