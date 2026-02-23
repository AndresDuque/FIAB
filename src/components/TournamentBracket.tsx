import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, Medal, Award, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface Participant {
  id: string;
  name: string;
}

interface Match {
  id: string;
  player1?: Participant;
  player2?: Participant;
  winner?: Participant;
  roundIndex: number;
}

interface TournamentBracketProps {
  participants: Participant[];
}

const PENALTIES = [
  "Loser of Rock-Paper-Scissor (bo1) with Javi must drink a magic shot.",
  "You must play warmer-hands with Benjamin.",
  "You must play Ninja with Sepand.",
  "Twint request of 10CHF to a friend choosen by Andres.",
  "You must drink the MAGIG shot.",
  "You must eat chicken from Wuhan.",
  "You must do 15 bulgarian squads on your left leg while playing warmer-hands with Pablo."
];

const ADVANTAGES = [
  "You can choose your opponent's team.",
  "You can modifye your oppoent's team lineup.",
  "In the first half, all the corners of your opponent must be given to you.",
  "In the second half, the last 15 minutes you can choose who plays instead of your opponent."
];

const ROUND_NAMES = ["Round of 16", "Quarter Finals", "Semi Finals", "Final"];

// Fisher-Yates shuffle algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const TournamentBracket = ({ participants }: TournamentBracketProps) => {
  const [rounds, setRounds] = useState<Match[][]>([]);
  
  const [penaltyDialog, setPenaltyDialog] = useState<{
    isOpen: boolean;
    penalty: string;
    loser: string;
  }>({
    isOpen: false,
    penalty: "",
    loser: ""
  });

  const [advantageDialog, setAdvantageDialog] = useState<{
    isOpen: boolean;
    advantage: string;
  }>({
    isOpen: false,
    advantage: ""
  });

  // Initialize bracket based on number of participants
  useEffect(() => {
    if (participants.length < 2) return;

    // Shuffle participants randomly
    const shuffledParticipants = shuffleArray(participants);

    const numParticipants = shuffledParticipants.length;
    // Find next power of 2
    const nextPowerOf2 = Math.pow(2, Math.ceil(Math.log2(numParticipants)));
    const numByes = nextPowerOf2 - numParticipants;
    
    // Calculate number of rounds needed
    const totalRounds = Math.log2(nextPowerOf2);
    const initialRounds: Match[][] = [];
    
    // First round setup
    const firstRoundMatches: Match[] = [];
    let participantIndex = 0;
    
    for (let i = 0; i < nextPowerOf2 / 2; i++) {
      const match: Match = {
        id: `r0-m${i}`,
        roundIndex: 0
      };
      
      // Assign participants, leaving some matches empty for byes
      if (participantIndex < numParticipants) {
        match.player1 = shuffledParticipants[participantIndex++];
      }
      if (participantIndex < numParticipants) {
        match.player2 = shuffledParticipants[participantIndex++];
      }
      
      // If only one player, they auto-advance (bye)
      if (match.player1 && !match.player2) {
        match.winner = match.player1;
      }
      
      firstRoundMatches.push(match);
    }
    
    initialRounds.push(firstRoundMatches);
    
    // Create subsequent rounds
    for (let round = 1; round < totalRounds; round++) {
      const roundMatches: Match[] = [];
      const prevRoundSize = initialRounds[round - 1].length;
      
      for (let i = 0; i < prevRoundSize / 2; i++) {
        roundMatches.push({
          id: `r${round}-m${i}`,
          roundIndex: round
        });
      }
      
      initialRounds.push(roundMatches);
    }
    
    setRounds(initialRounds);
  }, [participants]);

  const showAdvantage = () => {
    const randomAdvantage = ADVANTAGES[Math.floor(Math.random() * ADVANTAGES.length)];
    setAdvantageDialog({
      isOpen: true,
      advantage: randomAdvantage
    });
  };

  const selectWinner = (matchId: string, winner: Participant, loser: Participant) => {
    const randomPenalty = PENALTIES[Math.floor(Math.random() * PENALTIES.length)];
    setPenaltyDialog({
      isOpen: true,
      penalty: randomPenalty,
      loser: loser.name
    });

    const [roundStr, matchStr] = matchId.split('-');
    const roundIndex = parseInt(roundStr.substring(1));
    const matchIndex = parseInt(matchStr.substring(1));

    const updatedRounds = [...rounds];
    
    // Update current match with winner
    updatedRounds[roundIndex] = updatedRounds[roundIndex].map(match =>
      match.id === matchId ? { ...match, winner } : match
    );

    // Propagate winner to next round
    if (roundIndex < rounds.length - 1) {
      const nextRoundIndex = roundIndex + 1;
      const nextMatchIndex = Math.floor(matchIndex / 2);
      const isFirstPlayer = matchIndex % 2 === 0;

      updatedRounds[nextRoundIndex] = updatedRounds[nextRoundIndex].map((match, idx) => {
        if (idx === nextMatchIndex) {
          return {
            ...match,
            [isFirstPlayer ? 'player1' : 'player2']: winner
          };
        }
        return match;
      });
    }

    setRounds(updatedRounds);
  };

  const MatchCard = ({ match, title }: { match: Match; title: string }) => (
    <Card 
      className="bg-gradient-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
      onClick={(e) => {
        // Only show advantage if clicking the card itself, not the player buttons
        if ((e.target as HTMLElement).closest('.player-button')) return;
        if (match.player1 && match.player2 && !match.winner) {
          showAdvantage();
        }
      }}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-center text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div 
            className={`player-button flex items-center justify-between p-2 bg-secondary/30 rounded border cursor-pointer hover:bg-secondary/50 transition-colors ${
              match.winner?.id === match.player1?.id ? 'border-primary' : ''
            }`}
            onClick={(e) => {
              e.stopPropagation();
              if (match.player1 && match.player2 && !match.winner) {
                selectWinner(match.id, match.player1, match.player2);
              }
            }}
          >
            <span className="font-medium">
              {match.player1?.name || 'TBD'}
            </span>
            {match.winner?.id === match.player1?.id && (
              <Badge variant="default" className="bg-primary">W</Badge>
            )}
          </div>
          <div className="text-center text-xs text-muted-foreground">VS</div>
          <div 
            className={`player-button flex items-center justify-between p-2 bg-secondary/30 rounded border cursor-pointer hover:bg-secondary/50 transition-colors ${
              match.winner?.id === match.player2?.id ? 'border-primary' : ''
            }`}
            onClick={(e) => {
              e.stopPropagation();
              if (match.player1 && match.player2 && !match.winner) {
                selectWinner(match.id, match.player2, match.player1);
              }
            }}
          >
            <span className="font-medium">
              {match.player2?.name || 'TBD'}
            </span>
            {match.winner?.id === match.player2?.id && (
              <Badge variant="default" className="bg-primary">W</Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Tournament Bracket
        </h1>
        <p className="text-muted-foreground">
          FIAB Tournament - {participants.length} Participants
        </p>
      </div>

      {participants.length < 2 ? (
        <Card className="bg-gradient-card border-border">
          <CardContent className="text-center py-12">
            <Trophy className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Tournament Not Ready</h3>
            <p className="text-muted-foreground mb-4">
              Add at least 2 participants to start the tournament
            </p>
            <Badge variant="secondary">
              {participants.length} / 16 participants
            </Badge>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-12">
          {rounds.map((round, roundIndex) => {
            const RoundIcon = roundIndex === rounds.length - 1 ? Trophy : 
                             roundIndex === rounds.length - 2 ? Medal : 
                             roundIndex === rounds.length - 3 ? Award : Users;
            const roundNames = ["Round of 16", "Quarter Finals", "Semi Finals", "Final"];
            const offset = 4 - rounds.length;
            const roundName = roundNames[roundIndex + offset] || `Round ${roundIndex + 1}`;
            const isFinal = roundIndex === rounds.length - 1;
            
            return (
              <div key={roundIndex} className="space-y-6">
                <div className="text-center">
                  <h2 className={`text-2xl font-bold flex items-center justify-center gap-2 ${
                    isFinal ? 'text-tournament-gold' : 
                    roundIndex === rounds.length - 2 ? 'text-tournament-silver' : 
                    'text-accent'
                  }`}>
                    <RoundIcon className="h-6 w-6" />
                    {roundName}
                  </h2>
                </div>
                <div className={`grid gap-4 ${
                  isFinal ? 'grid-cols-1 max-w-md mx-auto' :
                  round.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto' :
                  round.length === 4 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' :
                  'grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8'
                }`}>
                  {round.map((match, matchIndex) => (
                    <MatchCard 
                      key={match.id} 
                      match={match} 
                      title={isFinal ? 'FINAL' : `Match ${matchIndex + 1}`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
          
          {rounds.length > 0 && rounds[rounds.length - 1][0].winner && (
            <div className="text-center space-y-4 pt-8">
              <div className="inline-block p-8 bg-gradient-card border-2 border-tournament-gold rounded-lg">
                <Trophy className="h-16 w-16 mx-auto text-tournament-gold mb-4 animate-bounce" />
                <h2 className="text-3xl font-bold text-tournament-gold mb-2">
                  Tournament Champion
                </h2>
                <p className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  {rounds[rounds.length - 1][0].winner?.name}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      <Dialog open={penaltyDialog.isOpen} onOpenChange={(open) => !open && setPenaltyDialog({ ...penaltyDialog, isOpen: false })}>
        <DialogContent className="bg-gradient-card border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center text-destructive">
              Penalty Time! 🎯
            </DialogTitle>
            <DialogDescription className="text-center space-y-4 pt-4">
              <p className="text-lg font-semibold text-foreground">
                {penaltyDialog.loser} lost the match!
              </p>
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
                <p className="text-xl font-bold text-destructive">
                  {penaltyDialog.penalty}
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              onClick={() => setPenaltyDialog({ ...penaltyDialog, isOpen: false })}
              className="w-full bg-gradient-primary hover:opacity-90"
            >
              Confirm Penalty
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={advantageDialog.isOpen} onOpenChange={(open) => !open && setAdvantageDialog({ ...advantageDialog, isOpen: false })}>
        <DialogContent className="bg-gradient-card border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center text-primary">
              Rock Paper Scissors Advantage! ✊✋✌️
            </DialogTitle>
            <DialogDescription className="text-center space-y-4 pt-4">
              <p className="text-lg font-semibold text-foreground">
                The winner gets an advantage:
              </p>
              <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                <p className="text-xl font-bold text-primary">
                  {advantageDialog.advantage}
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              onClick={() => setAdvantageDialog({ ...advantageDialog, isOpen: false })}
              className="w-full bg-gradient-primary hover:opacity-90"
            >
              Got it!
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};