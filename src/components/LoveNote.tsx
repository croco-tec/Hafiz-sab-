const LoveNote = () => {
  return (
    <section className="py-20 px-4 relative z-10">
      <div className="max-w-lg mx-auto text-center">
        <div className="bg-card border-2 border-primary/20 rounded-2xl p-10 shadow-lg rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
          <p className="text-6xl mb-4">💌</p>
          <h2 className="text-2xl md:text-3xl font-romantic italic text-primary mb-6">
            A Note for Sheeza
          </h2>
          <p className="text-foreground font-body leading-relaxed text-base mb-4">
            I just want you to know how truly grateful I am to have you in my life. 
            You are not just someone I care about — you are someone I deeply respect, 
            admire, and cherish.
          </p>
          <p className="text-foreground font-body leading-relaxed text-base mb-4">
            Your kindness, your smile, your way of understanding me even when I don't 
            say much — all of it means more to me than words can explain.
          </p>
          <p className="text-foreground font-body leading-relaxed text-base mb-6">
            You bring peace to my heart and strength to my days. With you, everything 
            feels lighter, happier, and more meaningful.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LoveNote;
