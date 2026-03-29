import { useState } from "react";
import { OutlookFolderTree } from "@/components/Inbox/OutlookFolderTree";
import { OutlookRibbon } from "@/components/Inbox/OutlookRibbon";
import { EmailList } from "@/components/Inbox/EmailList";
import { EmailContent } from "@/components/Inbox/EmailContent";
import { BudgeePanel } from "@/components/Inbox/BudgeePanel";

interface Email {
  id: string;
  subject: string;
  sender: string;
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

export const Inbox = () => {
  const [selectedFolder, setSelectedFolder] = useState('inbox');
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [isEmailExpanded, setIsEmailExpanded] = useState(false);

  const handleEmailSelect = (email: Email) => {
    setSelectedEmail(email);
    setIsEmailExpanded(true);
  };

  const handleBackToList = () => {
    setIsEmailExpanded(false);
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Outlook Ribbon */}
      <OutlookRibbon />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Left Pane - Outlook Folder Tree */}
        <div className="w-64 bg-surface-1">
          <OutlookFolderTree 
            selectedFolder={selectedFolder}
            onFolderSelect={setSelectedFolder}
          />
        </div>

        {/* Middle Pane - Email List or Email Content */}
        <div className="flex-1 bg-background">
          {isEmailExpanded && selectedEmail ? (
            <EmailContent 
              email={selectedEmail}
              onBack={handleBackToList}
            />
          ) : (
            <EmailList 
              selectedEmail={selectedEmail?.id || null}
              onEmailSelect={handleEmailSelect}
              selectedFolder={selectedFolder}
            />
          )}
        </div>

        {/* Right Pane - Email Assistant Panel */}
        <div className="w-80 bg-surface-3 border-l border-border">
          <BudgeePanel selectedEmail={selectedEmail} />
        </div>
      </div>
    </div>
  );
};