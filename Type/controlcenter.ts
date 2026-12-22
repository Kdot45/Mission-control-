```typescript
export type AgentRole = 'architect' | 'implementer' | 'validator';

export type AgentState = 'idle' | 'working' | 'waiting' | 'error';

export interface AgentStatus {
id: string;
name: string;
role: string;
state: AgentState;
currentTask: string;
lastUpdated: string;
}

export type CyclePhaseId = 'scoping' | 'implementation' | 'verification' | 'handoff';

export type PhaseStatus = 'pending' | 'active' | 'completed';

export interface CyclePhase {
id: CyclePhaseId;
label: string;
durationMinutes: number;
status: PhaseStatus;
summary: string;
}

export interface HandoffReceipt {
id: string;
fromAgent: string;
toAgent: string;
timestamp: string;
completed: string;
verified: string;
nextSteps: string;
}

export interface SystemMetrics {
activeCycle: number;
elapsedSeconds: number;
totalDurationSeconds: number;
isRunning: boolean;
}
```