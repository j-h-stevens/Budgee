import { ArrowLeft, Paperclip, Reply, ReplyAll, Forward, Archive, Delete, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Email {
  id: string;
  subject: string;
  sender: string;
  email?: string;
  preview: string;
  time: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  category: string;
  sentiment: 'excited' | 'happy' | 'anxious' | 'frustrated' | 'concerned' | 'neutral' | 'confident';
  workflow: string;
  hasAttachment?: boolean;
  clientValue?: string;
  isUnread?: boolean;
}

interface EmailContentProps {
  email: Email;
  onBack: () => void;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'urgent': return 'bg-urgent';
    case 'high': return 'bg-high';
    case 'medium': return 'bg-medium';
    case 'low': return 'bg-low';
    default: return 'bg-muted';
  }
};

const getFullEmailContent = (email: Email) => {
  // Simulate full email content based on the preview
  const templates = {
    '1': `Hey! I just got a $2,000 bonus—can we kick off a 529 for my daughter?

I've been thinking about this for a while now, and with this unexpected windfall, it seems like the perfect time to start planning for Emma's future education expenses.

I know we discussed different investment options before, but I'd love to get your thoughts on:
- Which 529 plan would work best for our situation
- How much we should contribute initially 
- Monthly contribution recommendations

Looking forward to hearing from you!

Best regards,
Sarah`,
    '2': `Hi there,

I wanted to follow up on our previous conversation about portfolio rebalancing. Given the recent market volatility, I think it might be time to review my asset allocation.

Current allocation:
- 60% Stocks
- 30% Bonds  
- 10% Cash

Should we consider adjusting this mix? I'm particularly concerned about the tech sector exposure in my portfolio.

Please let me know when you have time to discuss.

Thanks,
Mike`,
    'urgent_annual_review': `Hi there,

I hope this email finds you well. I'm reaching out because I need to request an urgent change to our scheduled annual review meeting.

Due to some unexpected developments in my business situation, I really need to move our meeting up to the end of this week if at all possible. I know this is short notice, and I apologize for any inconvenience this may cause.

The timing is critical as I have some important decisions to make regarding my portfolio allocation and investment strategy before the quarter ends. Your guidance would be invaluable in helping me navigate these choices.

Could you please let me know if you have any availability Thursday or Friday afternoon? I'm flexible with timing and can work around your schedule.

Thank you so much for your understanding and flexibility.

Best regards,
Robert Martinez`,
    'urgent_quarterly_hoffman': `Hi there,

I hope this message finds you well. I'm reaching out with an urgent request regarding our upcoming quarterly review meeting.

Due to some time-sensitive decisions I need to make concerning my portfolio allocation and several investment opportunities that have emerged, I need to ask if we can move our quarterly review meeting up by two weeks from the original date.

I apologize for the short notice, but the timing is critical. I'm looking at some significant moves that could impact my overall strategy, and I really need your expert guidance before proceeding. Specifically, I'm considering:

- Reallocation of a substantial portion of my equity holdings
- Potential real estate investment opportunities with closing deadlines
- Tax optimization strategies that need to be executed this quarter

Would it be possible to schedule our meeting for next week? I'm flexible on the day and time - I can make myself available whenever works best for your calendar.

I truly appreciate your understanding and flexibility on this. Your counsel has been invaluable, and I want to make sure we discuss these matters thoroughly before I make any moves.

Please let me know your availability at your earliest convenience.

Best regards,
Alex Hoffman`,
    default: `${email.preview}

This is the full content of the email from ${email.sender}. The message discusses various financial matters and requires your attention.

Please review the details and let me know if you need any additional information or clarification.

Best regards,
${email.sender}`
  };

  return templates[email.id as keyof typeof templates] || templates.default;
};

export const EmailContent = ({ email, onBack }: EmailContentProps) => {
  const fullContent = getFullEmailContent(email);
  const initials = email.sender.split(' ').map(n => n[0]).join('');

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header with back button and actions */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="hover-lift"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to inbox
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hover-scale">
            <Reply className="h-4 w-4 mr-2" />
            Reply
          </Button>
          <Button variant="ghost" size="sm" className="hover-scale">
            <ReplyAll className="h-4 w-4 mr-2" />
            Reply All
          </Button>
          <Button variant="ghost" size="sm" className="hover-scale">
            <Forward className="h-4 w-4 mr-2" />
            Forward
          </Button>
          <Separator orientation="vertical" className="h-6 mx-2" />
          <Button variant="ghost" size="sm" className="hover-scale">
            <Archive className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="hover-scale">
            <Delete className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="hover-scale">
            <Flag className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Email content */}
      <div className="flex-1 overflow-auto">
        <Card className="m-4 animate-fade-in">
          <div className="p-6">
            {/* Email header */}
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${email.sender}`} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-lg">{email.sender}</h2>
                      <Badge 
                        variant="outline" 
                        className={`text-xs px-2 py-0.5 ${getPriorityColor(email.priority)}`}
                      >
                        {email.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      To: {email.email || 'you@company.com'}
                    </p>
                    <p className="text-xs text-muted-foreground">{email.time}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {email.hasAttachment && (
                    <Paperclip className="h-4 w-4 text-muted-foreground" />
                  )}
                  <Badge variant="secondary" className="text-xs">
                    {email.category}
                  </Badge>
                </div>
              </div>

              <h1 className="text-xl font-bold">{email.subject}</h1>
              
              <Separator />
            </div>

            {/* Email body */}
            <div className="mt-6">
              <div className="prose prose-sm max-w-none dark:prose-invert">
                {fullContent.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Email metadata */}
            <div className="mt-8 pt-4 border-t border-border">
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span>Workflow: {email.workflow}</span>
                {email.clientValue && (
                  <>
                    <span>•</span>
                    <span>Client Value: {email.clientValue}</span>
                  </>
                )}
                <span>•</span>
                <span>Sentiment: {email.sentiment}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};