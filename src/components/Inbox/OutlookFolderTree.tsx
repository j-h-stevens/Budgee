import { useState } from "react";
import { 
  Inbox, 
  Edit3, 
  Send, 
  Trash2, 
  Archive, 
  AlertTriangle,
  Star,
  ChevronDown,
  ChevronRight,
  Mail,
  FolderClosed,
  Calendar,
  Users,
  Settings,
  MoreHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Folder {
  id: string;
  name: string;
  icon: React.ReactNode;
  count?: number;
  isExpandable?: boolean;
  isExpanded?: boolean;
  children?: Folder[];
  level: number;
}

const outlookFolders: Folder[] = [
  {
    id: 'favorites',
    name: 'Favorites',
    icon: <Star className="h-4 w-4" />,
    isExpandable: true,
    isExpanded: true,
    level: 0,
    children: [
      {
        id: 'inbox-fav',
        name: 'Inbox',
        icon: <Inbox className="h-4 w-4" />,
        count: 15,
        level: 1
      }
    ]
  },
  {
    id: 'account',
    name: 'ArtVandalay@wealth.com',
    icon: <Mail className="h-4 w-4" />,
    isExpandable: true,
    isExpanded: true,
    level: 0,
    children: [
      {
        id: 'inbox',
        name: 'Inbox',
        icon: <Inbox className="h-4 w-4" />,
        count: 15,
        level: 1
      },
      {
        id: 'drafts',
        name: 'Drafts',
        icon: <Edit3 className="h-4 w-4" />,
        count: 3,
        level: 1
      },
      {
        id: 'sent',
        name: 'Sent Items',
        icon: <Send className="h-4 w-4" />,
        level: 1
      },
      {
        id: 'deleted',
        name: 'Deleted Items',
        icon: <Trash2 className="h-4 w-4" />,
        count: 8,
        level: 1
      },
      {
        id: 'archive',
        name: 'Archive',
        icon: <Archive className="h-4 w-4" />,
        level: 1
      },
      {
        id: 'junk',
        name: 'Junk Email',
        icon: <AlertTriangle className="h-4 w-4" />,
        count: 2,
        level: 1
      }
    ]
  },
  {
    id: 'search-folders',
    name: 'Search Folders',
    icon: <FolderClosed className="h-4 w-4" />,
    isExpandable: true,
    isExpanded: false,
    level: 0,
    children: [
      {
        id: 'urgent',
        name: 'Urgent',
        icon: <AlertTriangle className="h-4 w-4" />,
        count: 2,
        level: 1
      },
      {
        id: 'high-aum',
        name: 'High AUM Clients',
        icon: <Users className="h-4 w-4" />,
        count: 7,
        level: 1
      },
      {
        id: 'tasks-started',
        name: 'Tasks Started',
        icon: <Settings className="h-4 w-4" />,
        count: 8,
        level: 1
      }
    ]
  }
];

interface OutlookFolderTreeProps {
  selectedFolder: string;
  onFolderSelect: (folderId: string) => void;
}

export const OutlookFolderTree = ({ selectedFolder, onFolderSelect }: OutlookFolderTreeProps) => {
  const [expandedFolders, setExpandedFolders] = useState<string[]>(['favorites', 'account']);

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => 
      prev.includes(folderId) 
        ? prev.filter(id => id !== folderId)
        : [...prev, folderId]
    );
  };

  const renderFolder = (folder: Folder) => {
    const isExpanded = expandedFolders.includes(folder.id);
    const isSelected = selectedFolder === folder.id || 
                       (folder.children && folder.children.some(child => child.id === selectedFolder));

    return (
      <div key={folder.id}>
        <div
          className={cn(
            "flex items-center px-2 py-1 text-sm cursor-pointer group relative",
            "hover:bg-surface-2 transition-colors duration-150",
            (selectedFolder === folder.id || (folder.id === 'inbox-fav' && selectedFolder === 'inbox')) && "bg-primary/10 text-primary font-medium",
            folder.level === 0 && "font-medium text-xs text-muted-foreground uppercase tracking-wide mt-2 mb-1",
            folder.level === 1 && "pl-6"
          )}
          style={{ paddingLeft: `${8 + folder.level * 16}px` }}
          onClick={() => {
            if (folder.isExpandable) {
              toggleFolder(folder.id);
            } else {
              // Map folder IDs to match EmailList filtering expectations
              const folderIdMap: Record<string, string> = {
                'inbox-fav': 'inbox',
                'inbox': 'inbox',
                'drafts': 'inbox', // Show inbox for now
                'sent': 'inbox',
                'deleted': 'inbox',
                'archive': 'inbox',
                'junk': 'inbox',
                'urgent': 'urgent',
                'high-aum': 'high-aum', 
                'tasks-started': 'tasks-started'
              };
              onFolderSelect(folderIdMap[folder.id] || folder.id);
            }
          }}
        >
          {folder.isExpandable && (
            <div className="w-4 h-4 flex items-center justify-center mr-1">
              {isExpanded ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </div>
          )}
          
          <div className={cn(
            "flex items-center flex-1 min-w-0",
            !folder.isExpandable && "ml-5"
          )}>
            <div className={cn(
              "shrink-0 mr-2",
              folder.level === 0 ? "text-muted-foreground" : "text-foreground"
            )}>
              {folder.icon}
            </div>
            
            <span className={cn(
              "truncate flex-1",
              folder.level === 0 && "text-muted-foreground"
            )}>
              {folder.name}
            </span>
            
            {folder.count !== undefined && folder.count > 0 && (
              <span className={cn(
                "text-xs px-1.5 py-0.5 rounded bg-surface-3 text-muted-foreground ml-auto shrink-0",
                isSelected && "bg-primary/20 text-primary"
              )}>
                {folder.count}
              </span>
            )}
          </div>

          {folder.level === 1 && (
            <Button
              variant="ghost"
              size="icon"
              className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity ml-1"
            >
              <MoreHorizontal className="h-3 w-3" />
            </Button>
          )}
        </div>

        {folder.children && isExpanded && (
          <div>
            {folder.children.map(renderFolder)}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full bg-surface-1 border-r border-border overflow-y-auto">
      <div className="p-2">
        {outlookFolders.map(renderFolder)}
      </div>
    </div>
  );
};