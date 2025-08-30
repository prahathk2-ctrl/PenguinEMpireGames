import { GAME_CATEGORIES } from "@/lib/games";

interface GameCategoriesProps {
  selectedCategory: string | null;
  onCategorySelect: (category: string | null) => void;
}

export default function GameCategories({ selectedCategory, onCategorySelect }: GameCategoriesProps) {
  return (
    <section id="categories" className="py-12 px-4 bg-card/50">
      <div className="container mx-auto">
        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-10 lg:mb-12 text-foreground">
          <i className="fas fa-snowflake text-accent mr-3"></i>
          Arctic Game Categories
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
          {GAME_CATEGORIES.map((category) => (
            <div 
              key={category.id}
              onClick={() => onCategorySelect(
                selectedCategory === category.name ? null : category.name
              )}
              className={`category-card rounded-2xl p-6 text-center cursor-pointer group border-2 ${
                selectedCategory === category.name 
                  ? 'border-accent bg-accent/20 shadow-lg shadow-accent/25' 
                  : 'border-border hover:border-accent'
              }`}
              data-testid={`category-${category.id}`}
            >
              <div className="relative mb-4">
                <i className={`${category.icon} text-4xl text-accent mb-3 group-hover:scale-125 transition-all duration-300 drop-shadow-lg`}></i>
                {selectedCategory === category.name && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                )}
              </div>
              <h4 className="font-bold text-foreground text-lg group-hover:text-accent transition-colors">{category.name}</h4>
              <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs text-muted-foreground">Explore {category.name.toLowerCase()} games</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
