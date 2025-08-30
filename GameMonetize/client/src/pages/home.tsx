import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import GameCategories from "@/components/GameCategories";
import FeaturedGames from "@/components/FeaturedGames";
import AllGames from "@/components/AllGames";
import GameModal from "@/components/GameModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedGame, setSelectedGame] = useState<{title: string, url: string} | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handlePlayGame = (title: string, url: string) => {
    setSelectedGame({ title, url });
  };

  const handleCloseModal = () => {
    setSelectedGame(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Snowfall Animation Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="snowflake text-2xl" style={{left: '10%', animationDelay: '0s'}}>❄</div>
        <div className="snowflake text-lg" style={{left: '20%', animationDelay: '2s'}}>❅</div>
        <div className="snowflake text-xl" style={{left: '30%', animationDelay: '4s'}}>❄</div>
        <div className="snowflake text-sm" style={{left: '40%', animationDelay: '6s'}}>❅</div>
        <div className="snowflake text-lg" style={{left: '50%', animationDelay: '8s'}}>❄</div>
        <div className="snowflake text-xl" style={{left: '60%', animationDelay: '1s'}}>❅</div>
        <div className="snowflake text-sm" style={{left: '70%', animationDelay: '3s'}}>❄</div>
        <div className="snowflake text-lg" style={{left: '80%', animationDelay: '5s'}}>❅</div>
        <div className="snowflake text-xl" style={{left: '90%', animationDelay: '7s'}}>❄</div>
      </div>

      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <main className="relative z-10">
        <Hero />
        <GameCategories 
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />
        <FeaturedGames onPlayGame={handlePlayGame} />
        <AllGames 
          onPlayGame={handlePlayGame}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
        />
      </main>

      <Footer />

      <GameModal 
        game={selectedGame}
        isOpen={!!selectedGame}
        onClose={handleCloseModal}
      />
    </div>
  );
}
