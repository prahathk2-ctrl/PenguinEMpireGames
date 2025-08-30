export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-card to-card/80 border-t-2 border-accent/30 py-16 px-4 relative z-10 overflow-hidden">
      {/* Floating penguin elements */}
      <div className="absolute top-8 left-8 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
          alt="Penguin colony" 
          className="w-16 h-16 rounded-full penguin-float border border-accent/30" 
        />
      </div>
      <div className="absolute bottom-8 right-8 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1518946222227-364f22132616?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
          alt="Sliding penguin" 
          className="w-16 h-16 rounded-full penguin-waddle border border-accent/30" 
        />
      </div>

      <div className="container mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <img 
                src="https://images.unsplash.com/photo-1518946222227-364f22132616?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
                alt="Penguin Empire logo" 
                className="w-16 h-16 rounded-full border-3 border-primary penguin-bounce shadow-lg" 
              />
              <div>
                <h4 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  Penguin Empire
                </h4>
                <p className="text-accent font-semibold">🏔️ Arctic Gaming Kingdom</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-lg text-base leading-relaxed">
              🐧 The coolest destination for HTML5 games! Our arctic kingdom offers the finest collection of browser games, 
              from brain-freezing puzzles to heart-warming adventures. Join millions of penguins in epic gaming fun!
            </p>
            <div className="flex space-x-6">
              <a href="#" className="bg-gradient-to-r from-primary/20 to-accent/20 hover:from-primary/30 hover:to-accent/30 text-accent p-3 rounded-xl transition-all duration-300 transform hover:scale-110" data-testid="social-twitter">
                <i className="fab fa-twitter text-2xl"></i>
              </a>
              <a href="#" className="bg-gradient-to-r from-primary/20 to-accent/20 hover:from-primary/30 hover:to-accent/30 text-accent p-3 rounded-xl transition-all duration-300 transform hover:scale-110" data-testid="social-discord">
                <i className="fab fa-discord text-2xl"></i>
              </a>
              <a href="#" className="bg-gradient-to-r from-primary/20 to-accent/20 hover:from-primary/30 hover:to-accent/30 text-accent p-3 rounded-xl transition-all duration-300 transform hover:scale-110" data-testid="social-youtube">
                <i className="fab fa-youtube text-2xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold text-foreground mb-6 text-lg flex items-center">
              <i className="fas fa-gamepad text-accent mr-2"></i>Game Categories
            </h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#categories" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-puzzle-piece mr-2 w-4"></i>Puzzle Games</a></li>
              <li><a href="#categories" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-fist-raised mr-2 w-4"></i>Action Games</a></li>
              <li><a href="#categories" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-question-circle mr-2 w-4"></i>Quiz Games</a></li>
              <li><a href="#categories" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-car mr-2 w-4"></i>Racing Games</a></li>
              <li><a href="#categories" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-city mr-2 w-4"></i>Simulation</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold text-foreground mb-6 text-lg flex items-center">
              <i className="fas fa-life-ring text-accent mr-2"></i>Support
            </h5>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-question mr-2 w-4"></i>Help Center</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-envelope mr-2 w-4"></i>Contact Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-plus mr-2 w-4"></i>Submit a Game</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-bug mr-2 w-4"></i>Bug Reports</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors flex items-center"><i className="fas fa-shield-alt mr-2 w-4"></i>Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 mt-12 pt-8 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 mb-4">
            <p className="text-muted-foreground font-medium">
              © 2025 Penguin Empire. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span className="flex items-center">
                <i className="fas fa-gamepad text-accent mr-1"></i>
                Games by GameMonetize & GameDistribution
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-2 text-accent">
            <i className="fas fa-snowflake animate-pulse"></i>
            <p className="text-muted-foreground text-sm font-medium">
              Built with 🧊 and 🐧 in the Antarctic
            </p>
            <i className="fas fa-snowflake animate-pulse"></i>
          </div>
        </div>
      </div>
    </footer>
  );
}
