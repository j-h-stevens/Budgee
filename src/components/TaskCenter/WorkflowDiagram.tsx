import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ChevronRight, Plus } from "lucide-react";
import { Workflow, WorkflowStage } from "./types";

const mockWorkflows: Workflow[] = [
  {
    id: '1',
    name: 'Client Onboarding',
    color: 'hsl(var(--primary))',
    stages: [
      {
        id: '1-1',
        name: 'Gather Documents',
        tasks: [
          {
            id: '1',
            title: 'Collect KYC Forms',
            clientName: 'Johnson LLC',
            dueDate: '2025-07-02',
            priority: 'urgent',
            workflow: 'Client Onboarding',
            assignee: 'Sarah Wilson',
            stage: 'Gather Documents',
            status: 'urgent'
          }
        ]
      },
      {
        id: '1-2',
        name: 'Process Paperwork',
        tasks: []
      },
      {
        id: '1-3',
        name: 'Set Up Portal Access',
        tasks: [
          {
            id: '2',
            title: 'Send Portal Invite',
            clientName: 'Smith Family',
            dueDate: '2025-07-03',
            priority: 'high',
            workflow: 'Client Onboarding',
            assignee: 'John Advisor',
            stage: 'Set Up Portal Access',
            status: 'important'
          }
        ]
      },
      {
        id: '1-4',
        name: 'Send Welcome Kit',
        tasks: []
      }
    ]
  },
  {
    id: '2',
    name: 'Meeting Preparation',
    color: 'hsl(var(--success))',
    stages: [
      {
        id: '2-1',
        name: 'Generate Reports',
        tasks: [
          {
            id: '3',
            title: 'Pull Performance Data',
            clientName: 'Martinez Holdings',
            dueDate: '2025-07-04',
            priority: 'high',
            workflow: 'Meeting Preparation',
            assignee: 'Mike Chen',
            stage: 'Generate Reports',
            status: 'important'
          }
        ]
      },
      {
        id: '2-2',
        name: 'Analyze Portfolio',
        tasks: []
      },
      {
        id: '2-3',
        name: 'Create Agenda',
        tasks: []
      },
      {
        id: '2-4',
        name: 'Send Packets',
        tasks: []
      }
    ]
  }
];

export const WorkflowDiagram = () => {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="p-6 h-full overflow-auto">
      <div className="space-y-8">
        {mockWorkflows.map((workflow) => (
          <Card key={workflow.id} className="bg-card">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3">
                <div 
                  className="w-4 h-4 rounded-full" 
                  style={{ backgroundColor: workflow.color }}
                ></div>
                {workflow.name}
                <Badge variant="outline" className="ml-auto">
                  {workflow.stages.reduce((total, stage) => total + stage.tasks.length, 0)} tasks
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 overflow-x-auto pb-4">
                {workflow.stages.map((stage, index) => (
                  <div key={stage.id} className="flex items-center">
                    {/* Stage Column */}
                    <div className="min-w-[280px] bg-surface-2 rounded-lg border border-border">
                      <div className="p-4 border-b border-border">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{stage.name}</h4>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {stage.tasks.length}
                            </Badge>
                            <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 space-y-3 min-h-[200px]">
                        {stage.tasks.map((task) => (
                          <div 
                            key={task.id} 
                            className="bg-background rounded-lg border border-border p-3 hover-lift"
                          >
                            <div className="space-y-2">
                              <h5 className="text-sm font-medium">{task.title}</h5>
                              <p className="text-xs text-muted-foreground">{task.clientName}</p>
                              <div className="flex items-center justify-between">
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs priority-${task.priority}`}
                                >
                                  {task.priority}
                                </Badge>
                                <Avatar className="h-5 w-5">
                                  <AvatarFallback className="text-xs">
                                    {getInitials(task.assignee)}
                                  </AvatarFallback>
                                </Avatar>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {stage.tasks.length === 0 && (
                          <div className="text-center text-muted-foreground text-sm py-8">
                            No tasks in this stage
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Arrow between stages */}
                    {index < workflow.stages.length - 1 && (
                      <ChevronRight className="h-6 w-6 text-muted-foreground mx-2 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};