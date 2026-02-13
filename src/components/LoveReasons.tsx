import { useState } from "react";

const reasons = [
  { emoji: "😊", text: "You make everyone around you smile effortlessly" },
  { emoji: "🌿", text: "Your passion for nutrition changes lives every day" },
  { emoji: "✨", text: "Thank you for coming into this world and making it better" },
  { emoji: "☕", text: "Even small moments feel special because of you" },
  { emoji: "🌸", text: "Your kindness speaks louder than words ever could" },
  { emoji: "💫", text: "The way you care for others is truly remarkable" },
];

const LoveReasons = () => {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const toggleReveal = (index: number) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section className="py-20 px-4 relative z-10">
      <h2 className="text-3xl md:text-5xl font-romantic italic text-center text-primary mb-4">
        Things That Make You Special
      </h2>
      <p className="text-center text-muted-foreground mb-12 font-body">
        Tap each card to reveal ✨
      </p>
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reasons.map((reason, i) => {
          const isRevealed = revealed.has(i);
          return (
            <button
              key={i}
              onClick={() => toggleReveal(i)}
              className={`
                group relative rounded-2xl p-6 min-h-[140px] 
                flex items-center justify-center text-center
                transition-all duration-500 cursor-pointer
                border-2 border-border hover:border-primary/40
                ${isRevealed
                  ? "bg-secondary shadow-lg"
                  : "bg-card hover:bg-secondary/50"
                }
              `}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {isRevealed ? (
                <div className="animate-fade-up">
                  <span className="text-3xl mb-2 block">{reason.emoji}</span>
                  <p className="text-foreground font-body text-sm leading-relaxed">
                    {reason.text}
                  </p>
                </div>
              ) : (
                <div className="animate-pulse-love">
                  <span className="text-5xl">💌</span>
                  <p className="text-xs text-muted-foreground mt-2">tap me!</p>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default LoveReasons;
