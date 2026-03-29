import { 
  Mail, 
  Trash2, 
  Archive, 
  Reply, 
  Forward, 
  Flag,
  Tag,
  Move,
  Search,
  Filter,
  MoreHorizontal,
  ChevronDown,
  Settings,
  HelpCircle,
  Home,
  Eye,
  Clock,
  Users,
  Calendar,
  FolderOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface OutlookRibbonProps {
  className?: string;
}

export const OutlookRibbon = ({ className }: OutlookRibbonProps) => {
  return (
    <div className={cn("bg-surface-1 border-b border-border", className)}>
      {/* Tab Bar */}
      <div className="flex items-center px-3 py-1 bg-surface-2 border-b border-border">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="text-xs font-medium text-primary bg-primary/10">
            Home
          </Button>
          <Button variant="ghost" size="sm" className="text-xs font-medium hover:bg-surface-2">
            View
          </Button>
          <Button variant="ghost" size="sm" className="text-xs font-medium hover:bg-surface-2">
            Help
          </Button>
        </div>
      </div>

      {/* Ribbon Toolbar */}
      <div className="flex items-center px-3 py-2 gap-1">
        {/* New Mail Group */}
        <div className="flex flex-col items-center px-2">
          <Button 
            size="sm" 
            className="h-12 w-16 bg-primary hover:bg-primary/90 text-primary-foreground flex flex-col items-center gap-1 p-2"
          >
            <Mail className="h-6 w-6" />
            <span className="text-xs">New mail</span>
          </Button>
        </div>

        <Separator orientation="vertical" className="h-12 mx-1" />

        {/* Delete Group */}
        <div className="flex flex-col px-2">
          <div className="text-xs text-muted-foreground mb-1">Delete</div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Archive className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Separator orientation="vertical" className="h-12 mx-1" />

        {/* Respond Group */}
        <div className="flex flex-col px-2">
          <div className="text-xs text-muted-foreground mb-1">Respond</div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
              <Reply className="h-3 w-3 mr-1" />
              Reply
            </Button>
            <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
              <Forward className="h-3 w-3 mr-1" />
              Forward
            </Button>
          </div>
        </div>

        <Separator orientation="vertical" className="h-12 mx-1" />

        {/* Quick Steps Group */}
        <div className="flex flex-col px-2">
          <div className="text-xs text-muted-foreground mb-1">Quick Steps</div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className="h-8 px-2 text-xs flex items-center">
              <span>Quick steps</span>
              <ChevronDown className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </div>

        <Separator orientation="vertical" className="h-12 mx-1" />

        {/* Move Group */}
        <div className="flex flex-col px-2">
          <div className="text-xs text-muted-foreground mb-1">Move</div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className="h-8 px-2 text-xs flex items-center">
              <Move className="h-3 w-3 mr-1" />
              Move
              <ChevronDown className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </div>

        <Separator orientation="vertical" className="h-12 mx-1" />

        {/* Tags Group */}
        <div className="flex flex-col px-2">
          <div className="text-xs text-muted-foreground mb-1">Tags</div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Flag className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 px-2 text-xs flex items-center">
              Categorize
              <ChevronDown className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </div>

        <Separator orientation="vertical" className="h-12 mx-1" />

        {/* Find Group */}
        <div className="flex flex-col px-2">
          <div className="text-xs text-muted-foreground mb-1">Find</div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
              <Filter className="h-3 w-3 mr-1" />
              Filter Email
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="ml-auto flex items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search"
              className="pl-10 pr-4 h-8 w-80 text-sm bg-background border-border"
            />
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-3 py-1 bg-surface-2 border-t border-border text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span>15 items</span>
          <span>3 unread</span>
          <Button variant="ghost" size="sm" className="h-5 px-2 text-xs">
            Filter Email
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>All up to date</span>
          </div>
          <Separator orientation="vertical" className="h-3" />
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
};