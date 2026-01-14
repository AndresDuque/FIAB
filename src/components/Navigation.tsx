import { Button } from "@/components/ui/button";
import { Trophy, Users, FileText } from "lucide-react";

interface NavigationProps {
  activeTab: 'home' | 'tournament' | 'participants' | 'rules';
  onTabChange: (tab: 'home' | 'tournament' | 'participants' | 'rules') => void;
}

export const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="text-2xl font-bold text-shimmer cursor-pointer"
            onClick={() => onTabChange('home')}
          >
            FIAB
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={activeTab === 'rules' ? 'default' : 'ghost'}
              onClick={() => onTabChange('rules')}
              className="flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              Rules
            </Button>
            <div className="flex gap-2 invisible">
              <Button
                variant={activeTab === 'tournament' ? 'default' : 'ghost'}
                onClick={() => onTabChange('tournament')}
                className="flex items-center gap-2"
              >
                <Trophy className="h-4 w-4" />
                Tournament
              </Button>
              <Button
                variant={activeTab === 'participants' ? 'default' : 'ghost'}
                onClick={() => onTabChange('participants')}
                className="flex items-center gap-2"
              >
                <Users className="h-4 w-4" />
                Participants
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};