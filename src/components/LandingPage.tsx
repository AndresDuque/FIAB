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

        {/* Coming Soon Section */}
        <div className="space-y-6 animate-float">
          <div className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Coming Soon
          </div>
          <div className="text-xl md:text-2xl font-semibold text-accent">
            28th February 2026
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="flex justify-center space-x-8 mt-12">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-primary rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          ))}
        </div>

        {/* Subtitle */}
        <div className="max-w-2xl mx-auto mt-8">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Get ready for the ultimate FIFA tournament experience. Eight friends, endless rivalry, one champion.
          </p>
        </div>

        {/* Get Started Button - currently hidden. To make visible, remove the "hidden" class below */}
        <div className="mt-12 hidden">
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