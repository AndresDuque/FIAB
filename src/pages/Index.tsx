import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { LandingPage } from "@/components/LandingPage";
import { TournamentBracket } from "@/components/TournamentBracket";
import { ParticipantsManager } from "@/components/ParticipantsManager";
import { Rules } from "@/pages/Rules";

interface Participant {
  id: string;
  name: string;
}

const Index = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'tournament' | 'participants' | 'rules'>('home');
  const [participants, setParticipants] = useState<Participant[]>([]);

  // Listen for start tournament event
  useState(() => {
    const handleStartTournament = () => {
      setActiveTab('tournament');
    };
    window.addEventListener('startTournament', handleStartTournament);
    return () => window.removeEventListener('startTournament', handleStartTournament);
  });

  const handleGetStarted = () => {
    setActiveTab('participants');
  };

  const handleParticipantsChange = (newParticipants: Participant[]) => {
    setParticipants(newParticipants);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <LandingPage onGetStarted={handleGetStarted} />;
      case 'tournament':
        return <TournamentBracket participants={participants} />;
      case 'participants':
        return (
          <ParticipantsManager 
            participants={participants} 
            onParticipantsChange={handleParticipantsChange} 
          />
        );
      case 'rules':
        return <Rules />;
      default:
        return <LandingPage onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="pt-20">
        {renderContent()}
      </div>
    </div>
  );
};

export default Index;
