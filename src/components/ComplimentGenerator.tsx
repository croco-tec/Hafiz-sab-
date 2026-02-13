import { useState } from "react";

const compliments = [
  "You make the world a better place just by being in it 🌍",
  "Your smile has the power to brighten anyone's day 😊",
  "Thank you for existing — it matters more than you know ✨",
  "You carry grace in everything you do 🌸",
  "The world needs more people like you 💫",
  "Your dedication to helping others is truly inspiring 🌿",
  "You're like a warm cup of coffee — sweet, comforting, and the best part of any day ☕",
];

const ComplimentGenerator = () => {
  const [current, setCurrent] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const generate = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const random = compliments[Math.floor(Math.random() * compliments.length)];
      setCurrent(random);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section className="py-20 px-4 relative z-10">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-romantic italic text-primary mb-4">
          A Kind Word for Sheeza
        </h2>
        <p className="text-muted-foreground mb-8 font-body">
          Because you deserve to hear nice things ✨
        </p>

        <button
          onClick={generate}
          className="
            bg-primary text-primary-foreground 
            px-8 py-4 rounded-full text-lg font-body font-bold
            hover:opacity-90 active:scale-95
            transition-all duration-200
            shadow-lg hover:shadow-xl
            animate-pulse-love
          "
        >
          💖 Click for a Compliment
        </button>

        {current && (
          <div
            className={`
              mt-10 p-8 rounded-2xl bg-card border-2 border-primary/20
              shadow-md transition-all duration-300
              ${isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"}
            `}
          >
            <p className="text-xl font-romantic italic text-foreground leading-relaxed">
              "{current}"
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ComplimentGenerator;
