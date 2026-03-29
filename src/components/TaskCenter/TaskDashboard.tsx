import { TaskCard } from "./TaskCard";
import { KPISidebar } from "./KPISidebar";
import { Task } from "./types";

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Generate Performance Reports',
    clientName: 'Smith Family',
    dueDate: '2025-07-03',
    priority: 'high',
    workflow: 'Meeting Preparation',
    assignee: 'John Advisor',
    stage: 'Generate Reports',
    status: 'important'
  },
  {
    id: '2',
    title: 'Gather KYC Documents',
    clientName: 'Johnson LLC',
    dueDate: '2025-07-02',
    priority: 'urgent',
    workflow: 'Client Onboarding',
    assignee: 'Sarah Wilson',
    stage: 'Gather Documents',
    status: 'urgent'
  },
  {
    id: '3',
    title: 'Review Compliance Findings',
    clientName: 'Martinez Holdings',
    dueDate: '2025-07-05',
    priority: 'medium',
    workflow: 'Compliance Audit',
    assignee: 'Mike Chen',
    stage: 'Document Findings',
    status: 'snoozed'
  },
  {
    id: '4',
    title: 'Process Account Closure',
    clientName: 'Williams Trust',
    dueDate: '2025-07-04',
    priority: 'high',
    workflow: 'Account Maintenance',
    assignee: 'Lisa Park',
    stage: 'Send Final Forms',
    status: 'important'
  },
  {
    id: '5',
    title: 'Send Welcome Kit',
    clientName: 'Brown Family',
    dueDate: '2025-07-01',
    priority: 'urgent',
    workflow: 'Client Onboarding',
    assignee: 'John Advisor',
    stage: 'Prepare Welcome Kit',
    status: 'urgent'
  }
];

export const TaskDashboard = () => {
  const importantTasks = mockTasks.filter(task => task.status === 'important');
  const urgentTasks = mockTasks.filter(task => task.status === 'urgent');
  const snoozedTasks = mockTasks.filter(task => task.status === 'snoozed');

  return (
    <div className="flex h-full">
      {/* Left Sidebar - KPIs */}
      <KPISidebar />
      
      {/* Center Panel - Kanban Columns */}
      <div className="flex-1 p-6">
        <div className="grid grid-cols-3 gap-6 h-full">
          {/* Important Tasks */}
          <div className="bg-card rounded-lg border border-border">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                Important Tasks
                <span className="text-sm text-muted-foreground ml-auto">
                  {importantTasks.length}
                </span>
              </h3>
            </div>
            <div className="p-4 space-y-3 overflow-y-auto max-h-[calc(100vh-12rem)]">
              {importantTasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Urgent Tasks */}
          <div className="bg-card rounded-lg border border-border">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-urgent"></div>
                Urgent Tasks
                <span className="text-sm text-muted-foreground ml-auto">
                  {urgentTasks.length}
                </span>
              </h3>
            </div>
            <div className="p-4 space-y-3 overflow-y-auto max-h-[calc(100vh-12rem)]">
              {urgentTasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Snoozed Tasks */}
          <div className="bg-card rounded-lg border border-border">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
                Snoozed Tasks
                <span className="text-sm text-muted-foreground ml-auto">
                  {snoozedTasks.length}
                </span>
              </h3>
            </div>
            <div className="p-4 space-y-3 overflow-y-auto max-h-[calc(100vh-12rem)]">
              {snoozedTasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};