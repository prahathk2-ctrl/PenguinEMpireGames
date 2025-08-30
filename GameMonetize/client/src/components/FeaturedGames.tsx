import { useQuery } from "@tanstack/react-query";
import type { Game } from "@shared/schema";
import { getCategoryIcon, getCategoryColor } from "@/lib/games";

interface FeaturedGamesProps {
  onPlayGame: (title: string, url: string) => void;
}

export default function FeaturedGames({ onPlayGame }: FeaturedGamesProps) {
  const { data: games = [], isLoading } = useQuery<Game[]>({
    queryKey: ["/api/games/featured"],
  });

  if (isLoading) {
    return (
      <section id="featured" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-foreground mb-4">
              <i className="fas fa-crown text-accent mr-3"></i>
              Emperor's Choice
            </h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-card rounded-xl overflow-hidden animate-pulse">
                <div className="w-full h-48 bg-muted"></div>
                <div className="p-6">
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-6 bg-muted rounded mb-4"></div>
                  <div className="h-16 bg-muted rounded mb-4"></div>
                  <div className="h-10 bg-muted rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="featured" className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            <i className="fas fa-crown text-accent mr-3"></i>
            Emperor's Choice
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base lg:text-lg">
            The finest games handpicked by our royal penguin council. These arctic adventures will keep you entertained for hours!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:gap-8">
          {games.map((game) => (
            <div key={game.id} className="game-card featured-game-glow bg-card rounded-2xl overflow-hidden ice-shimmer">
              <div className="relative overflow-hidden">
                <img 
                  src={game.thumbnailUrl} 
                  alt={`${game.title} game preview`} 
                  className="w-full h-52 object-cover" 
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold flex items-center shadow-lg">
                    <i className="fas fa-crown mr-1"></i>FEATURED
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <div className="flex items-center bg-black/70 text-yellow-400 px-2 py-1 rounded-full backdrop-blur-sm">
                    <i className="fas fa-star text-xs"></i>
                    <span className="text-xs ml-1 font-bold">{game.rating}</span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getCategoryColor(game.category)} border border-current/20`}>
                    <i className={`${getCategoryIcon(game.category)} mr-1`}></i>
                    {game.category}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3 leading-tight">{game.title}</h4>
                <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                  {game.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center"><i className="fas fa-user mr-1 text-primary"></i>Single Player</span>
                    <span className="flex items-center"><i className="fas fa-clock mr-1 text-accent"></i>Unlimited</span>
                  </div>
                  <button 
                    onClick={() => onPlayGame(game.title, game.gameUrl)}
                    className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary/25"
                    data-testid={`play-featured-${game.id}`}
                  >
                    <i className="fas fa-play mr-2"></i>
                    Play Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
