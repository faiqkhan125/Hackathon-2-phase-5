
import React from 'react';
import { Server, Database, Layers, ExternalLink } from 'lucide-react';

const InfrastructureView: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      <header>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Layers className="text-emerald-400" size={24} /> Cloud Infrastructure (DOKS)
        </h2>
        <p className="text-slate-400 mt-1">Helm charts and Dapr components for high-availability deployment.</p>
      </header>

      {/* Dapr Components Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ConfigCard 
          title="Pub/Sub: Kafka (Redpanda)"
          filename="pubsub.yaml"
          icon={<Server className="text-emerald-500" />}
          code={`apiVersion: dapr.io/v1alpha1
kind: Component
metadata:
  name: todo-pubsub
spec:
  type: pubsub.kafka
  version: v1
  metadata:
  - name: brokers
    value: "redpanda-0.redpanda.default.svc.cluster.local:9092"
  - name: authType
    value: "none"
`}
        />

        <ConfigCard 
          title="State Store: PostgreSQL"
          filename="statestore.yaml"
          icon={<Database className="text-blue-500" />}
          code={`apiVersion: dapr.io/v1alpha1
kind: Component
metadata:
  name: todo-statestore
spec:
  type: state.postgresql
  version: v1
  metadata:
  - name: connectionString
    secretKeyRef:
      name: neon-db-secret
      key: connectionString
`}
        />
      </div>

      {/* Deployment Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <ExternalLink className="text-blue-400" size={20} /> Deployment Guide
        </h3>
        
        <div className="space-y-6">
          <Step 
            num="1" 
            title="Bootstrap Cluster" 
            desc="Setup DOKS (DigitalOcean Kubernetes) and install Dapr via Helm."
            cmd="dapr init -k"
          />
          <Step 
            num="2" 
            title="Configure Secrets" 
            desc="Inject Neon DB and Kafka credentials into the namespace."
            cmd="kubectl create secret generic neon-db-secret --from-literal=..."
          />
          <Step 
            num="3" 
            title="Deploy Evolution Stack" 
            desc="Run the Phase 5 Helm chart which includes all microservices and sidecars."
            cmd="helm install todo-v5 ./charts/evolution-todo --set image.tag=latest"
          />
        </div>
      </div>

      {/* CI/CD Section */}
      <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">GitHub Actions: Production Workflow</h3>
        <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-400 overflow-auto">
          {`name: CI/CD Pipeline
on: [push]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build Docker Images
        run: docker build -t evolution-api:latest ./backend
      - name: Push to DO Registry
        run: doctl registry login && docker push ...
      - name: Deploy to DOKS
        run: helm upgrade --install todo ./charts`}
        </pre>
      </div>
    </div>
  );
};

const ConfigCard: React.FC<{ title: string; filename: string; icon: React.ReactNode; code: string }> = ({ title, filename, icon, code }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[400px]">
    <div className="p-4 bg-slate-800/50 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-bold text-sm">{title}</span>
      </div>
      <span className="text-xs font-mono text-slate-500">{filename}</span>
    </div>
    <div className="flex-1 p-4 bg-[#0d1117] overflow-auto font-mono text-[10px] leading-relaxed text-emerald-500/80">
      <pre>{code}</pre>
    </div>
  </div>
);

const Step: React.FC<{ num: string; title: string; desc: string; cmd: string }> = ({ num, title, desc, cmd }) => (
  <div className="flex gap-4">
    <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-500 flex items-center justify-center font-bold shrink-0">{num}</div>
    <div className="flex-1">
      <h4 className="font-bold text-slate-200">{title}</h4>
      <p className="text-sm text-slate-400 mb-2">{desc}</p>
      <code className="block bg-slate-950 px-3 py-2 rounded border border-slate-800 text-xs text-blue-400 font-mono">
        $ {cmd}
      </code>
    </div>
  </div>
);

export default InfrastructureView;
