import { useState } from "react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const WORKFLOW_STAGES = {
  client_onboarding: [
    { name: "Gather Docs", description: "Collect required documentation from client", agent: "CSA" },
    { name: "Process Paperwork", description: "Review and process submitted documents", agent: "Operations" },
    { name: "Resolve Deficiencies", description: "Follow up on missing or incorrect items", agent: "CSA" },
    { name: "Set Up Portal", description: "Create client portal access", agent: "Tech Support" },
    { name: "Send Welcome Kit", description: "Deliver welcome materials and guides", agent: "CSA" },
    { name: "Schedule Review", description: "Book initial consultation meeting", agent: "Advisor" },
    { name: "Track Requirements", description: "Monitor ongoing compliance requirements", agent: "Operations" }
  ],
  meeting_preparation: [
    { name: "Generate Reports", description: "Create performance and portfolio reports", agent: "Operations" },
    { name: "Analyze Portfolio", description: "Review current allocation and performance", agent: "Advisor" },
    { name: "Prepare Plan", description: "Develop recommendations and strategies", agent: "Advisor" },
    { name: "Create Agenda", description: "Structure meeting topics and timeline", agent: "Advisor" },
    { name: "Schedule", description: "Coordinate meeting time with client", agent: "CSA" },
    { name: "Assemble Materials", description: "Gather all necessary documents", agent: "CSA" },
    { name: "Distribute Packets", description: "Send materials to client beforehand", agent: "CSA" }
  ],
  client_service_requests: [
    { name: "Process Distributions", description: "Handle withdrawal requests", agent: "Operations" },
    { name: "Beneficiary Changes", description: "Update account beneficiaries", agent: "Operations" },
    { name: "Account Maintenance", description: "General account updates", agent: "CSA" },
    { name: "Ops Coordination", description: "Coordinate with back office", agent: "Operations" },
    { name: "Document Interaction", description: "Record all communications", agent: "CSA" },
    { name: "Follow-ups", description: "Ensure completion and client satisfaction", agent: "CSA" }
  ],
  document_management: [
    { name: "Scan Docs", description: "Digitize physical documents", agent: "Operations" },
    { name: "Index", description: "Categorize and tag documents", agent: "Operations" },
    { name: "Organize", description: "File in appropriate systems", agent: "Operations" },
    { name: "Retain", description: "Maintain per retention policy", agent: "Compliance" },
    { name: "Destroy", description: "Secure disposal when appropriate", agent: "Compliance" },
    { name: "Compliance Check", description: "Verify regulatory requirements", agent: "Compliance" },
    { name: "Respond to Requests", description: "Provide documents when requested", agent: "Operations" }
  ],
  client_comms: [
    { name: "Draft Updates", description: "Create client communications", agent: "Advisor" },
    { name: "Segment Content", description: "Customize for client segments", agent: "Marketing" },
    { name: "Email Campaigns", description: "Send targeted communications", agent: "Marketing" },
    { name: "Monitor Portal", description: "Track client portal activity", agent: "CSA" },
    { name: "Respond to Inquiries", description: "Handle client questions", agent: "CSA" },
    { name: "Escalate", description: "Route complex issues to advisors", agent: "CSA" },
    { name: "Document", description: "Record all interactions", agent: "CSA" }
  ],
  new_acct_setup: [
    { name: "Form Collection", description: "Gather account opening forms", agent: "CSA" },
    { name: "Data Entry", description: "Input client information into systems", agent: "Operations" },
    { name: "Activate Features", description: "Enable account features and services", agent: "Operations" },
    { name: "Send Kit", description: "Deliver account materials to client", agent: "CSA" },
    { name: "Track Docs", description: "Monitor required documentation", agent: "CSA" }
  ],
  cash_mgmt: [
    { name: "Wire Approval", description: "Review and approve wire requests", agent: "Operations Manager" },
    { name: "Execute", description: "Process the wire transfer", agent: "Operations" },
    { name: "Resolve Exceptions", description: "Handle any processing issues", agent: "Operations" },
    { name: "Track History", description: "Maintain transaction records", agent: "Operations" },
    { name: "Update Ledgers", description: "Record in accounting systems", agent: "Operations" }
  ],
  order_execution: [
    { name: "Intake", description: "Receive and validate trade orders", agent: "Trading Desk" },
    { name: "Validate", description: "Check account and order details", agent: "Trading Desk" },
    { name: "Route", description: "Send to appropriate execution venue", agent: "Trading Desk" },
    { name: "Confirm", description: "Verify trade execution", agent: "Trading Desk" },
    { name: "Resolve Questions", description: "Handle any execution issues", agent: "Trading Desk" }
  ],
  other: [
    { name: "Review", description: "Assess the request or inquiry", agent: "CSA" },
    { name: "Research", description: "Gather necessary information", agent: "CSA" },
    { name: "Respond", description: "Provide appropriate response", agent: "CSA" },
    { name: "Follow-up", description: "Ensure resolution", agent: "CSA" }
  ]
};

interface WorkflowDiagramProps {
  workflow: string;
  currentStage?: string;
}

export const WorkflowDiagram = ({ workflow, currentStage }: WorkflowDiagramProps) => {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number | null>(null);
  
  const stages = WORKFLOW_STAGES[workflow as keyof typeof WORKFLOW_STAGES] || WORKFLOW_STAGES.other;
  const currentStageIndex = currentStage ? 
    stages.findIndex(stage => stage.name.toLowerCase().includes(currentStage.toLowerCase())) : -1;

  const navigateStage = (direction: 'prev' | 'next') => {
    if (selectedStageIndex === null) {
      setSelectedStageIndex(currentStageIndex >= 0 ? currentStageIndex : 0);
      return;
    }
    
    if (direction === 'prev' && selectedStageIndex > 0) {
      setSelectedStageIndex(selectedStageIndex - 1);
    } else if (direction === 'next' && selectedStageIndex < stages.length - 1) {
      setSelectedStageIndex(selectedStageIndex + 1);
    }
  };

  const displayIndex = selectedStageIndex !== null ? selectedStageIndex : currentStageIndex;

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Info className="h-4 w-4 text-primary" />
        <span className="font-medium text-sm">Workflow Progress</span>
      </div>
      
      <Card className="p-4 bg-gradient-to-r from-primary/5 to-secondary/5">
        {/* Stage Navigation */}
        <div className="flex items-center justify-between mb-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigateStage('prev')}
            disabled={displayIndex <= 0}
          >
            <ChevronLeft className="h-3 w-3" />
          </Button>
          
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              Stage {Math.max(displayIndex + 1, 1)} of {stages.length}
            </p>
            {displayIndex >= 0 && (
              <p className="font-medium text-sm">
                {stages[displayIndex]?.name}
              </p>
            )}
          </div>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigateStage('next')}
            disabled={displayIndex >= stages.length - 1}
          >
            <ChevronRight className="h-3 w-3" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="relative mb-4">
          <div className="h-2 bg-muted rounded-full">
            <div 
              className="h-2 bg-primary rounded-full transition-all duration-300"
              style={{ 
                width: `${((Math.max(displayIndex, 0) + 1) / stages.length) * 100}%` 
              }}
            />
          </div>
          
          {/* Stage Indicators */}
          <div className="absolute top-0 left-0 right-0 flex justify-between">
            {stages.map((_, index) => (
              <div
                key={index}
                className={cn(
                  "w-3 h-3 rounded-full border-2 border-background transition-all duration-300",
                  index <= Math.max(displayIndex, 0) ? "bg-primary" : "bg-muted",
                  index === currentStageIndex && "ring-2 ring-primary ring-offset-2",
                  index === selectedStageIndex && "ring-2 ring-secondary ring-offset-2"
                )}
                style={{ 
                  transform: 'translateX(-50%)', 
                  left: `${((index + 0.5) / stages.length) * 100}%`,
                  top: '-2px'
                }}
              />
            ))}
          </div>
        </div>

        {/* Stage Details */}
        {displayIndex >= 0 && (
          <TooltipProvider>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  {stages[displayIndex]?.name}
                </span>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-5 w-5 p-0">
                      <Info className="h-3 w-3" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">Owner: {stages[displayIndex]?.agent}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <p className="text-xs text-muted-foreground">
                {stages[displayIndex]?.description}
              </p>
              {displayIndex === currentStageIndex && (
                <div className="flex items-center gap-1 mt-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs text-primary font-medium">You are here</span>
                </div>
              )}
            </div>
          </TooltipProvider>
        )}
      </Card>
    </div>
  );
};