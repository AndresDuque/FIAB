import { Button } from "@/components/ui/button";

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage = ({ onGetStarted }: LandingPageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center space-y-8">
        {/* Main FIAB Title */}
        <div className="space-y-4">
          <h1 className="text-8xl md:text-9xl font-black text-shimmer animate-glow-pulse tracking-wider">
            FIAB
          </h1>
          <div className="text-lg md:text-xl text-muted-foreground font-medium">
            Federacion Internacional de Andres y Benjamin
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex justify-center items-center gap-6 text-lg font-semibold animate-float">
          <span className="text-primary">Up to 16 players</span>
          <span className="text-muted-foreground">|</span>
          <span className="text-primary">Single Elimination</span>
          <span className="text-muted-foreground">|</span>
          <span className="text-primary">1 Champion</span>
        </div>

        {/* Subtitle */}
        <div className="max-w-2xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed">
            The most uneven tournament on the planet. Eight friends, endless rivalry, one champion.
          </p>
        </div>

        {/* Get Started Button */}
        <div className="mt-12">
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 shadow-glow"
          >
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};