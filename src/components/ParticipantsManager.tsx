import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Participant {
  id: string;
  name: string;
}

interface ParticipantsManagerProps {
  participants: Participant[];
  onParticipantsChange: (participants: Participant[]) => void;
}

export const ParticipantsManager = ({ participants, onParticipantsChange }: ParticipantsManagerProps) => {
  const [newParticipantName, setNewParticipantName] = useState("");
  const { toast } = useToast();

  const addParticipant = () => {
    if (!newParticipantName.trim()) {
      toast({
        title: "Invalid name",
        description: "Please enter a participant name",
        variant: "destructive"
      });
      return;
    }

    if (participants.length >= 16) {
      toast({
        title: "Maximum reached",
        description: "Tournament is limited to 16 participants",
        variant: "destructive"
      });
      return;
    }

    if (participants.some(p => p.name.toLowerCase() === newParticipantName.toLowerCase())) {
      toast({
        title: "Duplicate name",
        description: "This participant already exists",
        variant: "destructive"
      });
      return;
    }

    const newParticipant: Participant = {
      id: Date.now().toString(),
      name: newParticipantName.trim()
    };

    onParticipantsChange([...participants, newParticipant]);
    setNewParticipantName("");
    
    toast({
      title: "Participant added",
      description: `${newParticipant.name} has been added to the tournament`
    });
  };

  const removeParticipant = (id: string) => {
    const participant = participants.find(p => p.id === id);
    onParticipantsChange(participants.filter(p => p.id !== id));
    
    toast({
      title: "Participant removed",
      description: `${participant?.name} has been removed from the tournament`
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Tournament Participants
        </h1>
        <p className="text-muted-foreground">
          Add 2 to 16 participants for the FIAB tournament
        </p>
      </div>

      {/* Add Participant Section */}
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Participant
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter participant name..."
              value={newParticipantName}
              onChange={(e) => setNewParticipantName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addParticipant()}
              className="flex-1"
            />
            <Button 
              onClick={addParticipant}
              disabled={participants.length >= 16}
              className="bg-gradient-primary hover:opacity-90"
            >
              Add
            </Button>
          </div>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{participants.length} / 16 participants</span>
            <Badge variant={participants.length === 16 ? "destructive" : "secondary"}>
              {16 - participants.length} slots remaining
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Participants List */}
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Current Participants
          </CardTitle>
        </CardHeader>
        <CardContent>
          {participants.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No participants added yet. Add some to get started!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {participants.map((participant) => (
                <div
                  key={participant.id}
                  className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg border border-border/50"
                >
                  <span className="font-medium">{participant.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeParticipant(participant.id)}
                    className="text-destructive hover:text-destructive/80 h-8 w-8 p-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {participants.length >= 2 && (
        <Button 
          onClick={() => window.dispatchEvent(new CustomEvent('startTournament'))}
          className="w-full bg-gradient-primary hover:opacity-90"
          size="lg"
        >
          Start Tournament ({participants.length} participants)
        </Button>
      )}
    </div>
  );
};