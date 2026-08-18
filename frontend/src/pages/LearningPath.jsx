import React from 'react';
import { Route, CheckCircle2, ArrowRight, Sparkles, BookOpen, Layers, Cpu, Server, Terminal, Lock } from 'lucide-react';

export default function LearningPath() {
  const steps = [
    {
      title: "Java Developer Memes",
      category: "Syntax & Fundamentals",
      status: "completed",
      description: "Recognizing object-oriented paradigms, exception handling, and production debugging memes.",
      icon: Terminal,
      level: "Step 01"
    },
    {
      title: "Programming Core",
      category: "Logic & Problem Solving",
      status: "completed",
      description: "Control flows, memory allocations, data structures, and clean coding principles.",
      icon: CodeIcon,
      level: "Step 02"
    },
    {
      title: "Software Engineering",
      category: "Current Inferred Interest",
      status: "active",
      description: "Developer workflows, version control, IDE optimization, and career progression.",
      icon: Cpu,
      level: "Step 03 (Current)"
    },
    {
      title: "DSA Patterns",
      category: "Next Recommended Step",
      status: "recommended",
      description: "Two Pointers, Sliding Window, Monotonic Stack, and Binary Search optimizations.",
      icon: Sparkles,
      level: "Step 04 (Next)"
    },
    {
      title: "System Design (HLD)",
      category: "Advanced Architecture",
      status: "locked",
      description: "Load balancing, distributed caching, database sharding, and fault tolerance.",
      icon: Layers,
      level: "Step 05"
    },
    {
      title: "Backend Engineering",
      category: "Production Mastery",
      status: "locked",
      description: "RESTful APIs, microservices communication, message queues, and cloud deployment.",
      icon: Server,
      level: "Step 06"
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="pb-4 border-b border-darkBorder">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Route className="w-6 h-6 text-purple-400" />
          AI Generated Personalized Learning Path
        </h1>
        <p className="text-xs text-mutedText mt-1">
          Bridge progression mapping your current reel engagement to structured computer science milestones.
        </p>
      </div>

      {/* Path Timeline Graph */}
      <div className="relative border-l-2 border-purple-500/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
        {steps.map((step, idx) => {
          const IconComp = step.icon || BookOpen;
          const isActive = step.status === 'active';
          const isRecommended = step.status === 'recommended';
          const isCompleted = step.status === 'completed';

          return (
            <div key={idx} className="relative group">
              {/* Node Marker */}
              <div className={`absolute -left-[31px] sm:-left-[47px] top-1 w-10 h-10 rounded-2xl flex items-center justify-center border transition-all duration-300 ${
                isActive 
                  ? 'bg-purple-600 border-cyan-400 text-white shadow-glow scale-110 z-10' 
                  : isRecommended
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 animate-pulse'
                  : isCompleted
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                  : 'bg-darkCard border-darkBorder text-gray-600'
              }`}>
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : isLocked(step.status) ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  <IconComp className="w-5 h-5" />
                )}
              </div>

              {/* Node Card */}
              <div className={`p-6 rounded-2xl border transition-all duration-300 ${
                isActive 
                  ? 'bg-gradient-to-r from-purple-900/40 via-darkCard to-darkCard border-purple-500/60 shadow-glow' 
                  : isRecommended
                  ? 'bg-cyan-950/20 border-cyan-500/50 hover:border-cyan-400'
                  : 'bg-darkCard/70 border-darkBorder hover:border-gray-700'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-mutedText">
                      {step.level}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      isActive 
                        ? 'bg-purple-500 text-white' 
                        : isRecommended 
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' 
                        : isCompleted
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-darkBg text-gray-500'
                    }`}>
                      {step.category}
                    </span>
                  </div>

                  {isRecommended && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400">
                      <Sparkles className="w-3.5 h-3.5" /> Recommended Next Topic
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{step.title}</h3>
                <p className="text-xs text-mutedText leading-relaxed">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CodeIcon(props) {
  return <Terminal {...props} />;
}

function isLocked(status) {
  return status === 'locked';
}
