
import React, { useState } from 'react';
import { AppView, MemoryScore } from './types';
import { PatternMemory } from './components/PatternMemory';
import { PerspectiveMirror } from './components/PerspectiveMirror';
import { LayoutGrid, Brain, Eye, History, ChevronRight, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('dashboard');
  const [memoryHistory, setMemoryHistory] = useState<MemoryScore[]>([
    { date: 'Mon', level: 3, accuracy: 80 },
    { date: 'Tue', level: 4, accuracy: 85 },
    { date: 'Wed', level: 2, accuracy: 70 },
  ]);

  const handleMemoryComplete = (level: number) => {
    const newScore = {
      date: new Date().toLocaleDateString('en-US', { weekday: 'short' }),
      level,
      accuracy: Math.min(100, (level / 10) * 100)
    };
    setMemoryHistory(prev => [...prev.slice(-6), newScore]);
    alert(`Great session! You reached level ${level}.`);
    setView('dashboard');
  };

  const renderView = () => {
    switch (view) {
      case 'memory':
        return <PatternMemory onComplete={handleMemoryComplete} />;
      case 'perspective':
        return <PerspectiveMirror />;
      case 'history':
        return (
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold mb-6">Cognitive Progress</h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={memoryHistory}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Line type="monotone" dataKey="level" stroke="#4f46e5" strokeWidth={3} dot={{ r: 6, fill: '#4f46e5' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-indigo-50 p-4 rounded-2xl">
                <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider">Avg Level</p>
                <p className="text-2xl font-bold text-indigo-900">
                  {(memoryHistory.reduce((acc, curr) => acc + curr.level, 0) / memoryHistory.length).toFixed(1)}
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs text-slate-600 font-bold uppercase tracking-wider">Sessions</p>
                <p className="text-2xl font-bold text-slate-900">{memoryHistory.length}</p>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button 
                onClick={() => setView('memory')}
                className="group p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
              >
                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl w-fit mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Brain size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Memory Forge</h3>
                <p className="text-slate-500 leading-relaxed mb-4">Focus your attention and expand your working memory with pattern visualization.</p>
                <div className="flex items-center text-blue-600 font-semibold text-sm">
                  <span>Start Training</span>
                  <ChevronRight size={16} className="ml-1" />
                </div>
              </button>

              <button 
                onClick={() => setView('perspective')}
                className="group p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
              >
                <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl w-fit mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Eye size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Perspective Mirror</h3>
                <p className="text-slate-500 leading-relaxed mb-4">Reframe your thoughts. Use AI to explore alternative, grounded interpretations of scenarios.</p>
                <div className="flex items-center text-indigo-600 font-semibold text-sm">
                  <span>Shift Perspective</span>
                  <ChevronRight size={16} className="ml-1" />
                </div>
              </button>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Daily Affirmation</h3>
                  <p className="text-indigo-100 italic text-lg max-w-lg">
                    "I am the architect of my own perception. Every thought is a bridge to understanding, and I choose to build bridges of clarity and calm."
                  </p>
                </div>
                <Activity className="opacity-40" size={48} />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('dashboard')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <Activity size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">MindAnchor</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-1">
            <button onClick={() => setView('dashboard')} className={`px-4 py-2 rounded-lg font-medium transition ${view === 'dashboard' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>Dashboard</button>
            <button onClick={() => setView('history')} className={`px-4 py-2 rounded-lg font-medium transition ${view === 'history' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}>Stats</button>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {renderView()}
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-4 flex justify-around items-center md:hidden z-50">
        <button onClick={() => setView('dashboard')} className={`flex flex-col items-center space-y-1 ${view === 'dashboard' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <LayoutGrid size={24} />
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button onClick={() => setView('memory')} className={`flex flex-col items-center space-y-1 ${view === 'memory' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <Brain size={24} />
          <span className="text-[10px] font-bold">Memory</span>
        </button>
        <button onClick={() => setView('perspective')} className={`flex flex-col items-center space-y-1 ${view === 'perspective' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <Eye size={24} />
          <span className="text-[10px] font-bold">Mirror</span>
        </button>
        <button onClick={() => setView('history')} className={`flex flex-col items-center space-y-1 ${view === 'history' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <History size={24} />
          <span className="text-[10px] font-bold">Stats</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
