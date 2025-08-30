import type { Game } from "@shared/schema";

export const GAME_CATEGORIES = [
  { id: "puzzle", name: "Puzzle", icon: "fas fa-puzzle-piece" },
  { id: "action", name: "Action", icon: "fas fa-crosshairs" },
  { id: "adventure", name: "Adventure", icon: "fas fa-mountain" },
  { id: "simulation", name: "Simulation", icon: "fas fa-cogs" },
  { id: "quiz", name: "Quiz", icon: "fas fa-brain" },
  { id: "arcade", name: "Arcade", icon: "fas fa-gamepad" },
  { id: "strategy", name: "Strategy", icon: "fas fa-chess" },
  { id: "card", name: "Card", icon: "fas fa-heart" },
  { id: "multiplayer", name: "Multiplayer", icon: "fas fa-users" },
  { id: "cooking", name: "Cooking", icon: "fas fa-utensils" },
];

export const getCategoryIcon = (category: string): string => {
  const categoryData = GAME_CATEGORIES.find(
    cat => cat.name.toLowerCase() === category.toLowerCase()
  );
  return categoryData?.icon || "fas fa-gamepad";
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    puzzle: "bg-accent/20 text-accent",
    action: "bg-destructive/20 text-destructive",
    adventure: "bg-primary/20 text-primary",
    simulation: "bg-secondary/20 text-secondary",
    quiz: "bg-accent/20 text-accent",
    arcade: "bg-primary/20 text-primary",
    strategy: "bg-chart-4/20 text-chart-4",
    card: "bg-chart-5/20 text-chart-5",
    multiplayer: "bg-chart-3/20 text-chart-3",
    cooking: "bg-chart-2/20 text-chart-2",
  };
  return colors[category.toLowerCase()] || "bg-muted/20 text-muted-foreground";
};
