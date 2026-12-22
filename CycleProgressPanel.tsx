import React from 'react';
import { Clock, Play, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import type { CyclePhase } from '../types/controlCenter';

interface CycleProgressPanelProps {
phases: CyclePhase[];
elapsedSeconds: number;
totalSeconds: number;
onAdvancePhase: () => void;
}

export function CycleProgressPanel({
phases,
elapsedSeconds,
totalSeconds,
onAdvancePhase,
}: CycleProgressPanelProps) {
const progressPercent = Math.min(100, (elapsedSeconds / totalSeconds) * 100);
const remainingSeconds = Math.max(0, totalSeconds - elapsedSeconds);
const remainingMinutes = Math.floor(remainingSeconds / 60);
const remainingSecs = remainingSeconds % 60;

return (
<div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col justify-between h-full">
<div>
<div className="flex items-center justify-between mb-4">
<div className="flex items-center space-x-2">
<Clock className="w-5 h-5 text-cyan-400 animate-pulse" />
<h2 className="text-lg font-semibold text-slate-100 tracking-wide">
75-Minute Operational Cycle
</h2>
</div>
<div className="text-right">
<span className="text-2xl font-mono font-bold text-cyan-400">
{String(remainingMinutes).padStart(2, '0')}:{String(remainingSecs).padStart(2, '0')}
</span>
<span className="text-xs text-slate-400 block">Remaining</span>
</div>
</div>

{/* Progress bar */}
<div className="w-full bg-slate-800 rounded-full h-2.5 mb-6 overflow-hidden">
<div
className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2.5 rounded-full transition-all duration-500"
style={{ width: `${progressPercent}%` }}
/>
</div>

{/* Phases list */}
<div className="space-y-3">
{phases.map((phase) => {
let statusColor = 'border-slate-800 bg-slate-950/50 text-slate-400';
let icon = <div className="w-2 h-2 rounded-full bg-slate-600" />;

if (phase.status === 'completed') {
statusColor = 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300';
icon = <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
} else if (phase.status === 'active') {
statusColor = 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200 shadow-lg shadow-cyan-950/50';
icon = <Play className="w-4 h-4 text-cyan-400 fill-cyan-400 animate-pulse" />;
}

return (
<div
key={https://www.google.com/url?q=http://phase.id&source=gmail&ust=1798033318955000&sa=E}
className={`border rounded-lg p-3.5 transition-all duration-200 ${statusColor}`}
>
<div className="flex items-center justify-between mb-1">
<div className="flex items-center space-x-2.5">
{icon}
<span className="font-medium text-sm">{phase.label}</span>
</div>
<span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
{phase.durationMinutes}m
</span>
</div>
{phase.summary && (
<p className="text-xs text-slate-400 mt-1 pl-6 leading-relaxed">
{phase.summary}
</p>
)}
</div>
);
})}
</div>
</div>

<div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
<span className="text-xs text-slate-400 flex items-center space-x-1">
<AlertCircle className="w-3.5 h-3.5 text-cyan-400" />
<span>Strict time-boxed phases</span>
</span>
<button
onClick={onAdvancePhase}
className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition-colors shadow-sm"
>
<span>Advance Phase</span>
<ArrowRight className="w-3.5 h-3.5" />
</button>
</div>
</div>
);
}