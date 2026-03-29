import { useState } from "react";
import { TaskDashboard } from "@/components/TaskCenter/TaskDashboard";
import { WorkflowDiagram } from "@/components/TaskCenter/WorkflowDiagram";
import { ViDAAssistant } from "@/components/TaskCenter/ViDAAssistant";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, GitBranch } from "lucide-react";

export const TaskCenter = () => {
  const [activeView, setActiveView] = useState<'dashboard' | 'workflow'>('dashboard');

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-background">
      {/* View Toggle */}
      <div className="border-b border-border bg-background/95 backdrop-blur">
        <div className="flex items-center gap-2 p-4">
          <Button
            variant={activeView === 'dashboard' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-2"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Button>
          <Button
            variant={activeView === 'workflow' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveView('workflow')}
            className="flex items-center gap-2"
          >
            <GitBranch className="h-4 w-4" />
            Workflow Diagram
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative">
        {activeView === 'dashboard' ? <TaskDashboard /> : <WorkflowDiagram />}
        
        {/* AI Assistant */}
        <ViDAAssistant />
      </div>
    </div>
  );
};