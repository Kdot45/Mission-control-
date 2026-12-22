import React from 'react';
import { Shield, Activity, Clock, AlertTriangle, Play, Pause, RotateCcw } from 'lucide-react';

interface TopNavProps {
cycleNumber: number;
isRunning: boolean;
onToggleRun: () => void;
onResetCycle: () => void;
}

export function TopNav({ cycleNumber, isRunning, onToggleRun, onResetCycle }: TopNavProps) {
const currentTime = new Date().toLocaleTimeString('en-US', {
timeZone: 'UTC',
hour: '2-digit',
minute: '2-digit',
second: '2-digit',
hour12: false,
});

return (
<header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
<div className="flex items-center space-x-3">
<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
<Shield className="h-5 w-5" />
</div>
<div>
<div className="flex items-center space-x-2">
<span className="font-bold tracking-wider text-slate-100">ALPHA NEXUS</span>
<span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
CYCLE #{cycleNumber}
</span>
</div>
<p className="text-xs text-slate-400 font-mono">AGENT COMMAND & CONTROL</p>
</div>
</div>

<div className="flex items-center space-x-4">
<div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
<Activity className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
<span>STATUS: NOMINAL</span>
</div>

<div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
<Clock className="h-3.5 w-3.5 text-cyan-400" />
<span>{currentTime} UTC</span>
</div>

<div className="flex items-center space-x-2">
<button
onClick={onToggleRun}
className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
isRunning
? 'bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20'
: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25'
}`}
title={isRunning ? 'Pause 75-Min Cycle' : 'Resume Cycle'}
>
{isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
<span className="hidden xs:inline">{isRunning ? 'PAUSE' : 'RESUME'}</span>
</button>

<button
onClick={onResetCycle}
className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-slate-100 transition-colors"
title="Reset Cycle Timer"
>
<RotateCcw className="h-3.5 w-3.5" />
<span className="hidden xs:inline">RESET</span>
</button>

<div className="relative flex items-center justify-center h-9 w-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-slate-100 cursor-pointer">
<AlertTriangle className="h-4 w-4 text-amber-400" />
<span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-slate-950">
0
</span>
</div>
</div>
</div>
</div>
</header>
);
}