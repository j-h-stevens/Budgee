import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User } from "lucide-react";
import { Task } from "./types";

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'priority-urgent';
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="bg-background border border-border rounded-lg p-4 hover-lift transition-all duration-200">
      <div className="space-y-3">
        {/* Task Title */}
        <h4 className="font-medium text-sm leading-tight">{task.title}</h4>
        
        {/* Client Name */}
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          <User className="h-3 w-3" />
          {task.clientName}
        </p>
        
        {/* Due Date & Priority */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {new Date(task.dueDate).toLocaleDateString()}
          </div>
          <Badge variant="outline" className={`text-xs ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </Badge>
        </div>
        
        {/* Workflow Tag */}
        <Badge variant="secondary" className="text-xs w-fit">
          {task.workflow}
        </Badge>
        
        {/* Assignee */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">
                {getInitials(task.assignee)}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">{task.assignee}</span>
          </div>
          
          {/* CTA Button */}
          <Button size="sm" variant="outline" className="h-7 px-2 text-xs">
            View Workflow
          </Button>
        </div>
      </div>
    </div>
  );
};