import FloatingHearts from "@/components/FloatingHearts";
import LoveReasons from "@/components/LoveReasons";
import ComplimentGenerator from "@/components/ComplimentGenerator";
import LoveNote from "@/components/LoveNote";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <FloatingHearts />

      {/* Hero */}
      <header className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <p className="text-6xl md:text-8xl mb-6 animate-pulse-love">💗</p>
        <h1 className="text-4xl md:text-7xl font-romantic italic text-primary mb-4 animate-fade-up">
          Happy Valentine's Day, Sheeza
        </h1>
        <p className="text-lg md:text-2xl text-muted-foreground font-body max-w-md animate-fade-up" style={{ animationDelay: '0.3s' }}>
          Celebrating an extraordinary doctor of nutrition 🌹
        </p>
        <div className="mt-10 animate-fade-up" style={{ animationDelay: '0.6s' }}>
          <a
            href="#reasons"
            className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-body font-bold hover:opacity-90 transition-opacity"
          >
            Scroll for Surprises ↓
          </a>
        </div>
      </header>

      <div id="reasons">
        <LoveReasons />
      </div>

      <ComplimentGenerator />

      <LoveNote />

      {/* Footer */}
      <footer className="relative z-10 py-10 text-center">
        <p className="text-muted-foreground font-body text-sm">
          Made with all my ❤️ just for you
        </p>
        <p className="text-3xl mt-2 animate-pulse-love">💕</p>
      </footer>
    </div>
  );
};

export default Index;
