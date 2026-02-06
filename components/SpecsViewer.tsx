
import React from 'react';
import { Book, CheckCircle2, Cloud, Zap, ArrowRight } from 'lucide-react';

const SpecsViewer: React.FC = () => {
  return (
    <div className="space-y-8 prose prose-invert max-w-none">
      <div className="bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-500/30 p-8 rounded-3xl mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Phase 5: Constitution & Specs</h1>
        <p className="text-lg text-slate-300">Advanced Cloud Deployment, Event-Driven Architecture, and Resilient Microservices.</p>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <Book className="text-blue-500" /> Evolution Constitution (Phase 5)
        </h2>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <p className="text-slate-300">This phase marks the transition from monolithic logic to distributed cloud systems. We uphold the following core principles:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
            <PrincipleItem text="Decoupled state and execution via Dapr sidecars." />
            <PrincipleItem text="Event-first communication using Kafka message brokers." />
            <PrincipleItem text="Deterministic job scheduling for reminders and recurring tasks." />
            <PrincipleItem text="Immutable infrastructure deployed via Helm to DOKS/AKS." />
          </ul>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Zap className="text-amber-500" /> Advanced Feature Specs
          </h3>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4 text-sm leading-relaxed">
            <h4 className="text-slate-200 font-bold border-b border-slate-800 pb-2">Recurring Engine</h4>
            <p className="text-slate-400">System automatically detects completion of a recurring task (Daily/Weekly/Monthly) and publishes a message to `task-events` to generate the next instance with an updated due date.</p>
            
            <h4 className="text-slate-200 font-bold border-b border-slate-800 pb-2">Reminder System</h4>
            <p className="text-slate-400">Leverages Dapr Cron/Scheduler to trigger high-precision reminders. Notification Service consumes these triggers and alerts users via the frontend WebSocket or Push notifications.</p>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Cloud className="text-blue-400" /> Cloud Strategy
          </h3>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-1 bg-blue-500 h-12 rounded-full"></div>
              <div>
                <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Environment</span>
                <p className="text-slate-300 text-sm">Managed Kubernetes (DOKS/GKE) with Auto-scaling.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-1 bg-emerald-500 h-12 rounded-full"></div>
              <div>
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Storage</span>
                <p className="text-slate-300 text-sm">Neon Serverless PostgreSQL (External) + K8s Secrets.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-1 bg-purple-500 h-12 rounded-full"></div>
              <div>
                <span className="text-xs font-bold text-purple-500 uppercase tracking-widest">Events</span>
                <p className="text-slate-300 text-sm">Redpanda Cloud (Serverless) or Strimzi Operator.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const PrincipleItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-center gap-3 bg-slate-950 p-3 rounded-lg border border-slate-800 text-slate-400">
    <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
    <span className="text-sm">{text}</span>
  </li>
);

export default SpecsViewer;
