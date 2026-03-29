import { useState, useEffect } from "react";
import { Clock, User, DollarSign, Calendar, AlertTriangle, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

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

const LoadingSkeleton = () => (
  <div className="p-4 space-y-3">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full loading-shimmer"></div>
        <div className="w-20 h-3 loading-shimmer rounded"></div>
        <div className="w-16 h-4 loading-shimmer rounded-full"></div>
      </div>
      <div className="w-12 h-3 loading-shimmer rounded"></div>
    </div>
    <div className="w-3/4 h-4 loading-shimmer rounded"></div>
    <div className="w-full h-8 loading-shimmer rounded"></div>
    <div className="flex gap-2">
      <div className="w-16 h-5 loading-shimmer rounded-full"></div>
      <div className="w-20 h-5 loading-shimmer rounded-full"></div>
    </div>
  </div>
);

const sampleEmails: Email[] = [
  {
    id: 'urgent_quarterly_hoffman',
    subject: 'URGENT: Need to Move Quarterly Review Up by 2 Weeks',
    sender: 'Alex Hoffman',
    email: 'ahoffman@cc.com',
    preview: 'Hi, I need to request an urgent change to our scheduled quarterly review. Due to some significant portfolio decisions I need to make, can we move our meeting up by 2 weeks?',
    time: '3m ago',
    priority: 'urgent',
    category: 'Quarterly Review',
    sentiment: 'concerned',
    workflow: 'meeting_preparation',
    clientValue: '$75M AUM',
    isUnread: true
  },
  {
    id: 'urgent_annual_review',
    subject: 'URGENT: Need to Move Annual Review to This Week',
    sender: 'Robert Martinez',
    preview: 'Hi John, I need to reschedule our annual review meeting. Can we move it up to this Friday? Some urgent changes in my situation need discussion.',
    time: '5m ago',
    priority: 'high',
    category: 'Annual Review',
    sentiment: 'anxious',
    workflow: 'meeting_preparation',
    clientValue: '$2.8M AUM',
    isUnread: true
  },
  {
    id: '1',
    subject: 'Bonus Incoming - Let\'s Start a 529 Plan!',
    sender: 'Sarah Johnson',
    preview: 'Hey! I just got a $2,000 bonus—can we kick off a 529 for my daughter?',
    time: '2m ago',
    priority: 'high',
    category: 'New Opportunity',
    sentiment: 'excited',
    workflow: 'new_acct_setup',
    clientValue: '$450K AUM',
    isUnread: true
  },
  {
    id: '2',
    subject: 'Tesla Investment Timing',
    sender: 'Michael Chen',
    preview: 'I\'m getting my bonus next week. Please invest $20k into TSLA as soon as it hits.',
    time: '15m ago',
    priority: 'urgent',
    category: 'Trade Request',
    sentiment: 'confident',
    workflow: 'order_execution',
    clientValue: '$2.1M AUM',
    isUnread: true
  },
  {
    id: '3',
    subject: 'Want to Review My Allocation',
    sender: 'Jennifer Davis',
    preview: 'Markets have been rocky—can we review my portfolio risk before July?',
    time: '1h ago',
    priority: 'medium',
    category: 'Portfolio Review',
    sentiment: 'anxious',
    workflow: 'meeting_preparation',
    clientValue: '$750K AUM'
  },
  {
    id: '4',
    subject: 'Account Withdrawal',
    sender: 'Robert Wilson',
    preview: 'I need to withdraw $15,000 for a down payment. What\'s the best way?',
    time: '3h ago',
    priority: 'high',
    category: 'Transaction',
    sentiment: 'neutral',
    workflow: 'cash_mgmt',
    clientValue: '$1.2M AUM',
    isUnread: true
  },
  {
    id: '5',
    subject: 'Checking In',
    sender: 'Lisa Martinez',
    preview: 'Any update on the beneficiary change I requested last week?',
    time: '1d ago',
    priority: 'medium',
    category: 'Follow-up',
    sentiment: 'frustrated',
    workflow: 'client_service_requests',
    clientValue: '$320K AUM'
  },
  {
    id: '6',
    subject: 'Excited to Start Our Partnership!',
    sender: 'Mr. Smith',
    preview: 'Hi John, I\'m thrilled to begin working with your firm. When should I expect to receive my welcome kit and portal access?',
    time: '5h ago',
    priority: 'high',
    category: 'New Client',
    sentiment: 'excited',
    workflow: 'client_onboarding',
    clientValue: '$890K AUM',
    isUnread: true
  },
  {
    id: '7',
    subject: 'Portfolio Questions',
    sender: 'Dave Johnson',
    preview: 'I have some questions about my portfolio performance and allocation strategy. Can we schedule time to discuss?',
    time: '8h ago',
    priority: 'medium',
    category: 'Portfolio Review',
    sentiment: 'concerned',
    workflow: 'meeting_preparation',
    clientValue: '$625K AUM',
    isUnread: true
  },
  {
    id: '8',
    subject: 'URGENT: Market Crash Impact',
    sender: 'Elizabeth Harper',
    preview: 'The recent market volatility has me concerned about my retirement timeline. Can we talk ASAP?',
    time: '30m ago',
    priority: 'urgent',
    category: 'Market Concern',
    sentiment: 'anxious',
    workflow: 'client_comms',
    clientValue: '$3.2M AUM',
    isUnread: true
  },
  {
    id: '9',
    subject: 'Tax Loss Harvesting Opportunity',
    sender: 'Thomas Anderson',
    preview: 'I\'ve identified some positions we should consider selling for tax benefits before year-end.',
    time: '2h ago',
    priority: 'high',
    category: 'Tax Strategy',
    sentiment: 'confident',
    workflow: 'order_execution',
    clientValue: '$1.8M AUM',
    isUnread: true
  },
  {
    id: '10',
    subject: 'Monthly Portfolio Report',
    sender: 'Jessica Lee',
    preview: 'Here\'s your automated portfolio performance summary for November 2024.',
    time: '1d ago',
    priority: 'low',
    category: 'Report',
    sentiment: 'neutral',
    workflow: 'document_management',
    clientValue: '$580K AUM'
  },
  {
    id: '11',
    subject: 'Estate Planning Update',
    sender: 'Richard Thompson',
    preview: 'My attorney finished the trust documents. Let\'s schedule a meeting to review the funding strategy.',
    time: '6h ago',
    priority: 'medium',
    category: 'Estate Planning',
    sentiment: 'happy',
    workflow: 'meeting_preparation',
    clientValue: '$2.5M AUM',
    isUnread: true
  },
  {
    id: '12',
    subject: 'Quarterly Fee Notification',
    sender: 'Billing Department',
    preview: 'Your Q4 advisory fees have been processed. View detailed breakdown in your portal.',
    time: '3d ago',
    priority: 'low',
    category: 'Administrative',
    sentiment: 'neutral',
    workflow: 'document_management',
    clientValue: '$0'
  },
  {
    id: '13',
    subject: 'Retirement Timeline Adjustment',
    sender: 'Maria Rodriguez',
    preview: 'After our last discussion, I\'m thinking of pushing back retirement by 2 years. How does this affect our plan?',
    time: '12h ago',
    priority: 'medium',
    category: 'Retirement Planning',
    sentiment: 'concerned',
    workflow: 'meeting_preparation',
    clientValue: '$1.1M AUM',
    isUnread: true
  },
  {
    id: '14',
    subject: 'College Funding Strategy',
    sender: 'Kevin Park',
    preview: 'My daughter got into her dream school! Let\'s discuss the most tax-efficient way to pay for tuition.',
    time: '4h ago',
    priority: 'high',
    category: 'Education Planning',
    sentiment: 'excited',
    workflow: 'new_acct_setup',
    clientValue: '$950K AUM',
    isUnread: true
  },
  {
    id: '15',
    subject: 'Investment Committee Notes',
    sender: 'Internal Team',
    preview: 'November investment committee meeting notes and Q4 market outlook are now available.',
    time: '2d ago',
    priority: 'low',
    category: 'Internal',
    sentiment: 'neutral',
    workflow: 'document_management',
    clientValue: '$0'
  }
];

interface EmailListProps {
  selectedEmail: string | null;
  onEmailSelect: (email: Email) => void;
  selectedFolder: string;
}

export const EmailList = ({ selectedEmail, onEmailSelect, selectedFolder }: EmailListProps) => {
  const [hoveredEmail, setHoveredEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadedEmails, setLoadedEmails] = useState<string[]>([]);

  // Simulate loading when folder changes
  useEffect(() => {
    setIsLoading(true);
    setLoadedEmails([]);
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Stagger email loading
      filteredEmails.forEach((email, index) => {
        setTimeout(() => {
          setLoadedEmails(prev => [...prev, email.id]);
        }, index * 50);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [selectedFolder]);

  // Filter emails based on selected folder
  const filteredEmails = sampleEmails.filter((email) => {
    switch (selectedFolder) {
      case 'inbox':
        return true; // Show all emails
      case 'urgent':
        return email.priority === 'urgent';
      case 'high-aum':
        // Extract numeric value from clientValue (e.g., "$2.1M AUM" -> 2.1)
        const aumValue = parseFloat(email.clientValue?.replace(/[$,KM\s]/g, '') || '0');
        const multiplier = email.clientValue?.includes('M') ? 1000000 : 
                          email.clientValue?.includes('K') ? 1000 : 1;
        return (aumValue * multiplier) >= 1000000;
      case 'tasks-started':
        return ['Trade Request', 'Transaction', 'Portfolio Review', 'Tax Strategy', 'Estate Planning', 'Education Planning'].includes(email.category);
      case 'fyi':
        return ['Report', 'Administrative', 'Internal'].includes(email.category);
      case 'deferred':
        return email.priority === 'low' || ['Follow-up'].includes(email.category);
      default:
        return true; // Show all emails by default
    }
  });

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <AlertTriangle className="h-3 w-3" />;
      case 'high':
        return <Clock className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const getPriorityClass = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'priority-urgent';
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return 'priority-medium';
    }
  };

  const getSentimentClass = (sentiment: string) => {
    switch (sentiment) {
      case 'excited':
        return 'sentiment-excited';
      case 'happy':
        return 'sentiment-happy';
      case 'anxious':
        return 'sentiment-anxious';
      case 'frustrated':
        return 'sentiment-frustrated';
      case 'concerned':
        return 'sentiment-concerned';
      case 'confident':
        return 'sentiment-confident';
      case 'neutral':
        return 'sentiment-neutral';
      default:
        return 'sentiment-neutral';
    }
  };

  const getWorkflowDisplayName = (workflow: string) => {
    const workflowNames: Record<string, string> = {
      'client_onboarding': 'Client Onboarding',
      'meeting_preparation': 'Meeting Prep',
      'client_service_requests': 'Service Request',
      'document_management': 'Document Mgmt',
      'client_comms': 'Client Comms',
      'order_execution': 'Trade Order',
      'cash_mgmt': 'Cash Management',
      'new_acct_setup': 'Account Setup',
      'asset_transfer': 'Asset Transfer',
      'suitability_review': 'Suitability Review',
      'trade_surveillance': 'Trade Surveillance',
      'other': 'Other'
    };
    return workflowNames[workflow] || 'Other';
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg animate-fade-in">Inbox</h2>
          <Button variant="outline" size="sm" className="hover-lift">
            {isLoading ? (
              <Loader2 className="h-3 w-3 animate-spin mr-1" />
            ) : null}
            Mark All Read
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-1 animate-fade-in">
          {filteredEmails.filter(e => e.isUnread).length} unread of {filteredEmails.length} emails
        </p>
      </div>

      <div className="divide-y divide-border">
        {isLoading ? (
          // Loading skeletons
          Array.from({ length: 5 }).map((_, index) => (
            <LoadingSkeleton key={`skeleton-${index}`} />
          ))
        ) : (
          filteredEmails.map((email, index) => {
            const isLoaded = loadedEmails.includes(email.id);
            return (
              <Card
                key={email.id}
                className={cn(
                  "rounded-none border-0 border-r-0 border-l-0 cursor-pointer transition-all duration-300",
                  "hover:bg-surface-1 hover:shadow-sm hover-lift",
                  selectedEmail === email.id && "bg-accent border-r-2 border-r-primary animate-slide-in",
                  email.isUnread && "bg-surface-1/50",
                  !isLoaded && "opacity-0",
                  isLoaded && "opacity-100 animate-fade-in",
                  `stagger-${Math.min(index + 1, 5)}`
                )}
                onClick={() => onEmailSelect(email)}
                onMouseEnter={() => setHoveredEmail(email.id)}
                onMouseLeave={() => setHoveredEmail(null)}
              >
                <div className="p-4">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className={cn(
                          "font-medium text-sm truncate transition-all duration-200",
                          email.isUnread && "font-semibold",
                          hoveredEmail === email.id && "text-primary"
                        )}>
                          {email.sender}
                        </span>
                      </div>
                      {email.clientValue && (
                        <Badge variant="outline" className="text-xs shrink-0 hover-scale">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {email.clientValue}
                        </Badge>
                      )}
                      <Badge className={cn("text-xs capitalize transition-all duration-200", getSentimentClass(email.sentiment))}>
                        {email.sentiment}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant="outline" className={cn("text-xs transition-all duration-200 hover-scale", getPriorityClass(email.priority))}>
                        {getPriorityIcon(email.priority)}
                        <span className="ml-1 capitalize">{email.priority}</span>
                      </Badge>
                      <span className="text-xs text-muted-foreground">{email.time}</span>
                    </div>
                  </div>

                  {/* Subject */}
                  <h3 className={cn(
                    "font-medium text-sm mb-1 line-clamp-1 transition-all duration-200",
                    email.isUnread && "font-semibold",
                    hoveredEmail === email.id && "text-foreground"
                  )}>
                    {email.subject}
                  </h3>

                  {/* Preview */}
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-2 transition-all duration-200">
                    {email.preview}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs hover-scale">
                        {email.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20 hover-scale">
                        {getWorkflowDisplayName(email.workflow)}
                      </Badge>
                    </div>
                    
                    {hoveredEmail === email.id && (
                      <div className="flex items-center gap-1 animate-fade-in-right">
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs hover-scale">
                          Archive
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 px-2 text-xs hover-scale">
                          Snooze
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};