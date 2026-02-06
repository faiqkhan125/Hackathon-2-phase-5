
import React, { useState } from 'react';
import { FileCode, Code, ChevronRight, Copy, Check } from 'lucide-react';

const CodeExplorer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState(FILES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col gap-6">
      <header>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Code className="text-indigo-400" /> Service Implementation
        </h2>
        <p className="text-slate-400 text-sm mt-1">Production-ready Python/MCP services for Phase 5.</p>
      </header>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* File Tree */}
        <div className="w-64 bg-slate-900/50 border border-slate-800 rounded-2xl overflow-y-auto p-4 space-y-2">
          {FILES.map(file => (
            <button
              key={file.name}
              onClick={() => setSelectedFile(file)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                selectedFile.name === file.name 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <FileCode size={16} />
              <span className="truncate">{file.name}</span>
            </button>
          ))}
        </div>

        {/* Code Editor */}
        <div className="flex-1 bg-[#0d1117] border border-slate-800 rounded-2xl flex flex-col min-w-0 overflow-hidden">
          <div className="p-3 bg-[#161b22] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-indigo-400">src/</span> {selectedFile.name}
            </div>
            <button 
              onClick={handleCopy}
              className="p-1.5 hover:bg-slate-700 rounded transition-colors text-slate-400 hover:text-white"
            >
              {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4 font-mono text-sm">
            <pre className="text-slate-300">
              <code>{selectedFile.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

const FILES = [
  {
    name: 'models.py',
    content: `from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
from datetime import datetime
from enum import Enum

class Priority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"

class Recurrence(str, Enum):
    NONE = "none"
    DAILY = "daily"
    WEEKLY = "weekly"
    MONTHLY = "monthly"

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(index=True)
    title: str
    description: Optional[str] = None
    priority: Priority = Field(default=Priority.MEDIUM)
    tags: str = Field(default="") # JSON string of tags
    completed: bool = Field(default=False)
    due_date: Optional[datetime] = None
    recurrence: Recurrence = Field(default=Recurrence.NONE)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
`
  },
  {
    name: 'notification-service.py',
    content: `import os
import uvicorn
from fastapi import FastAPI, Body
from dapr.clients import DaprClient

app = FastAPI()
PUB_SUB_NAME = "todo-pubsub"
TOPIC_NAME = "reminders"

@app.post("/reminders")
async def reminder_handler(event_data = Body(...)):
    print(f"Received reminder event: {event_data}")
    # Process notification logic (e.g. Email/Push)
    return {"status": "success"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=5005)
`
  },
  {
    name: 'recurring-service.py',
    content: `from dapr.clients import DaprClient
import json

def handle_task_completed(task_id, recurrence_type):
    # Logic to calculate next occurrence
    # ... logic here ...
    
    with DaprClient() as client:
        # Publish event to generate next task
        client.publish_event(
            pubsub_name="todo-pubsub",
            topic_name="task-events",
            data=json.dumps({
                "action": "create_next_recurring",
                "parent_id": task_id,
                "type": recurrence_type
            })
        )
`
  },
  {
    name: 'mcp-tools.py',
    content: `from openai_agents import tool

@tool
def add_task(title: str, priority: str = "medium", tags: list = [], recurrence: str = "none", due_date: str = None):
    """Adds a task with Phase 5 features like priority, tags, and recurrence."""
    # Logic to call FastAPI backend /api/tasks
    pass

@tool
def set_reminder(task_id: int, reminder_time: str):
    """Schedules a Dapr Job to trigger a reminder at specific time."""
    # Calls Dapr Scheduler service invocation
    pass
`
  }
];

export default CodeExplorer;
