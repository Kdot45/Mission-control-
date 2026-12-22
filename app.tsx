
import React, { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { CycleProgressPanel } from './components/CycleProgressPanel';
import { AgentStatusPanel } from './components/AgentStatusPanel';
import { HandoffFeed } from './components/HandoffFeed';
import type { AgentStatus, CyclePhase, HandoffReceipt } from './types/controlCenter';

const INITIAL_PHASES: CyclePhase[] = [
{
id: 'scoping',
label: 'Scoping & Spec Verification',
durationMinutes: 15,
status: 'completed',
summary: 'Task boundaries, canonical schemas, and verification criteria locked.',
},
{
id: 'implementation',
label: 'Deterministic Implementation',
durationMinutes: 30,
status: 'active',
summary: 'Building modular extraction and rule-engine layers with strict type safety.',
},
{
id: 'verification',
label: 'Verification & Audit',
durationMinutes: 20,
status: 'pending',
summary: 'Unit tests, 49 CFR cross-validation, and regression harness queued.',
},
{
id: 'handoff',
label: 'Handoff & Review',
durationMinutes: 10,
status: 'pending',
summary: 'Plain-English receipt summarizing deliverables, checks, and next steps.',
},
];

const INITIAL_AGENTS: AgentStatus[] = [
{
id: 'architect',
name: 'Architect / Planner',
role: 'System Design & Rule Mapping',
state: 'idle',
currentTask: 'Schema and phase boundaries signed off for Cycle #4.',
lastUpdated: '2m ago',
},
{
id: 'implementer',
name: 'Implementer / Coder',
role: 'Modular TypeScript & Rule Engine',
state: 'working',
currentTask: 'Wiring deterministic control center shell and state types.',
lastUpdated: 'Just now',
},
{
id: 'validator',
name: 'Validator / QA',
role: 'Tests, Audits & Compliance',
state: 'waiting',
currentTask: 'Standing by for implementation handoff receipt.',
lastUpdated: '5m ago',
},
];

const INITIAL_HANDOFFS: HandoffReceipt[] = [
{
id: 'hr-001',
fromAgent: 'Architect / Planner',
toAgent: 'Implementer / Coder',
timestamp: '07:02 AM CST',
completed: 'Defined the 75-minute cycle phases, agent role boundaries, and plain-English handoff contract in src/types/controlCenter.ts.',
verified: 'Confirmed strict separation between UI state, deterministic rules, and handoff receipt formatting.',
nextSteps: 'Build TopNav, CycleProgressPanel, AgentStatusPanel, HandoffFeed, and assemble them in src/App.tsx.',
},
];

const CYCLE_DURATION_SECONDS = 75 * 60;

export function App() {
const [phases, setPhases] = useState<CyclePhase[]>(INITIAL_PHASES);
const [agents] = useState<AgentStatus[]>(INITIAL_AGENTS);
const [handoffs, setHandoffs] = useState<HandoffReceipt[]>(INITIAL_HANDOFFS);
const [elapsedSeconds, setElapsedSeconds] = useState<number>(28 * 60 + 14);
const [isRunning, setIsRunning] = useState<boolean>(true);
const [cycleNumber, setCycleNumber] = useState<number>(4);

useEffect(() => {
if (!isRunning) return;
const timer = window.setInterval(() => {
setElapsedSeconds((prev) => {
if (prev + 1 >= CYCLE_DURATION_SECONDS) {
setIsRunning(false);
return CYCLE_DURATION_SECONDS;
}
return prev + 1;
});
}, 1000);
return () => window.clearInterval(timer);
}, [isRunning]);

const handleToggleRun = () => {
setIsRunning((prev) => !prev);
};

const handleResetCycle = () => {
setIsRunning(false);
setElapsedSeconds(0);
setCycleNumber((prev) => prev + 1);
setPhases(
INITIAL_PHASES.map((phase, idx) => ({
...phase,
status: idx === 0 ? 'active' : 'pending',
}))
);
};

const handleAdvancePhase = () => {
setPhases((prev) => {
const activeIdx = prev.findIndex((p) => p.status === 'active');
if (activeIdx === -1 || activeIdx === prev.length - 1) return prev;
return prev.map((phase, idx) => {
if (idx === activeIdx) return { ...phase, status: 'completed' };
if (idx === activeIdx + 1) return { ...phase, status: 'active' };
return phase;
});
});
};

const handleAddReceipt = (receipt: Omit<HandoffReceipt, 'id' | 'timestamp'>) => {
const newReceipt: HandoffReceipt = {
...receipt,
id: `hr-${String(handoffs.length + 1).padStart(3, '0')}`,
timestamp: new Date().toLocaleTimeString('en-US', {
hour: '2-digit',
minute: '2-digit',
}),
};
setHandoffs((prev) => [newReceipt, ...prev]);
};

return (
<div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
<TopNav
cycleNumber={cycleNumber}
isRunning={isRunning}
onToggleRun={handleToggleRun}
onResetCycle={handleResetCycle}
/>

<main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
<section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
<div className="lg:col-span-5">
<CycleProgressPanel
phases={phases}
elapsedSeconds={elapsedSeconds}
totalSeconds={CYCLE_DURATION_SECONDS}
onAdvancePhase={handleAdvancePhase}
/>
</div>

<div className="lg:col-span-7">
<AgentStatusPanel agents={agents} />
</div>
</section>

<section>
<HandoffFeed
receipts={handoffs}
onAddReceipt={handleAddReceipt}
/>
</section>
</main>
</div>
);
}

