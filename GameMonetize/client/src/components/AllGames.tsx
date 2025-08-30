import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import type { Game } from "@shared/schema";
import { getCategoryIcon, getCategoryColor } from "@/lib/games";

interface AllGamesProps {
  onPlayGame: (title: string, url: string) => void;
  searchQuery: string;
  selectedCategory: string | null;
}

export default function AllGames({ onPlayGame, searchQuery, selectedCategory }: AllGamesProps) {
  const [sortOption, setSortOption] = useState("popularity");
  const [viewMode, setViewMode] = useState("grid");

  const { data: allGames = [], isLoading } = useQuery<Game[]>({
    queryKey: ["/api/games"],
  });

  const filteredAndSortedGames = useMemo(() => {
    let filtered = allGames;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(game => 
        game.title.toLowerCase().includes(query) ||
        game.description.toLowerCase().includes(query) ||
        game.category.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(game => 
        game.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Sort games
    switch (sortOption) {
      case "name":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "rating":
        filtered.sort((a, b) => parseFloat(b.rating || "0") - parseFloat(a.rating || "0"));
        break;
      case "date":
        filtered.sort((a, b) => 
          new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        break;
      default: // popularity
        filtered.sort((a, b) => parseFloat(b.rating || "0") - parseFloat(a.rating || "0"));
    }

    return filtered;
  }, [allGames, searchQuery, selectedCategory, sortOption]);

  if (isLoading) {
    return (
      <section id="all-games" className="py-16 px-4 bg-background">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-foreground mb-8">
            <i className="fas fa-igloo text-accent mr-3"></i>
            Complete Game Library
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="bg-card rounded-xl overflow-hidden animate-pulse">
                <div className="w-full h-32 bg-muted"></div>
                <div className="p-4">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-6 bg-muted rounded mb-3"></div>
                  <div className="h-12 bg-muted rounded mb-3"></div>
                  <div className="h-8 bg-muted rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="all-games" className="py-16 px-4 bg-background relative overflow-hidden">
      {/* Floating penguin decoration */}
      <div className="absolute top-10 right-10 opacity-20 hidden lg:block">
        <img 
          src="https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
          alt="Emperor penguin watching games" 
          className="w-20 h-20 rounded-full penguin-float border border-accent/30" 
        />
      </div>
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10 bg-card/50 rounded-2xl p-6 border border-border/50">
          <div className="mb-4 lg:mb-0">
            <h3 className="text-4xl font-bold text-foreground mb-3 flex items-center">
              <i className="fas fa-igloo text-accent mr-4 text-5xl"></i>
              Complete Game Library
            </h3>
            <div className="flex items-center space-x-4">
              <p className="text-muted-foreground text-lg font-medium">
                🎮 {filteredAndSortedGames.length} games available
              </p>
              {selectedCategory && (
                <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold border border-primary/30">
                  {selectedCategory}
                </span>
              )}
              {searchQuery && (
                <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-semibold border border-accent/30">
                  "{searchQuery}"
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
            <select 
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="w-full lg:w-auto bg-input border-2 border-border rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all min-w-[200px]"
              data-testid="sort-select"
            >
              <option value="popularity">🌟 Sort by Popularity</option>
              <option value="name">🔤 Sort by Name</option>
              <option value="date">📅 Sort by Date Added</option>
              <option value="rating">⭐ Sort by Rating</option>
            </select>
            <div className="flex bg-muted rounded-xl p-1 border border-border w-full lg:w-auto">
              <button 
                onClick={() => setViewMode("grid")}
                className={`flex-1 lg:flex-none px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  viewMode === "grid" 
                    ? "bg-accent text-accent-foreground shadow-lg" 
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/20"
                }`}
                data-testid="view-grid"
              >
                <i className="fas fa-th mr-2"></i>Grid
              </button>
              <button 
                onClick={() => setViewMode("list")}
                className={`flex-1 lg:flex-none px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  viewMode === "list" 
                    ? "bg-accent text-accent-foreground shadow-lg" 
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/20"
                }`}
                data-testid="view-list"
              >
                <i className="fas fa-list mr-2"></i>List
              </button>
            </div>
          </div>
        </div>

        {filteredAndSortedGames.length === 0 ? (
          <div className="text-center py-16">
            <i className="fas fa-search text-6xl text-muted-foreground mb-4"></i>
            <h4 className="text-xl font-bold text-foreground mb-2">No games found</h4>
            <p className="text-muted-foreground">
              {searchQuery 
                ? `No games match your search "${searchQuery}"`
                : selectedCategory 
                  ? `No games available in ${selectedCategory} category`
                  : "No games available"
              }
            </p>
          </div>
        ) : (
          <div className={viewMode === "grid" 
            ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
            : "space-y-4"
          }>
            {filteredAndSortedGames.map((game) => (
              <div 
                key={game.id} 
                className={viewMode === "grid" 
                  ? "game-card bg-card rounded-2xl overflow-hidden" 
                  : "game-card bg-card rounded-2xl overflow-hidden flex"
                }
              >
                <div className={viewMode === "grid" ? "relative overflow-hidden" : "relative overflow-hidden flex-shrink-0"}>
                  <img 
                    src={game.thumbnailUrl} 
                    alt={`${game.title} game preview`} 
                    className={viewMode === "grid" 
                      ? "w-full h-36 object-cover" 
                      : "w-36 h-36 object-cover"
                    }
                  />
                  <div className="absolute top-2 right-2">
                    <div className="flex items-center bg-black/70 text-yellow-400 px-2 py-1 rounded-full backdrop-blur-sm">
                      <i className="fas fa-star text-xs"></i>
                      <span className="text-xs ml-1 font-bold">{game.rating}</span>
                    </div>
                  </div>
                </div>
                <div className={viewMode === "grid" ? "p-5" : "p-5 flex-1"}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getCategoryColor(game.category)} border border-current/20`}>
                      <i className={`${getCategoryIcon(game.category)} mr-1`}></i>
                      {game.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-foreground mb-2 text-base leading-tight">{game.title}</h4>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-2">
                    {game.description}
                  </p>
                  <button 
                    onClick={() => onPlayGame(game.title, game.gameUrl)}
                    className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-bold py-3 rounded-xl text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-lg"
                    data-testid={`play-game-${game.id}`}
                  >
                    <i className="fas fa-play mr-2"></i>Play Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
