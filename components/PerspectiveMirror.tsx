
import React, { useState } from 'react';
import { analyzePerspective } from '../geminiService';
import { PerspectiveAnalysis } from '../types';
import { Sparkles, ArrowRight, Lightbulb, ShieldCheck, RefreshCw } from 'lucide-react';

export const PerspectiveMirror: React.FC = () => {
  const [scenario, setScenario] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<PerspectiveAnalysis | null>(null);

  const handleAnalyze = async () => {
    if (!scenario.trim()) return;
    setLoading(true);
    try {
      const result = await analyzePerspective(scenario);
      setAnalysis(result);
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Perspective Mirror</h2>
            <p className="text-slate-500">Share a thought or situation. Let's look at it from different angles together.</p>
          </div>
        </div>

        <div className="relative">
          <textarea
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            placeholder="e.g., 'My neighbor looked at me strangely today, I think they might be upset with me.'"
            className="w-full min-h-[140px] p-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-indigo-500 text-slate-700 text-lg placeholder:text-slate-400"
          />
          <button
            onClick={handleAnalyze}
            disabled={loading || !scenario.trim()}
            className="absolute bottom-4 right-4 bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center space-x-2 hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? (
              <RefreshCw className="animate-spin" size={20} />
            ) : (
              <>
                <span>Analyze</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-700 flex items-center space-x-2">
              <Lightbulb size={20} className="text-yellow-500" />
              <span>Alternative Viewpoints</span>
            </h3>
            {analysis.alternativePerspectives.map((alt, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border-l-4 border-indigo-400 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-indigo-900">{alt.label}</span>
                  <span className="text-xs px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full font-medium">Likelihood: {alt.likelihood}</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{alt.description}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-700 flex items-center space-x-2">
              <ShieldCheck size={20} className="text-green-500" />
              <span>Cognitive Grounding</span>
            </h3>
            <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-green-900">
              <p className="text-lg italic font-medium">"{analysis.cognitiveGrounding}"</p>
              <div className="mt-4 text-sm text-green-700 opacity-80">
                This thought is designed to help anchor you in the present moment.
              </div>
            </div>
            
            <button 
              onClick={() => {setAnalysis(null); setScenario('');}}
              className="w-full py-4 text-slate-500 font-medium border-2 border-dashed border-slate-200 rounded-2xl hover:bg-slate-50 transition"
            >
              Clear and New Reflection
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
