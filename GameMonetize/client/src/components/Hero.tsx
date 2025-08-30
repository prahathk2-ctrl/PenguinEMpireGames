export default function Hero() {
  const scrollToGames = () => {
    const element = document.getElementById('all-games');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showFeatured = () => {
    const element = document.getElementById('featured');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="aurora-bg py-20 px-4 relative overflow-hidden">
      <div className="container mx-auto text-center relative z-10">
        {/* Main Penguin Mascot */}
        <img 
          src="https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
          alt="Emperor penguin mascot" 
          className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-white/30 penguin-float" 
          data-testid="hero-mascot"
        />
        
        <h2 className="text-6xl md:text-8xl font-bold text-white mb-6 drop-shadow-2xl leading-tight">
          Welcome to the
          <span className="block bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
            Penguin Empire
          </span>
        </h2>
        <p className="text-2xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
          🏔️ Dive into the coolest collection of HTML5 games in the Antarctic! 
          From brain-freezing puzzles to ice-breaking adventures, your arctic gaming journey awaits! 🐧
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            onClick={scrollToGames}
            className="bg-gradient-to-r from-white to-blue-50 text-primary font-bold px-10 py-4 rounded-2xl hover:from-blue-50 hover:to-white transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-white/20 text-lg"
            data-testid="button-start-playing"
          >
            <i className="fas fa-gamepad mr-3 text-xl"></i>
            Start Playing Now
          </button>
          <button 
            onClick={showFeatured}
            className="border-3 border-white text-white font-bold px-10 py-4 rounded-2xl hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 backdrop-blur-sm text-lg shadow-2xl"
            data-testid="button-featured-games"
          >
            <i className="fas fa-crown mr-3 text-xl"></i>
            Featured Games
          </button>
        </div>
      </div>
      
      {/* Enhanced Floating Penguins */}
      <div className="absolute top-20 left-10 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1518946222227-364f22132616?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
          alt="Sliding penguin" 
          className="w-24 h-24 rounded-full penguin-waddle border-2 border-white/20 shadow-lg" 
        />
      </div>
      <div className="absolute bottom-20 right-10 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
          alt="Penguin group" 
          className="w-24 h-24 rounded-full penguin-bounce border-2 border-white/20 shadow-lg" 
        />
      </div>
      <div className="absolute top-1/2 left-5 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
          alt="Emperor penguin" 
          className="w-16 h-16 rounded-full penguin-float border border-white/20" 
        />
      </div>
      <div className="absolute top-1/3 right-5 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1518946222227-364f22132616?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
          alt="Penguin sliding" 
          className="w-16 h-16 rounded-full penguin-waddle border border-white/20" 
        />
      </div>
    </section>
  );
}
