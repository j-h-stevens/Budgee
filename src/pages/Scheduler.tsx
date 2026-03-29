import { useState } from "react";
import { Calendar, Clock, User, AlertTriangle, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TimeBlock {
  id: string;
  title: string;
  time: string;
  duration: number; // in minutes
  type: 'task' | 'meeting' | 'prep' | 'deep-work' | 'blocked';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  client?: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'moved';
  aiGenerated?: boolean;
}

const sampleTimeBlocks: TimeBlock[] = [
  {
    id: '1',
    title: 'Deep Work - Portfolio Analysis',
    time: '8:00 AM',
    duration: 90,
    type: 'deep-work',
    priority: 'high',
    status: 'scheduled',
    aiGenerated: true
  },
  {
    id: '2',
    title: '529 Plan Form Review',
    time: '9:30 AM',
    duration: 30,
    type: 'task',
    priority: 'high',
    client: 'Sarah Johnson',
    status: 'scheduled',
    aiGenerated: true
  },
  {
    id: '3',
    title: 'Client Call Prep - Tesla Investment',
    time: '1:30 PM',
    duration: 30,
    type: 'prep',
    priority: 'urgent',
    client: 'Michael Chen',
    status: 'scheduled',
    aiGenerated: true
  },
  {
    id: '4',
    title: 'Tesla Investment Discussion',
    time: '2:00 PM',
    duration: 45,
    type: 'meeting',
    priority: 'urgent',
    client: 'Michael Chen',
    status: 'scheduled'
  },
  {
    id: '5',
    title: 'Portfolio Risk Review Meeting',
    time: '3:00 PM',
    duration: 60,
    type: 'meeting',
    priority: 'medium',
    client: 'Jennifer Davis',
    status: 'moved',
    aiGenerated: true
  },
  {
    id: '6',
    title: 'Compliance Review',
    time: '4:30 PM',
    duration: 30,
    type: 'blocked',
    priority: 'medium',
    status: 'scheduled'
  }
];

export const Scheduler = () => {
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [currentTime] = useState('10:15 AM');

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'meeting':
        return <User className="h-3 w-3" />;
      case 'prep':
        return <Clock className="h-3 w-3" />;
      case 'task':
        return <CheckCircle className="h-3 w-3" />;
      case 'deep-work':
        return <Calendar className="h-3 w-3" />;
      case 'blocked':
        return <AlertTriangle className="h-3 w-3" />;
      default:
        return <Clock className="h-3 w-3" />;
    }
  };

  const getTypeClass = (type: string, priority: string) => {
    const baseClass = "border-l-4 ";
    switch (type) {
      case 'meeting':
        return baseClass + "border-l-primary bg-primary/5";
      case 'prep':
        return baseClass + "border-l-medium-priority bg-medium-priority/5";
      case 'task':
        return baseClass + "border-l-success bg-success/5";
      case 'deep-work':
        return baseClass + "border-l-ai-accent bg-ai-accent/5";
      case 'blocked':
        return baseClass + "border-l-destructive bg-destructive/5";
      default:
        return baseClass + "border-l-muted";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-success text-success-foreground">Completed</Badge>;
      case 'in-progress':
        return <Badge className="bg-warning text-warning-foreground">In Progress</Badge>;
      case 'moved':
        return <Badge variant="outline" className="border-ai-accent text-ai-accent">Auto-Moved</Badge>;
      default:
        return <Badge variant="secondary">Scheduled</Badge>;
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] bg-background">
      {/* Header */}
      <div className="border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Action Scheduler</h1>
            <p className="text-muted-foreground">
              AI-powered time blocking based on priority and deadlines
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Current Time</p>
              <p className="font-semibold text-lg">{currentTime}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-ai-accent animate-pulse"></div>
              <span className="text-sm text-ai-accent font-medium">Auto-scheduling active</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-full">
        {/* Time Blocks */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="space-y-4">
            {sampleTimeBlocks.map((block) => (
              <Card
                key={block.id}
                className={cn(
                  "p-4 cursor-pointer transition-all duration-200 hover-lift",
                  getTypeClass(block.type, block.priority),
                  selectedBlock === block.id && "ring-2 ring-primary",
                  block.status === 'completed' && "opacity-60"
                )}
                onClick={() => setSelectedBlock(block.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="text-muted-foreground">
                      {getTypeIcon(block.type)}
                    </div>
                    <div>
                      <span className="font-medium text-sm">{block.time}</span>
                      <span className="text-xs text-muted-foreground ml-2">
                        ({block.duration}min)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {block.aiGenerated && (
                      <Badge variant="outline" className="text-xs border-ai-accent text-ai-accent">
                        AI Scheduled
                      </Badge>
                    )}
                    {getStatusBadge(block.status)}
                  </div>
                </div>

                <h3 className="font-medium mb-2">{block.title}</h3>
                
                {block.client && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <User className="h-3 w-3" />
                    <span>Client: {block.client}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <Badge className={cn(
                    "text-xs",
                    block.priority === 'urgent' && "priority-urgent",
                    block.priority === 'high' && "priority-high",
                    block.priority === 'medium' && "priority-medium",
                    block.priority === 'low' && "priority-low"
                  )}>
                    {block.priority} priority
                  </Badge>
                  
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                      Reschedule
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                      Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="w-80 border-l border-border bg-surface-1 p-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-ai-accent animate-glow"></div>
              <span className="font-semibold text-ai-accent">Email Assistant Scheduling</span>
            </div>
            
            <Card className="p-4 bg-ai-accent-light">
              <h3 className="font-medium text-sm mb-2">Smart Adjustments</h3>
              <ul className="text-xs text-muted-foreground space-y-2">
                <li>• Moved portfolio review to Friday based on market volatility data</li>
                <li>• Added 30min prep buffer before Tesla discussion</li>
                <li>• Protected deep work time from 8-9:30 AM</li>
                <li>• Scheduled compliance review during low-energy period</li>
              </ul>
            </Card>
          </div>

          {/* Schedule Optimization */}
          <div className="mb-6">
            <h3 className="font-medium text-sm mb-3">Optimization Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Focus Time Protected</span>
                <span className="font-medium text-success">3.5 hrs</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Buffer Time Added</span>
                <span className="font-medium text-medium-priority">45 min</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tasks Auto-Scheduled</span>
                <span className="font-medium text-primary">4</span>
              </div>
            </div>
          </div>

          {/* Upcoming Conflicts */}
          <div>
            <h3 className="font-medium text-sm mb-3">Potential Conflicts</h3>
            <Card className="p-3 border-warning/20 bg-warning/5">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-3 w-3 text-warning" />
                <span className="text-xs font-medium">Schedule Alert</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Back-to-back meetings from 2-4 PM. Consider adding a 15min break.
              </p>
              <Button variant="outline" size="sm" className="w-full mt-2 h-6 text-xs">
                Auto-Fix Schedule
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};