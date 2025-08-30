import { useState } from "react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative z-10 bg-card/95 backdrop-blur-lg border-b border-border sticky top-0 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        {/* Top Row - Logo and Mobile Menu */}
        <div className="flex items-center justify-between mb-4">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <img 
              src="https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
              alt="Penguin Empire mascot" 
              className="w-14 h-14 rounded-full penguin-float border-3 border-primary shadow-lg" 
              data-testid="logo-image"
            />
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Penguin Empire
              </h1>
              <p className="text-sm text-muted-foreground font-medium">🏔️ Arctic Gaming Adventure</p>
            </div>
          </div>

          <button 
            className="md:hidden p-3 rounded-xl bg-primary/20 hover:bg-primary/30 transition-colors border border-primary/30"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            <i className="fas fa-bars text-primary text-lg"></i>
          </button>
        </div>

        {/* Prominent Search Bar */}
        <div className="mb-4">
          <div className="relative max-w-2xl mx-auto">
            <div className="relative flex items-center">
              <i className="fas fa-search absolute left-4 text-primary z-10"></i>
              <input 
                type="search" 
                placeholder="🔍 Search for arctic games, categories, or adventures..." 
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-gradient-to-r from-card to-card/80 border-2 border-primary/30 rounded-2xl pl-12 pr-6 py-4 text-lg font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all duration-300 shadow-lg"
                data-testid="search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange("")}
                  className="absolute right-4 text-muted-foreground hover:text-primary transition-colors"
                  data-testid="clear-search"
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center justify-center space-x-8">
          <button 
            onClick={() => scrollToSection('home')}
            className="text-foreground hover:text-primary transition-colors font-semibold text-lg px-4 py-2 rounded-lg hover:bg-primary/10"
            data-testid="nav-home"
          >
            <i className="fas fa-home mr-2"></i>Home
          </button>
          <button 
            onClick={() => scrollToSection('featured')}
            className="text-muted-foreground hover:text-primary transition-colors font-semibold text-lg px-4 py-2 rounded-lg hover:bg-primary/10"
            data-testid="nav-featured"
          >
            <i className="fas fa-crown mr-2"></i>Featured
          </button>
          <button 
            onClick={() => scrollToSection('categories')}
            className="text-muted-foreground hover:text-primary transition-colors font-semibold text-lg px-4 py-2 rounded-lg hover:bg-primary/10"
            data-testid="nav-categories"
          >
            <i className="fas fa-th-large mr-2"></i>Categories
          </button>
          <button 
            onClick={() => scrollToSection('all-games')}
            className="text-muted-foreground hover:text-primary transition-colors font-semibold text-lg px-4 py-2 rounded-lg hover:bg-primary/10"
            data-testid="nav-all-games"
          >
            <i className="fas fa-gamepad mr-2"></i>All Games
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4 bg-gradient-to-r from-card/50 to-primary/5 rounded-xl">
            <nav className="flex flex-col space-y-3 p-4">
              <button 
                onClick={() => {
                  scrollToSection('home');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center text-left text-foreground hover:text-primary transition-colors font-semibold py-3 px-4 rounded-lg hover:bg-primary/10"
                data-testid="mobile-nav-home"
              >
                <i className="fas fa-home mr-3 w-5"></i>Home
              </button>
              <button 
                onClick={() => {
                  scrollToSection('featured');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center text-left text-muted-foreground hover:text-primary transition-colors font-semibold py-3 px-4 rounded-lg hover:bg-primary/10"
                data-testid="mobile-nav-featured"
              >
                <i className="fas fa-crown mr-3 w-5"></i>Featured
              </button>
              <button 
                onClick={() => {
                  scrollToSection('categories');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center text-left text-muted-foreground hover:text-primary transition-colors font-semibold py-3 px-4 rounded-lg hover:bg-primary/10"
                data-testid="mobile-nav-categories"
              >
                <i className="fas fa-th-large mr-3 w-5"></i>Categories
              </button>
              <button 
                onClick={() => {
                  scrollToSection('all-games');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center text-left text-muted-foreground hover:text-primary transition-colors font-semibold py-3 px-4 rounded-lg hover:bg-primary/10"
                data-testid="mobile-nav-all-games"
              >
                <i className="fas fa-gamepad mr-3 w-5"></i>All Games
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
