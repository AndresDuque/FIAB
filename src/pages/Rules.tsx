import { Trophy, Users, Shuffle, Target, Skull, Swords } from "lucide-react";

export const Rules = () => {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-foreground text-center bg-gradient-primary bg-clip-text text-transparent">
          Tournament Rules
        </h1>

        {/* Tournament Format */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-tournament-gold">
            <Trophy className="h-6 w-6" />
            Tournament Format
          </h2>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              Single-elimination bracket format
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              Random team selected by shuffle. Only one shuffle possible.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">2.</span>
              Lose once and you're out - no second chances
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              Winner advances to the next round until a champion is crowned
            </li>
          </ul>
        </div>

        {/* Participants */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-tournament-silver">
            <Users className="h-6 w-6" />
            Participants
          </h2>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              Minimum 2 participants required to start
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">2.</span>
              Maximum 16 participants allowed
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              No duplicate names permitted
            </li>
          </ul>
        </div>

        {/* Seeding */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-tournament-bronze">
            <Shuffle className="h-6 w-6" />
            Bracket Seeding
          </h2>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              All participants are randomly shuffled.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">2.</span>
              Matchups are assigned based on the random order
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              If participants don't fill all slots, some players receive a bye (automatic advancement)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              You need to use a not recognizable nickname in the tournament
            </li>
          </ul>
        </div>

        {/* Rock Paper Scissors */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-accent">
            <Swords className="h-6 w-6" />
            Pre-Match: Rock Paper Scissors
          </h2>
          <p className="text-muted-foreground">
            Before each match begins, both players must play Rock Paper Scissors. Winner clicks on the match card to reveal the advantage.
          </p>
        </div>

        {/* Penalties */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-destructive">
            <Skull className="h-6 w-6" />
            Loser Penalties
          </h2>
          <p className="text-muted-foreground">
            The loser of each match must complete a randomly assigned penalty which will be presented after the match ends.
          </p>
        </div>

        {/* Match Rules */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-primary">
            <Target className="h-6 w-6" />
            Match Rules
          </h2>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              All matches are played on FIFA
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">2.</span>
              Standard match settings apply
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              No rage-quitting - finish your matches with honor
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">4.</span>
              Disputes are settled by tournament organizers (Andres & Benjamin)
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="text-center text-muted-foreground text-sm pt-4">
          <p>FIAB - Federacion Internacional de Andres y Benjamin</p>
          <p className="text-primary font-semibold mt-2">May the best player win!</p>
          <p className="mt-4 text-xs opacity-50">v{__APP_VERSION__}</p>
        </div>
      </div>
    </div>
  );
};
