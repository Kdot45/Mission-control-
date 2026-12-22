
import React from 'react';
import { Activity, Shield, Clock } from 'lucide-react';
import type { AgentStatus } from '../types/controlCenter';

interface AgentStatusPanelProps {
  agents: AgentStatus[];
}

export function AgentStatusPanel({ agents }: AgentStatusPanelProps) {
  const getStateColor = (state: AgentStatus['state']) => {
    switch (state) {
      case 'working':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      case 'waiting':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'idle':
      default:
        return 'bg-slate-800/50 text-slate-400 border-slate-700/50';
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl backdrop-blur-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Agent Squad Status</h2>
            <p className="text-sm text-slate-400">Multi-agent roles and active tasks</p>
          </div>
        </div>
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          3 Active Roles
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="group relative rounded-xl border border-slate-800 bg-slate-950/40 p-4 transition-all hover:border-slate-700 hover:bg-slate-950/80"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-medium text-slate-200">{agent.name}</h3>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${getStateColor(agent.state)}`}>
                    {agent.state}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium">{agent.role}</p>
              </div>
              <span className="text-xs text-slate-500 flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{agent.lastUpdated}</span>
              </span>
            </div>

            <div className="mt-3 rounded-lg bg-slate-900/60 p-3 border border-slate-800/60">
              <div className="flex items-start space-x-2">
                <Shield className="h-4 w-4 text-cyan-400 mt-0.5 shrink-0" />
                <p className="text-xs text-slate-300 leading-relaxed">{agent.currentTask}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
