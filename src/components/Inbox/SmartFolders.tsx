import { useState } from "react";
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  Info, 
  Calendar,
  DollarSign,
  Filter,
  Inbox
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Folder {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
  description: string;
  color: string;
}

const smartFolders: Folder[] = [
  {
    id: 'inbox',
    name: 'Inbox',
    icon: <Inbox className="h-4 w-4" />,
    count: 15,
    description: 'All emails in your inbox',
    color: 'text-foreground'
  },
  {
    id: 'urgent',
    name: 'Urgent',
    icon: <AlertTriangle className="h-4 w-4" />,
    count: 2,
    description: 'Time-sensitive requests requiring immediate attention',
    color: 'text-urgent'
  },
  {
    id: 'high-aum',
    name: 'High AUM',
    icon: <DollarSign className="h-4 w-4" />,
    count: 7,
    description: 'Clients with assets over $1M',
    color: 'text-high-priority'
  },
  {
    id: 'tasks-started',
    name: 'Tasks Started',
    icon: <Clock className="h-4 w-4" />,
    count: 8,
    description: 'Emails with active Email Assistant workflows',
    color: 'text-medium-priority'
  },
  {
    id: 'fyi',
    name: 'FYI',
    icon: <Info className="h-4 w-4" />,
    count: 3,
    description: 'Informational emails that require no action',
    color: 'text-muted-foreground'
  },
  {
    id: 'deferred',
    name: 'Deferred',
    icon: <Calendar className="h-4 w-4" />,
    count: 3,
    description: 'Snoozed emails scheduled for later review',
    color: 'text-low-priority'
  }
];

interface SmartFoldersProps {
  selectedFolder: string;
  onFolderSelect: (folderId: string) => void;
}

export const SmartFolders = ({ selectedFolder, onFolderSelect }: SmartFoldersProps) => {
  const [hoveredFolder, setHoveredFolder] = useState<string | null>(null);

  return (
    <div className="h-full overflow-y-auto bg-surface-1">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
            Smart Folders
          </h2>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <Filter className="h-3 w-3" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          AI-powered email organization
        </p>
      </div>

      {/* Folders */}
      <div className="p-2 space-y-1">
        {smartFolders.map((folder) => (
          <Card
            key={folder.id}
            className={cn(
              "p-3 cursor-pointer transition-all duration-200 border-0",
              "hover:bg-surface-2 hover:shadow-sm hover-lift",
              selectedFolder === folder.id 
                ? "bg-primary/10 border-l-2 border-l-primary shadow-sm" 
                : "bg-transparent hover:bg-surface-2"
            )}
            onClick={() => onFolderSelect(folder.id)}
            onMouseEnter={() => setHoveredFolder(folder.id)}
            onMouseLeave={() => setHoveredFolder(null)}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={cn("shrink-0", folder.color)}>
                  {folder.icon}
                </div>
                <span className={cn(
                  "font-medium text-sm",
                  selectedFolder === folder.id && "text-primary"
                )}>
                  {folder.name}
                </span>
              </div>
              
              {folder.count > 0 && (
                <Badge 
                  variant={selectedFolder === folder.id ? "default" : "secondary"}
                  className="h-5 px-2 text-xs font-medium"
                >
                  {folder.count}
                </Badge>
              )}
            </div>
            
            {(hoveredFolder === folder.id || selectedFolder === folder.id) && (
              <p className="text-xs text-muted-foreground animate-fade-in">
                {folder.description}
              </p>
            )}
          </Card>
        ))}
      </div>

    </div>
  );
};