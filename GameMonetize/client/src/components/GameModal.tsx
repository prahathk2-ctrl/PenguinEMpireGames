import { useEffect, useState } from "react";

interface GameModalProps {
  game: { title: string; url: string } | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function GameModal({ game, isOpen, onClose }: GameModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen && game) {
      setIsLoading(true);
    }
  }, [isOpen, game]);

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen || !game) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      data-testid="game-modal"
    >
      <div 
        className="bg-card rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-xl font-bold text-foreground" data-testid="game-modal-title">
            {game.title}
          </h3>
          <button 
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground text-xl"
            data-testid="close-modal-button"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="relative bg-black" style={{ aspectRatio: "16/9" }}>
          <iframe 
            src={game.url}
            className="w-full h-full" 
            frameBorder="0" 
            allowFullScreen
            onLoad={handleIframeLoad}
            data-testid="game-iframe"
          />
          {/* Loading State */}
          {isLoading && (
            <div className="absolute inset-0 bg-muted flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 animate-spin">
                  <img 
                    src="https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&h=64" 
                    alt="Loading penguin" 
                    className="w-full h-full rounded-full border-2 border-primary" 
                  />
                </div>
                <p className="text-muted-foreground">Loading your arctic adventure...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
