
import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, SortAsc, Calendar, Tag, Bell, Repeat, MoreVertical, Clock, Share2 } from 'lucide-react';
import { Task, Priority, Recurrence, CloudEvent } from '../types';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [events, setEvents] = useState<CloudEvent[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Simulate Cloud Events arriving
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newEvent: CloudEvent = {
          id: Math.random().toString(36).substr(2, 9),
          topic: Math.random() > 0.5 ? 'task-events' : 'reminders',
          type: 'task.processed',
          data: { status: 'success', timestamp: new Date().toISOString() },
          timestamp: new Date().toISOString()
        };
        setEvents(prev => [newEvent, ...prev].slice(0, 10));
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Evolutionary Tasks</h1>
          <p className="text-slate-400 mt-1">Manage cloud-native, event-driven task workloads.</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold transition-all"
        >
          <Plus size={20} /> Deploy New Task
        </button>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Active Jobs" value={tasks.length} icon={<Clock className="text-blue-400" />} />
        <StatCard title="Recurring" value={tasks.filter(t => t.recurrence !== Recurrence.NONE).length} icon={<Repeat className="text-purple-400" />} />
        <StatCard title="Reminders Set" value={tasks.filter(t => t.dueDate).length} icon={<Bell className="text-amber-400" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Task List (2/3 width) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Search tasks, tags, or IDs..." 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 transition-colors">
              <Filter size={20} className="text-slate-400" />
            </button>
            <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 transition-colors">
              <SortAsc size={20} className="text-slate-400" />
            </button>
          </div>

          <div className="space-y-3">
            {filteredTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>

        {/* Event Stream (1/3 width) */}
        <div className="space-y-4">
          <div className="bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden flex flex-col h-[500px]">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
              <h3 className="font-bold flex items-center gap-2">
                <Share2 size={18} className="text-blue-400" /> Live Event Stream
              </h3>
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded font-mono">Kafka-0</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {events.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 italic text-sm">
                  Waiting for events...
                </div>
              ) : (
                events.map(event => (
                  <div key={event.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono space-y-1">
                    <div className="flex justify-between">
                      <span className="text-blue-400 font-bold">{event.topic}</span>
                      <span className="text-slate-600">{new Date(event.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div className="text-emerald-400">TYPE: {event.type}</div>
                    <div className="text-slate-400 break-all">{JSON.stringify(event.data)}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TaskCard: React.FC<{ task: Task }> = ({ task }) => (
  <div className="bg-slate-900 hover:bg-slate-800/80 border border-slate-800 rounded-2xl p-4 transition-all group">
    <div className="flex items-start gap-4">
      <div className={`mt-1 h-5 w-5 rounded border-2 flex items-center justify-center cursor-pointer transition-colors ${
        task.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-700 hover:border-slate-500'
      }`}>
        {task.completed && <Plus className="rotate-45 text-white" size={14} />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className={`font-semibold truncate ${task.completed ? 'text-slate-500 line-through' : ''}`}>
            {task.title}
          </h4>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
            task.priority === Priority.HIGH ? 'bg-rose-500/20 text-rose-500' :
            task.priority === Priority.MEDIUM ? 'bg-amber-500/20 text-amber-500' :
            'bg-slate-700/50 text-slate-400'
          }`}>
            {task.priority}
          </span>
        </div>
        <p className="text-sm text-slate-400 line-clamp-1 mb-3">{task.description}</p>
        
        <div className="flex flex-wrap items-center gap-4 text-xs">
          {task.dueDate && (
            <div className="flex items-center gap-1.5 text-slate-400 bg-slate-800 px-2 py-1 rounded-md">
              <Calendar size={14} />
              {new Date(task.dueDate).toLocaleDateString()}
            </div>
          )}
          {task.recurrence !== Recurrence.NONE && (
            <div className="flex items-center gap-1.5 text-purple-400 bg-purple-500/10 px-2 py-1 rounded-md">
              <Repeat size={14} />
              {task.recurrence}
            </div>
          )}
          <div className="flex gap-2">
            {task.tags.map(tag => (
              <span key={tag} className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 cursor-pointer">
                <Tag size={12} /> {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <button className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-white transition-opacity">
        <MoreVertical size={20} />
      </button>
    </div>
  </div>
);

const StatCard: React.FC<{ title: string; value: number | string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
    <div className="p-3 bg-slate-800 rounded-xl">{icon}</div>
    <div>
      <p className="text-sm text-slate-400 font-medium">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    userId: 'user_1',
    title: 'Finalize Dapr Pub/Sub Component',
    description: 'Ensure Redpanda connection strings are injected via Kubernetes Secrets.',
    priority: Priority.HIGH,
    tags: ['infra', 'cloud'],
    completed: false,
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    recurrence: Recurrence.NONE,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    userId: 'user_1',
    title: 'Weekly Task Sync',
    description: 'Auto-reschedule task for team coordination.',
    priority: Priority.MEDIUM,
    tags: ['management'],
    completed: true,
    recurrence: Recurrence.WEEKLY,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    userId: 'user_1',
    title: 'Scale Backend ReplicaSet',
    description: 'Horizontal scaling using HPA based on CPU/Memory metrics.',
    priority: Priority.LOW,
    tags: ['k8s'],
    completed: false,
    dueDate: new Date(Date.now() + 172800000).toISOString(),
    recurrence: Recurrence.NONE,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export default Dashboard;
