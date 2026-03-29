import { useState } from "react";
import { Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export const Header = ({ currentView, onViewChange }: HeaderProps) => {
  const [searchValue, setSearchValue] = useState('');

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Art Vandalay Wealth Branding */}
        <div className="flex items-center">
          <span className="font-semibold text-lg text-foreground">Art Vandalay Wealth</span>
        </div>

        {/* Centered Search */}
        <div className="flex-1 flex justify-center items-center gap-4 px-8">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search mail and people"
              className="pl-9 w-full"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>
          <Button 
            variant="default"
            className="whitespace-nowrap"
            asChild
          >
            <a 
              href="https://advisoriq.lovable.app/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              TaskManager
            </a>
          </Button>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hover-rotate">
            <Settings className="h-4 w-4" />
          </Button>
          
          <Avatar className="h-8 w-8 hover-lift">
            <AvatarImage src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" />
            <AvatarFallback>AV</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
};