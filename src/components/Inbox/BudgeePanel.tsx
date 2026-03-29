import { useState, useEffect } from "react";
import {
  Brain,
  Edit,
  Send,
  CheckCircle,
  AlertTriangle,
  Clock,
  ExternalLink,
  Bell,
  Target,
  TrendingUp,
  Loader2,
  ArrowUp,
  ArrowRight,
  MessageSquare,
  Phone,
  Calendar,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { WorkflowDiagram } from "./WorkflowDiagram";

interface Email {
  id: string;
  subject: string;
  sender: string;
  preview: string;
  priority: string;
  clientValue?: string;
  workflow?: string;
}

interface BudgeePanelProps {
  selectedEmail: Email | null;
}

export const BudgeePanel = ({ selectedEmail }: BudgeePanelProps) => {
  const [draftedReply, setDraftedReply] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [autoNudge, setAutoNudge] = useState(true);
  const [escalateUrgent, setEscalateUrgent] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  // Simulate AI analysis when email changes
  useEffect(() => {
    if (selectedEmail) {
      setIsAnalyzing(true);
      setAnalysisComplete(false);

      const timer = setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisComplete(true);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [selectedEmail?.id]);

  // Sample AI analysis data
  const getAIAnalysis = (email: Email | null) => {
    if (!email) return null;

    switch (email.id) {
      case "1":
        return {
          priorityScore: 85,
          reasoning:
            "High-value client with immediate funding opportunity. 529 plans have tax advantages that should be acted on quickly.",
          draftReply:
            "Hi Sarah,\n\nCongratulations on your bonus! I'd be happy to help you start a 529 plan for your daughter. Given the tax advantages, acting quickly is wise.\n\nI'll prepare the paperwork and send you the forms today. We can schedule a quick call to review the investment options.\n\nBest regards,\nJohn",
          suggestedTasks: [
            { id: 1, title: "Open 529 Plan", description: "Pre-fill form + assign to CSA", status: "ready" },
            { id: 2, title: "Schedule consultation", description: "Calendar booking link", status: "ready" },
            { id: 3, title: "Send investment options", description: "Portfolio recommendations", status: "pending" },
          ],
          smartLinks: [
            { title: "Client Portfolio", url: "#", type: "portfolio" },
            { title: "529 Plan Forms", url: "#", type: "forms" },
            { title: "Investment Options", url: "#", type: "research" },
          ],
          actionCard: {
            actionTitle: "Send Outreach Email Now",
            actionSubtext: "Most likely reply in 12 hours if sent now",
            waitChance: 42,
            actNowChance: 78,
            liftPercentage: 36,
            reasoningContext: "Client replied yesterday; email has been strongest channel this week",
            playbook: "529_plan_setup",
            complianceStatus: "clear",
          },
        };
      case "2":
        return {
          priorityScore: 95,
          reasoning:
            "High-net-worth client with time-sensitive investment request. TSLA volatility requires careful timing.",
          draftReply:
            "Hi Michael,\n\nI've noted your request to invest $20k in TSLA when your bonus arrives. Given Tesla's current volatility, I recommend we discuss timing and allocation strategy.\n\nI'll monitor the price and prepare the trade order. Let's schedule a brief call to review this within your portfolio context.\n\nBest regards,\nJohn",
          suggestedTasks: [
            { id: 1, title: "Set price alert for TSLA", description: "Monitor target entry point", status: "ready" },
            { id: 2, title: "Review portfolio allocation", description: "Check concentration risk", status: "ready" },
            { id: 3, title: "Prepare trade order", description: "Pre-fill trading system", status: "pending" },
          ],
          smartLinks: [
            { title: "TSLA Research", url: "#", type: "research" },
            { title: "Client Risk Profile", url: "#", type: "portfolio" },
            { title: "Trading Platform", url: "#", type: "platform" },
          ],
          actionCard: {
            actionTitle: "Schedule Call Today",
            actionSubtext: "Client available for next 6 hours based on activity",
            waitChance: 25,
            actNowChance: 89,
            liftPercentage: 64,
            reasoningContext: "High-value client with TSLA volatility window closing",
            playbook: "investment_advisory_call",
            complianceStatus: "clear",
          },
        };
      case "6":
        return {
          priorityScore: 88,
          reasoning:
            "New high-value client requiring immediate onboarding support. Welcome kit and portal setup are time-sensitive for client satisfaction.",
          draftReply:
            "Hi Mr. Smith,\n\nThank you for your enthusiasm! I'm equally excited to work with you.\n\nYour welcome kit will be sent via secure email by end of business today, and portal access will be activated within 24 hours. I'll send you login credentials and a brief tutorial.\n\nLet's schedule a welcome call this week to review your goals and get started.\n\nBest regards,\nJohn",
          suggestedTasks: [
            { id: 1, title: "Prepare welcome kit", description: "Generate personalized documents", status: "ready" },
            {
              id: 2,
              title: "Setup portal access",
              description: "Create account and send credentials",
              status: "ready",
            },
            { id: 3, title: "Schedule welcome call", description: "Book initial consultation", status: "ready" },
          ],
          smartLinks: [
            { title: "Onboarding Checklist", url: "#", type: "forms" },
            { title: "Client Portal", url: "#", type: "platform" },
            { title: "Welcome Kit Template", url: "#", type: "forms" },
          ],
          actionCard: {
            actionTitle: "Send Welcome Kit Now",
            actionSubtext: "New client engagement window closes in 4 hours",
            waitChance: 58,
            actNowChance: 92,
            liftPercentage: 34,
            reasoningContext: "New client onboarding; immediate response critical for retention",
            playbook: "new_client_onboarding",
            complianceStatus: "clear",
          },
        };
      case "urgent_annual_review":
        return {
          priorityScore: 92,
          reasoning:
            "High-value client ($2.8M AUM) requesting urgent meeting reschedule. Annual review timing suggests portfolio concerns or life changes requiring immediate attention. Client anxiety detected.",
          draftReply:
            "Hi Robert,\n\nAbsolutely, I can accommodate moving your annual review to this Friday. Given the urgency, I've blocked out extended time to ensure we can thoroughly address any changes in your situation.\n\nI'll send a calendar invite for Friday at 2:00 PM - please let me know if another time works better. I'll also prepare an updated portfolio analysis beforehand.\n\nLooking forward to our discussion.\n\nBest regards,\nJohn",
          suggestedTasks: [
            {
              id: 1,
              title: "Launch Meeting Prep",
              description: "Prepare comprehensive annual review materials",
              status: "ready",
            },
            {
              id: 2,
              title: "Send calendar invite for Friday",
              description: "Block extended time slot",
              status: "ready",
            },
            {
              id: 3,
              title: "Review account status",
              description: "Pull recent transactions and performance",
              status: "ready",
            },
            {
              id: 4,
              title: "Prepare portfolio analysis",
              description: "Generate updated allocation and risk assessment",
              status: "pending",
            },
          ],
          smartLinks: [
            { title: "Annual Review Checklist", url: "#", type: "forms" },
            { title: "Client Portfolio Dashboard", url: "#", type: "portfolio" },
            { title: "Meeting Prep Tool", url: "#", type: "platform" },
            { title: "Calendar System", url: "#", type: "platform" },
          ],
          actionCard: {
            actionTitle: "Accept Meeting Request Immediately",
            actionSubtext: "High-value client with urgent scheduling needs",
            waitChance: 15,
            actNowChance: 96,
            liftPercentage: 81,
            reasoningContext:
              "High-AUM client displaying anxiety about portfolio changes. Immediate response maintains trust and relationship strength during sensitive period.",
            playbook: "urgent_meeting_rescheduling",
            complianceStatus: "clear",
          },
        };
      case "urgent_quarterly_hoffman":
        return {
          priorityScore: 98,
          reasoning:
            "Highest-value client ($75M AUM) with urgent quarterly review reschedule request. Time-sensitive portfolio decisions pending. Immediate response critical for relationship and potential major asset movements.",
          draftReply:
            "Hi Alex,\n\nAbsolutely, I understand the urgency and importance of these decisions. I can definitely accommodate your request.\n\nLet's meet tomorrow morning at 9:00 AM. This will give us the time we need to thoroughly discuss your allocation strategy, the investment opportunities you're considering, and the tax optimization plans before you need to make any decisions.\n\nI'll send a calendar invite right away and will have an updated portfolio analysis and scenario models prepared for our discussion.\n\nSee you tomorrow morning.\n\nBest regards,\nJohn",
          suggestedTasks: [
            {
              id: 1,
              title: "Launch Meeting Prep",
              description: "Comprehensive quarterly review preparation and analysis",
              status: "ready",
            },
            {
              id: 2,
              title: "View in TaskManager",
              description: "Track and manage all related tasks",
              status: "ready",
            },
            {
              id: 3,
              title: "Send calendar options",
              description: "Provide next week availability slots",
              status: "ready",
            },
            {
              id: 4,
              title: "Prepare portfolio scenarios",
              description: "Model allocation changes and tax implications",
              status: "pending",
            },
          ],
          smartLinks: [
            { title: "Client Portfolio Dashboard", url: "#", type: "portfolio" },
            { title: "Quarterly Review Checklist", url: "#", type: "forms" },
            { title: "Tax Strategy Tools", url: "#", type: "platform" },
            { title: "Meeting Scheduler", url: "#", type: "platform" },
          ],
          actionCard: {
            actionTitle: "Respond Immediately",
            actionSubtext: "Highest-value client requires urgent scheduling response",
            waitChance: 8,
            actNowChance: 99,
            liftPercentage: 91,
            reasoningContext:
              "$75M AUM client with time-critical investment decisions. Immediate response demonstrates priority client treatment and maintains trust during high-stakes portfolio changes.",
            playbook: "urgent_high_value_scheduling",
            complianceStatus: "clear",
          },
        };
      case "7":
        return {
          priorityScore: 75,
          reasoning:
            "Existing client seeking portfolio guidance. Good opportunity to provide value and strengthen relationship.",
          draftReply:
            "Hi Dave,\n\nI'd be happy to discuss your portfolio questions with you. Your recent performance has been solid, and I have some insights on allocation optimization.\n\nI have availability this Thursday at 2 PM or Friday at 10 AM for a 30-minute call. I'll prepare a current portfolio analysis beforehand.\n\nBest regards,\nJohn",
          suggestedTasks: [
            {
              id: 1,
              title: "Generate portfolio analysis",
              description: "Pull performance and allocation reports",
              status: "ready",
            },
            { id: 2, title: "Schedule consultation", description: "Send calendar invite", status: "ready" },
            {
              id: 3,
              title: "Prepare talking points",
              description: "Review account notes and recent activity",
              status: "pending",
            },
          ],
          smartLinks: [
            { title: "Client Portfolio", url: "#", type: "portfolio" },
            { title: "Performance Reports", url: "#", type: "research" },
            { title: "Schedule Meeting", url: "#", type: "platform" },
          ],
          actionCard: {
            actionTitle: "Wait for Reply",
            actionSubtext: "Client typically responds within 24 hours",
            waitChance: 85,
            actNowChance: 72,
            liftPercentage: -13,
            reasoningContext: "Existing client with consistent response pattern; no urgency",
            playbook: "portfolio_consultation",
            complianceStatus: "clear",
          },
        };
      default:
        return {
          priorityScore: 70,
          reasoning: "Standard client inquiry requiring response within business hours.",
          draftReply: "Thank you for reaching out. I'll review your request and respond shortly.",
          suggestedTasks: [],
          smartLinks: [],
          actionCard: {
            actionTitle: "Send Standard Reply",
            actionSubtext: "Response expected within 4 business hours",
            waitChance: 65,
            actNowChance: 75,
            liftPercentage: 10,
            reasoningContext: "Standard inquiry with normal response expectations",
            playbook: "standard_response",
            complianceStatus: "clear",
          },
        };
    }
  };

  const analysis = getAIAnalysis(selectedEmail);

  if (!selectedEmail || !analysis) {
    return (
      <div className="h-full flex items-center justify-center bg-card">
        <div className="text-center p-6 animate-fade-in">
          <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Brain className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-medium text-base mb-2">Email Assistant</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Select an email to see intelligent insights and suggested actions
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
            <span className="text-xs text-muted-foreground">Ready to assist</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-card border-l border-border">
      {/* Copilot-style Header */}
      <div className="p-4 bg-surface-3 border-b border-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Brain className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Email Assistant</h3>
            <p className="text-xs text-muted-foreground">AI-powered email insights</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
            <span className="text-xs text-muted-foreground">Connected</span>
          </div>
          <Badge variant="outline" className="text-xs px-2 py-0.5">
            Plugin v2.1
          </Badge>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {isAnalyzing ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-surface-2 rounded-lg">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground">Analyzing email content...</span>
            </div>
            <div className="space-y-2">
              <div className="h-3 loading-shimmer rounded"></div>
              <div className="h-16 loading-shimmer rounded"></div>
              <div className="h-3 loading-shimmer rounded w-3/4"></div>
            </div>
          </div>
        ) : (
          <>
            {/* Priority Score */}
            <Card
              className={cn(
                "p-3 bg-gradient-to-r from-ai-accent/10 to-primary/5 transition-all duration-500",
                analysisComplete && "animate-slide-in",
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium">Priority Score</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-ai-accent animate-pulse"></div>
                  <span className="text-xl font-bold text-ai-accent">{analysis.priorityScore}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{analysis.reasoning}</p>
            </Card>

            <Separator className="my-4" />

            {/* Next Best Action - Enhanced Action Card */}
            <div className={cn("transition-all duration-500", analysisComplete && "animate-fade-in")}>
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-4 w-4 text-primary" />
                <span className="font-semibold text-sm">Next Best Action</span>
              </div>

              {/* Action Recommendation */}
              <Card className="mb-4 p-4 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span className="text-sm font-semibold">{analysis.actionCard.actionTitle}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{analysis.actionCard.actionSubtext}</p>

                {/* Impact Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-surface-2 rounded-lg p-3">
                    <div className="text-xs text-muted-foreground mb-1">If wait</div>
                    <div className="text-lg font-bold">{analysis.actionCard.waitChance}%</div>
                    <div className="text-xs text-muted-foreground">chance of reply</div>
                  </div>
                  <div className="bg-surface-2 rounded-lg p-3">
                    <div className="text-xs text-muted-foreground mb-1">If act now</div>
                    <div className="flex items-center gap-1">
                      <span className="text-lg font-bold text-success">{analysis.actionCard.actNowChance}%</span>
                      {analysis.actionCard.liftPercentage > 0 && (
                        <div className="flex items-center text-success">
                          <ArrowUp className="h-3 w-3" />
                          <span className="text-xs font-medium">+{analysis.actionCard.liftPercentage}%</span>
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">with lift</div>
                  </div>
                </div>

                {/* Reasoning Context */}
                <div className="mb-4 p-3 bg-surface-1 rounded-lg border">
                  <div className="text-xs text-muted-foreground mb-1">Context</div>
                  <p className="text-xs">{analysis.actionCard.reasoningContext}</p>
                </div>

                {/* Editable Draft */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium">Playbook Draft</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsEditing(!isEditing)}
                      className="h-6 px-2 text-xs"
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      {isEditing ? "Preview" : "Edit"}
                    </Button>
                  </div>

                  {isEditing ? (
                    <Textarea
                      value={draftedReply || analysis.draftReply}
                      onChange={(e) => setDraftedReply(e.target.value)}
                      className="min-h-[100px] text-xs resize-none"
                      placeholder="Edit the AI-generated response..."
                    />
                  ) : (
                    <div className="p-3 bg-surface-2 rounded-lg border text-xs">
                      <pre className="whitespace-pre-wrap font-sans text-foreground/90">
                        {(draftedReply || analysis.draftReply).substring(0, 200)}
                        {(draftedReply || analysis.draftReply).length > 200 && "..."}
                      </pre>
                    </div>
                  )}

                  <div className="flex gap-2 mt-2">
                    <Button size="sm" className="flex-1 h-8 text-xs">
                      <Send className="h-3 w-3 mr-1" />
                      Send
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 text-xs px-3">
                      Save
                    </Button>
                  </div>
                </div>

                {/* Compliance Footer */}
                <div className="text-xs text-muted-foreground text-center py-2 border-t border-border/50">
                  Drafts respect opt-outs, cooldowns, and compliance rules
                </div>
              </Card>
            </div>

            {/* Suggested Tasks */}
            <div className={cn("transition-all duration-500", analysisComplete && "animate-fade-in stagger-3")}>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span className="font-medium text-sm">Suggested Tasks</span>
              </div>

              {analysis.suggestedTasks.length > 0 ? (
                <div className="space-y-2">
                  {analysis.suggestedTasks.slice(0, 3).map((task, index) => (
                    <Card key={task.id} className="p-3 bg-surface-2 hover:bg-surface-3 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-xs">{task.title}</span>
                        <Badge
                          variant={task.status === "ready" ? "default" : "secondary"}
                          className="text-xs px-1.5 py-0.5"
                        >
                          {task.status === "ready" ? "Ready" : "Pending"}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{task.description}</p>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full h-6 text-xs"
                        disabled={task.status !== "ready"}
                        onClick={() => {
                          if (selectedEmail?.id === "urgent_annual_review" && task.title === "Launch Meeting Prep") {
                            window.open("https://meeting-iq-mvp-oct-91875.lovable.app/", "_blank");
                          } else if (selectedEmail?.id === "urgent_quarterly_hoffman") {
                            if (task.title === "Launch Meeting Prep") {
                              window.open("https://meeting-iq-tr-90131.lovable.app/", "_blank");
                            } else if (task.title === "View in TaskManager") {
                              window.open("https://advisoriq.lovable.app/request/req-011", "_blank");
                            }
                          }
                        }}
                      >
                        {task.status === "ready" ? "Start Task" : "Preparing..."}
                      </Button>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">No tasks available</p>
              )}
            </div>

            {/* Smart Links */}
            <div className={cn("transition-all duration-500", analysisComplete && "animate-fade-in stagger-5")}>
              <div className="flex items-center gap-2 mb-3">
                <ExternalLink className="h-4 w-4 text-primary" />
                <span className="font-medium text-sm">Quick Links</span>
              </div>

              <div className="space-y-1">
                {analysis.smartLinks.slice(0, 4).map((link, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-between h-7 text-xs px-3 hover:bg-surface-3"
                  >
                    <span className="truncate">{link.title}</span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </Button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
