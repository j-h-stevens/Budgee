export interface Task {
  id: string;
  title: string;
  clientName: string;
  dueDate: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  workflow: string;
  assignee: string;
  stage: string;
  status: 'important' | 'urgent' | 'snoozed';
}

export interface Workflow {
  id: string;
  name: string;
  stages: WorkflowStage[];
  color: string;
}

export interface WorkflowStage {
  id: string;
  name: string;
  tasks: Task[];
}

export interface KPI {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'stable';
  color?: string;
}