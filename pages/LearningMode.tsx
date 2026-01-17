
import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Circle, ChevronRight, PlayCircle, Award, Target, Cpu, Dna, GitBranch } from 'lucide-react';

const MODULES = [
  { 
    id: 1, 
    title: 'The Fragmented GUI Problem', 
    day: 'Day 1',
    icon: <Target className="text-red-500"/>,
    content: 'Understand why dynamic fragmentation and sparse rewards make traditional Android testing insufficient. Learn about the "State Explosion" problem where thousands of UI states can exist within a single app.',
    tasks: ['Analyze an APK with 50+ activities', 'Identify "Context-Aware" UI components that block naive testers'],
    quiz: {
      question: "Which of these contributes most to the 'prioritization gap' in RL testing?",
      options: ["Large action space", "Sparse rewards in deep UI paths", "Slow emulator boot times", "Low network bandwidth"],
      answer: "Sparse rewards in deep UI paths"
    }
  },
  { 
    id: 2, 
    title: 'Hybrid Discovery Architecture', 
    day: 'Day 2',
    icon: <GitBranch className="text-indigo-500"/>,
    content: 'Imran Thesis Chapter 2: Combining Static Manifest parsing with Runtime Dynamic Hierarchy dumps. Static gets the "skeleton", Dynamic gets the "meat".',
    tasks: ['Tag 5 widgets as "Runtime-Only"', 'Map a navigation path from Activity A to Fragment B'],
    quiz: {
      question: "What is a 'Runtime-Only' component?",
      options: ["A button hardcoded in XML", "A popup generated via server-side response", "The status bar", "Hardware volume buttons"],
      answer: "A popup generated via server-side response"
    }
  },
  { 
    id: 3, 
    title: 'State Embeddings & RL Env', 
    day: 'Days 3-4',
    icon: <Cpu className="text-emerald-500"/>,
    content: 'Defining the Interaction Layer. We use Vector Embeddings (Activity ID + Widget Density) to represent the GUI state for the Actor-Critic agent.',
    tasks: ['Configure a state-hash function', 'Define the reward for a "Crash Detection" event'],
    quiz: {
      question: "In our Hybrid RL model, what is the role of DDQN?",
      options: ["Action selection", "Stability in Q-Value estimation", "Image processing", "Report generation"],
      answer: "Stability in Q-Value estimation"
    }
  },
  { 
    id: 4, 
    title: 'GA Prioritization Logic', 
    day: 'Days 5-6',
    icon: <Dna className="text-purple-500"/>,
    content: 'Chromosome encoding: Coverage, Depth, Novelty, and Fault Likelihood. Use the Fitness Function: Fitness = w1C + w2F + w3N - w4T.',
    tasks: ['Adjust GA mutation rates', 'Optimize a population of 50 test cases'],
    quiz: {
      question: "Why do we subtract Time Cost (w4T) from the fitness score?",
      options: ["Longer tests are always better", "We prefer efficient, high-impact tests", "GA doesn't support positive time scores", "To make the calculation harder"],
      answer: "We prefer efficient, high-impact tests"
    }
  }
];

const LearningMode: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState(MODULES[0]);
  const [completed, setCompleted] = useState<number[]>([]);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const toggleComplete = (id: number) => {
    setCompleted(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
      {/* Course Map */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-indigo-600" />
            <h3 className="font-bold text-slate-900">Thesis Curriculum</h3>
          </div>
          <div className="space-y-3">
            {MODULES.map((mod) => (
              <button
                key={mod.id}
                onClick={() => {
                  setSelectedModule(mod);
                  setQuizAnswer(null);
                }}
                className={`w-full text-left p-4 rounded-xl transition-all border flex items-center gap-3 ${
                  selectedModule.id === mod.id 
                    ? 'bg-indigo-50 border-indigo-200 shadow-sm' 
                    : 'border-transparent hover:bg-slate-50'
                }`}
              >
                <div className={`p-2 rounded-lg bg-white shadow-sm border ${selectedModule.id === mod.id ? 'border-indigo-100' : 'border-slate-100 opacity-60'}`}>
                    {mod.icon}
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{mod.day}</p>
                  <p className={`font-bold text-sm leading-tight ${selectedModule.id === mod.id ? 'text-indigo-900' : 'text-slate-600'}`}>{mod.title}</p>
                </div>
                {completed.includes(mod.id) && <CheckCircle2 className="text-emerald-500" size={18} />}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-2xl">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Your Rank: Scholar</p>
          <div className="flex items-center gap-4">
             <div className="w-16 h-16 rounded-full border-4 border-indigo-500 flex items-center justify-center text-xl font-black">
                {Math.round((completed.length / MODULES.length) * 100)}%
             </div>
             <div>
                 <p className="font-bold">Progress</p>
                 <p className="text-xs text-slate-400">{completed.length} of {MODULES.length} units done</p>
             </div>
          </div>
        </div>
      </div>

      {/* Module Content */}
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-900">{selectedModule.title}</h2>
            <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold">{selectedModule.day}</span>
          </div>
          
          <div className="prose prose-slate max-w-none mb-10">
            <p className="text-lg text-slate-600 leading-relaxed">{selectedModule.content}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {selectedModule.tasks.map((task, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm text-slate-700">
                <PlayCircle className="text-indigo-400" size={16} />
                {task}
              </div>
            ))}
          </div>

          {/* Quiz Section */}
          <div className="p-8 bg-slate-900 rounded-2xl border border-slate-800 mb-10">
             <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                 <Award size={14}/> Knowledge Check
             </h4>
             <p className="text-white font-bold mb-6">{selectedModule.quiz.question}</p>
             <div className="grid grid-cols-1 gap-3">
                {selectedModule.quiz.options.map(opt => (
                    <button 
                        key={opt}
                        onClick={() => setQuizAnswer(opt)}
                        className={`p-4 rounded-xl text-left text-sm font-semibold transition-all border ${
                            quizAnswer === opt 
                            ? opt === selectedModule.quiz.answer ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-red-500/10 border-red-500 text-red-400'
                            : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                        }`}
                    >
                        {opt}
                        {quizAnswer === opt && (
                            <span className="float-right text-xs uppercase font-black">
                                {opt === selectedModule.quiz.answer ? 'Correct' : 'Incorrect'}
                            </span>
                        )}
                    </button>
                ))}
             </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => toggleComplete(selectedModule.id)}
              disabled={quizAnswer !== selectedModule.quiz.answer}
              className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${
                completed.includes(selectedModule.id) 
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                  : quizAnswer === selectedModule.quiz.answer 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {completed.includes(selectedModule.id) ? 'Completed' : 'Complete & Unlock Next'}
              {completed.includes(selectedModule.id) && <CheckCircle2 size={18}/>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningMode;
