
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { PIPELINE_STEPS, DEFAULT_REWARDS, DEFAULT_GA_CONFIG } from '../constants';
import { ProjectStatus, Activity, TestCase, RLStep } from '../types';
import { geminiService } from '../services/geminiService';
import { 
  Loader2, Target, Zap, Bug, Gauge, Network, Settings2, 
  ChevronRight, Play, CheckCircle2, AlertCircle, BarChart3,
  Dna, Cpu, Download, History
} from 'lucide-react';

const ProjectDetail: React.FC = () => {
  const { id } = useParams();
  const [activeStep, setActiveStep] = useState(0);
  const [status, setStatus] = useState(ProjectStatus.IDLE);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [advice, setAdvice] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const steps = [
    { id: 'static', label: 'Static Analysis', icon: <Target size={18}/> },
    { id: 'warmup', label: 'Warm-up Crawl', icon: <Zap size={18}/> },
    { id: 'rl', label: 'Hybrid RL Exploration', icon: <Cpu size={18}/> },
    { id: 'ga', label: 'GA Prioritization', icon: <Dna size={18}/> },
    { id: 'execute', label: 'Execution', icon: <Play size={18}/> },
    { id: 'report', label: 'Reporting', icon: <BarChart3 size={18}/> },
  ];

  const runStaticAnalysis = async () => {
    setLoading(true);
    setStatus(ProjectStatus.ANALYZING);
    const results = await geminiService.analyzeApkMetadata("com.example.ecommerce");
    setActivities(results.map(a => ({ ...a, discovery: 'static' } as Activity)));
    setAdvice(await geminiService.getTestingAdvice(results));
    setLoading(false);
    setActiveStep(1);
  };

  const runWarmup = () => {
    setLoading(true);
    setStatus(ProjectStatus.WARMUP);
    setTimeout(() => {
      // Simulate finding dynamic fragments
      setActivities(prev => [...prev, {
        id: 'dyn_1', name: 'RuntimePromotionPopup', isFragment: true, 
        components: ['CloseButton', 'ImageView'], risky: true, type: 'popup', discovery: 'dynamic'
      }]);
      setLoading(false);
      setActiveStep(2);
    }, 1500);
  };

  const runHybridRL = () => {
    setLoading(true);
    setStatus(ProjectStatus.EXPLORING);
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        const mockTests: TestCase[] = Array.from({length: 12}).map((_, i) => ({
          id: `EP_${i+101}`,
          steps: [],
          metrics: {
            coverage: 0.3 + Math.random() * 0.5,
            fault_likelihood: Math.random(),
            novelty: Math.random(),
            time_cost: 30 + Math.random() * 120
          }
        }));
        setTestCases(mockTests);
        setLoading(false);
        setActiveStep(3);
      }
    }, 100);
  };

  const runGA = () => {
    setLoading(true);
    setStatus(ProjectStatus.PRIORITIZING);
    setTimeout(() => {
      const w = [0.4, 0.3, 0.2, 0.1]; // w1..w4
      const prioritized = [...testCases].map(tc => ({
        ...tc,
        fitness: (w[0] * tc.metrics.coverage) + 
                 (w[1] * tc.metrics.fault_likelihood) + 
                 (w[2] * tc.metrics.novelty) - 
                 (w[3] * (tc.metrics.time_cost / 200))
      })).sort((a, b) => (b.fitness || 0) - (a.fitness || 0));
      setTestCases(prioritized);
      setLoading(false);
      setActiveStep(4);
    }, 2000);
  };

  const runFinalExecution = () => {
    setLoading(true);
    setStatus(ProjectStatus.EXECUTING);
    setTimeout(() => {
        setLoading(false);
        setActiveStep(5);
    }, 2000);
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* Experiment Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
            <Cpu />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Experiment #402: E-Commerce Smoke</h2>
            <p className="text-sm text-slate-500 font-medium flex items-center gap-2">
              <History size={14} /> Started 12 mins ago • Hybrid RL + GA
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">
                Seed: 42991
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                status === ProjectStatus.COMPLETED ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
            }`}>
                {status}
            </span>
        </div>
      </div>

      {/* Pipeline Navigation */}
      <div className="grid grid-cols-6 gap-2">
        {steps.map((s, idx) => (
          <button 
            key={s.id}
            disabled={idx > activeStep + 1}
            onClick={() => setActiveStep(idx)}
            className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
              activeStep === idx 
                ? 'bg-indigo-50 border-indigo-600 text-indigo-700' 
                : idx < activeStep 
                  ? 'bg-white border-indigo-200 text-indigo-400'
                  : 'bg-white border-slate-100 text-slate-300'
            }`}
          >
            {s.icon}
            <span className="text-[10px] font-bold uppercase tracking-tight">{s.label}</span>
          </button>
        ))}
      </div>

      {/* Main Action Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          
          {/* Step 1: Static */}
          {activeStep === 0 && (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-2">
              <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-2xl font-bold text-slate-900">1. Static Analysis</h3>
                    <p className="text-slate-500 mt-1">Extracting Manifest, Resources, and Inferred UI Graph.</p>
                </div>
                <button onClick={runStaticAnalysis} disabled={loading} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all">
                  {loading ? <Loader2 className="animate-spin" size={18}/> : <Target size={18}/>}
                  Run Analysis
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activities.filter(a => a.discovery === 'static').map(act => (
                  <div key={act.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{act.type}</span>
                        {act.risky && <AlertCircle size={14} className="text-orange-500"/>}
                    </div>
                    <p className="font-bold text-slate-800 text-sm">{act.name}</p>
                    <div className="mt-3 flex flex-wrap gap-1">
                        {act.components.map(c => <span key={c} className="text-[9px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-500 font-medium">{c}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Warm-up */}
          {activeStep === 1 && (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900">2. Runtime Discovery (Warm-up)</h3>
                        <p className="text-slate-500 mt-1">Finding components that only appear during execution.</p>
                    </div>
                    <button onClick={runWarmup} disabled={loading} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all">
                        {loading ? <Loader2 className="animate-spin" size={18}/> : <Zap size={18}/>}
                        Start Warm-up
                    </button>
                </div>
                {activities.some(a => a.discovery === 'dynamic') ? (
                    <div className="p-6 bg-orange-50 rounded-2xl border border-orange-100 flex items-center gap-6">
                        <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-orange-500 border border-orange-200 shadow-sm">
                            <AlertCircle size={32}/>
                        </div>
                        <div>
                            <p className="font-bold text-orange-900">Hidden Components Detected</p>
                            <p className="text-orange-700 text-sm">Found dynamic fragments: {activities.filter(a => a.discovery === 'dynamic').map(a => a.name).join(', ')}</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-12 text-slate-400">
                        <Zap size={48} className="mx-auto mb-4 opacity-20"/>
                        <p>No runtime-only components detected yet.</p>
                    </div>
                )}
            </div>
          )}

          {/* Step 3: RL */}
          {activeStep === 2 && (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900">3. Hybrid RL Exploration</h3>
                        <p className="text-slate-500 mt-1">Actor-Critic + DDQN training loop in progress.</p>
                    </div>
                    <button onClick={runHybridRL} disabled={loading} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all">
                        {loading ? <Loader2 className="animate-spin" size={18}/> : <Cpu size={18}/>}
                        Train Agent
                    </button>
                </div>

                {loading && (
                    <div className="space-y-6">
                        <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
                            <div className="bg-indigo-600 h-full transition-all duration-300" style={{width: `${progress}%`}}></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-900 rounded-xl text-xs font-mono text-emerald-400 space-y-1">
                                <p>{`> Episode ${Math.floor(progress/10) + 1} started`}</p>
                                <p>{`> Policy exploration: 0.85`}</p>
                                <p className="text-indigo-400">{`> Action: TAP(btn_buy)`}</p>
                                <p>{`> Reward: +5.0 (Novel State)`}</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col items-center justify-center">
                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Current State Embedding</p>
                                <div className="flex gap-1">
                                    {[1,0,1,1,0,1,0].map((v, i) => <div key={i} className={`w-3 h-3 rounded-sm ${v ? 'bg-indigo-500' : 'bg-slate-200'}`}></div>)}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {testCases.length > 0 && !loading && (
                    <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <CheckCircle2 className="text-indigo-600" />
                            <p className="font-bold text-indigo-900">Exploration Complete: {testCases.length} Episodes Generated</p>
                        </div>
                        <span className="text-indigo-700 font-bold">Avg. Reward: 18.4</span>
                    </div>
                )}
            </div>
          )}

          {/* Step 4: GA */}
          {activeStep === 3 && (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900">4. GA Test Prioritization</h3>
                        <p className="text-slate-500 mt-1">Evolving rankings using the fitness function.</p>
                    </div>
                    <button onClick={runGA} disabled={loading} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all">
                        {loading ? <Loader2 className="animate-spin" size={18}/> : <Dna size={18}/>}
                        Evolve Population
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Rank</th>
                                <th className="px-4 py-3 font-semibold">Episode ID</th>
                                <th className="px-4 py-3 font-semibold">Coverage (w1)</th>
                                <th className="px-4 py-3 font-semibold">Fault Lkhd (w2)</th>
                                <th className="px-4 py-3 font-semibold">Novelty (w3)</th>
                                <th className="px-4 py-3 font-semibold text-right">Fitness</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {testCases.map((tc, idx) => (
                                <tr key={tc.id} className="hover:bg-slate-50 group">
                                    <td className="px-4 py-3 font-bold text-indigo-600">#{idx + 1}</td>
                                    <td className="px-4 py-3 font-medium text-slate-900">{tc.id}</td>
                                    <td className="px-4 py-3">{(tc.metrics.coverage * 100).toFixed(1)}%</td>
                                    <td className="px-4 py-3">{(tc.metrics.fault_likelihood * 10).toFixed(1)}</td>
                                    <td className="px-4 py-3">{(tc.metrics.novelty * 100).toFixed(1)}%</td>
                                    <td className="px-4 py-3 text-right font-black text-slate-800">
                                        {tc.fitness ? tc.fitness.toFixed(3) : '-'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
          )}

          {/* Step 5: Execution */}
          {activeStep === 4 && (
             <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900">5. Execute Top-N Suite</h3>
                        <p className="text-slate-500 mt-1">Running prioritized tests for crash validation.</p>
                    </div>
                    <button onClick={runFinalExecution} disabled={loading} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all">
                        {loading ? <Loader2 className="animate-spin" size={18}/> : <Play size={18}/>}
                        Run prioritized Suite
                    </button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="aspect-square bg-slate-100 rounded-xl border border-slate-200 flex flex-col items-center justify-center gap-2">
                             <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center animate-pulse">
                                 <Network size={20} className="text-slate-400"/>
                             </div>
                             <p className="text-xs font-bold text-slate-400">Device {i}: Waiting</p>
                        </div>
                    ))}
                </div>
             </div>
          )}

          {/* Step 6: Report */}
          {activeStep === 5 && (
            <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm space-y-8 animate-in zoom-in-95">
                <div className="flex items-center justify-between border-b border-slate-100 pb-8">
                    <div>
                        <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Final Evaluation Report</h3>
                        <p className="text-slate-500 font-medium mt-1">Experiment Seed: 42991 • Artifacts Zip Ready</p>
                    </div>
                    <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-100">
                        <Download size={20}/>
                        Export PDF Report
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">State Coverage</p>
                        <p className="text-3xl font-black text-slate-800">92.4%</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Unique Crashes</p>
                        <p className="text-3xl font-black text-red-600">04</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">APFD Score</p>
                        <p className="text-3xl font-black text-indigo-600">0.88</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">RL Convergence</p>
                        <p className="text-3xl font-black text-emerald-600">High</p>
                    </div>
                </div>

                <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-2xl">
                    <h4 className="font-bold text-indigo-900 flex items-center gap-2 mb-3">
                        <Bug size={18}/>
                        Automated Analysis Summary
                    </h4>
                    <p className="text-indigo-800 text-sm leading-relaxed italic">{advice}</p>
                </div>
            </div>
          )}

        </div>

        {/* Configuration Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Settings2 size={18} className="text-indigo-600"/>
              Environment Config
            </h4>
            <div className="space-y-4">
               <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">RL Model</label>
                  <p className="text-sm font-semibold text-slate-700">Actor-Critic + DDQN</p>
               </div>
               <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Action Space</label>
                  <div className="flex flex-wrap gap-1">
                      {['Tap', 'Swipe', 'LongPress', 'Text', 'Back'].map(a => (
                          <span key={a} className="px-2 py-0.5 bg-slate-100 text-[9px] font-bold rounded text-slate-500">{a}</span>
                      ))}
                  </div>
               </div>
               <div className="pt-4 border-t border-slate-100">
                   <button className="w-full bg-slate-900 text-white py-2 rounded-lg text-xs font-bold hover:bg-black transition-colors">
                       View Reward Shaping
                   </button>
               </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
             <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <BarChart3 size={18} className="text-indigo-600"/>
                Baselines
             </h4>
             <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Monkey</span>
                    <span className="font-bold text-slate-800">42% Coverage</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">DroidBot</span>
                    <span className="font-bold text-slate-800">64% Coverage</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-bold text-indigo-600">SmartGUI (Ours)</span>
                    <span className="font-bold text-indigo-600">92% Coverage</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
