const LoveNote = () => {
  return (
    <section className="py-20 px-4 relative z-10">
      <div className="max-w-lg mx-auto text-center">
        <div className="bg-card border-2 border-primary/20 rounded-2xl p-10 shadow-lg rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
          <p className="text-6xl mb-4">💌</p>
          <h2 className="text-2xl md:text-3xl font-romantic italic text-primary mb-6">
            Happy Valentine’s Day, my love ❤️
          </h2>
          <p className="text-foreground font-body leading-relaxed text-base mb-4">
            You don’t just make my day better… you make my whole life brighter. Before you, everything felt kinda black and white — and then you walked in and turned it into color.
          </p>
          <p className="text-foreground font-body leading-relaxed text-base mb-4">
            Your smile fixes my mood. Your voice is my favorite sound. And somehow, just knowing you’re mine makes everything feel right
          </p>
          <p className="text-foreground font-body leading-relaxed text-base mb-6">
          I don’t just want you for today. I want you for all my tomorrows.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LoveNote;
