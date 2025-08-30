import { type Game, type InsertGame } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getGames(): Promise<Game[]>;
  getGamesByCategory(category: string): Promise<Game[]>;
  getFeaturedGames(): Promise<Game[]>;
  searchGames(query: string): Promise<Game[]>;
  createGame(game: InsertGame): Promise<Game>;
}

export class MemStorage implements IStorage {
  private games: Map<string, Game>;

  constructor() {
    this.games = new Map();
    this.initializeDefaultGames();
  }

  private initializeDefaultGames() {
    const defaultGames: Omit<Game, "id" | "createdAt">[] = [
      // Featured Games
      {
        title: "Fireboy and Watergirl 5: Elements",
        description: "Team up as fire and water in this legendary puzzle-platformer! Navigate through elemental temples with a friend in this arctic adventure.",
        category: "Adventure", 
        gameUrl: "https://html5.gamedistribution.com/03f124074b0049f89fdace0cacf8ead5/",
        thumbnailUrl: "https://images.unsplash.com/photo-1586182987320-4f376dc31cd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.9",
        featured: "true"
      },
      {
        title: "2048 Space Mission",
        description: "Combine numbers in this cosmic twist on the classic 2048 puzzle. Navigate through space while solving mathematical challenges in the arctic void.",
        category: "Puzzle",
        gameUrl: "https://html5.gamedistribution.com/zn8rb2r0aw0km0r3qqojz9pbfcgecx8w/",
        thumbnailUrl: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.7",
        featured: "true"
      },
      {
        title: "Impostor.io",
        description: "Be the cunning impostor or detective in this thrilling multiplayer social deduction game set in the frozen research station.",
        category: "Multiplayer",
        gameUrl: "https://html5.gamedistribution.com/f2030313e0de4fafbb5580154e95e414/",
        thumbnailUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.8",
        featured: "true"
      },
      {
        title: "Raft Life",
        description: "Survive on the endless frozen ocean! Build, craft, and expand your raft while fighting harsh arctic conditions and sea creatures.",
        category: "Simulation",
        gameUrl: "https://html5.gamedistribution.com/c4b54bfd0dfe4fd3a6a8e55681b420c3/",
        thumbnailUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.6",
        featured: "true"
      },
      {
        title: "Cowboy Shooter",
        description: "Step into the Wild West as a skilled gunslinger in the frozen frontier. Quick reflexes and sharp shooting skills are your best friends!",
        category: "Action",
        gameUrl: "https://html5.gamedistribution.com/kkpkruc5ghqfy3xgopo26yy7i44a95of/",
        thumbnailUrl: "https://images.unsplash.com/photo-1520637836862-4d197d17c635?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.5",
        featured: "true"
      },
      {
        title: "Merge Fruit (Tetris + 2048)",
        description: "Combine falling fruits in this addictive hybrid! Merge identical fruits to create bigger ones in this frosty puzzle adventure.",
        category: "Puzzle",
        gameUrl: "https://html5.gamedistribution.com/2dee9d404697435aa76111eb4015e1d5/",
        thumbnailUrl: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.6",
        featured: "true"
      },
      
      // Strategy Games
      {
        title: "Gold Tower Defence",
        description: "Defend your arctic fortress from waves of enemies! Build towers, upgrade defenses, and protect the penguin kingdom's treasure.",
        category: "Strategy",
        gameUrl: "https://html5.gamedistribution.com/rvvASMiM/d4ac0ead7ff5403eb3aa6ab620b0b959/index.html",
        thumbnailUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.4",
        featured: "false"
      },
      {
        title: "Ice Castle Defense",
        description: "Protect the penguin kingdom from invaders! Build ice towers, train arctic warriors, and defend the frozen throne.",
        category: "Strategy",
        gameUrl: "https://html5.gamedistribution.com/b1c2d3e4f5a678901234567890abcdef/",
        thumbnailUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.7",
        featured: "false"
      },
      {
        title: "Penguin Colony Builder",
        description: "Build and manage your own penguin colony! Gather fish, construct igloos, and create the perfect arctic civilization.",
        category: "Strategy",
        gameUrl: "https://html5.gamedistribution.com/c1d2e3f4a5b678901234567890abcdef/",
        thumbnailUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.4",
        featured: "false"
      },
      
      // Card Games
      {
        title: "Microsoft Solitaire Collection",
        description: "The classic card game collection in the arctic! Klondike, Spider, FreeCell, and more solitaire variants to warm your heart.",
        category: "Card",
        gameUrl: "https://html5.gamedistribution.com/6c5fd1a4f3544538a6bbdfdc1c7bd507/",
        thumbnailUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.3",
        featured: "false"
      },
      {
        title: "Spider Solitaire HTML5",
        description: "Master the ultimate solitaire challenge! Arrange cards in sequences while enjoying the serene arctic atmosphere.",
        category: "Card",
        gameUrl: "https://html5.gamedistribution.com/e524d731080549ccba2de03a01c1b276/",
        thumbnailUrl: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.2",
        featured: "false"
      },
      {
        title: "Original Classic Solitaire",
        description: "Experience the timeless card game that started it all! Perfect for relaxing moments in the penguin empire.",
        category: "Card",
        gameUrl: "https://html5.gamedistribution.com/51fbdf63d5c14098af315d171c789a24/",
        thumbnailUrl: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.1",
        featured: "false"
      },
      
      // Puzzle Games
      {
        title: "Hawaii Match 5",
        description: "Escape to tropical warmth! Match colorful tiles in this relaxing puzzle game that brings summer vibes to the arctic empire.",
        category: "Puzzle",
        gameUrl: "https://html5.gamedistribution.com/bfd9e939e8cd458fbb03df9b598959f4/",
        thumbnailUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.4",
        featured: "false"
      },
      {
        title: "Frozen Block Puzzle",
        description: "Arrange ice blocks in this brain-freezing puzzle challenge! Clear lines and watch the aurora lights dance as you progress.",
        category: "Puzzle",
        gameUrl: "https://html5.gamedistribution.com/d1e2f3a4b5c678901234567890abcdef/",
        thumbnailUrl: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.3",
        featured: "false"
      },
      {
        title: "Crystal Match Saga",
        description: "Match sparkling ice crystals in this enchanting puzzle adventure! Create magical combinations in the penguin realm.",
        category: "Puzzle",
        gameUrl: "https://html5.gamedistribution.com/e1f2a3b4c5d678901234567890abcdef/",
        thumbnailUrl: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.5",
        featured: "false"
      },
      {
        title: "Arctic Maze Runner",
        description: "Navigate through complex ice mazes while collecting fish and avoiding polar bears! Every level brings new frozen challenges.",
        category: "Puzzle",
        gameUrl: "https://html5.gamedistribution.com/f1a2b3c4d5e678901234567890abcdef/",
        thumbnailUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.4",
        featured: "false"
      },
      
      // Quiz Games
      {
        title: "Heat & Temperature Quiz",
        description: "Test your physics knowledge with this knockout quiz covering temperature scales, kinetic theory, and heat transfer. One wrong answer ends the game!",
        category: "Quiz",
        gameUrl: "https://html5.gamedistribution.com/q06mhtqhtjgzoulq0zw55vs8uvfm2fkd/",
        thumbnailUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.2",
        featured: "false"
      },
      {
        title: "Basic Physics Single Choice",
        description: "Test your fundamental physics knowledge with carefully crafted multiple choice questions. Perfect for warming up your brain!",
        category: "Quiz",
        gameUrl: "https://html5.gamedistribution.com/9i02rpc309q7yj95vpttlhruabr2aag1/",
        thumbnailUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.2",
        featured: "false"
      },
      {
        title: "Antarctic Animal Facts",
        description: "Test your knowledge about arctic wildlife! Learn fascinating facts about penguins, seals, and polar bears while having fun.",
        category: "Quiz",
        gameUrl: "https://html5.gamedistribution.com/ff00112233445566778899aabbccddeeff/",
        thumbnailUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.3",
        featured: "false"
      },
      {
        title: "Geography Quiz: Polar Regions",
        description: "Explore the world's polar regions through challenging geography questions! Discover the secrets of the Arctic and Antarctic.",
        category: "Quiz",
        gameUrl: "https://html5.gamedistribution.com/1234567890abcdef1234567890abcdef/",
        thumbnailUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.1",
        featured: "false"
      },
      
      // Arcade Games
      {
        title: "Zippy Bird",
        description: "Guide your arctic bird through challenging icy obstacles in this fast-paced adventure. How far can you fly in the polar winds?",
        category: "Arcade",
        gameUrl: "https://html5.gamedistribution.com/urgeu3uta5umpjhn02ihyql5ouwc1hfq/",
        thumbnailUrl: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.5",
        featured: "false"
      },
      {
        title: "Penguin Dash Extreme",
        description: "Run, slide, and jump through the arctic landscape! Collect fish, avoid obstacles, and set new distance records.",
        category: "Arcade",
        gameUrl: "https://html5.gamedistribution.com/ccddeeff00112233445566778899aabb/",
        thumbnailUrl: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.6",
        featured: "false"
      },
      {
        title: "Ice Breaker Smash",
        description: "Smash through layers of ice in this satisfying arcade game! Use power-ups and timing to break through to the ocean below.",
        category: "Arcade",
        gameUrl: "https://html5.gamedistribution.com/ddeeff00112233445566778899aabbcc/",
        thumbnailUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.3",
        featured: "false"
      },
      {
        title: "Polar Pinball Paradise",
        description: "Classic pinball with an arctic twist! Bounce the ice ball through penguin-themed obstacles and unlock special bonuses.",
        category: "Arcade",
        gameUrl: "https://html5.gamedistribution.com/eeff00112233445566778899aabbccdd/",
        thumbnailUrl: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.5",
        featured: "false"
      },
      {
        title: "Arctic Racing Challenge",
        description: "Race through icy tracks in the ultimate polar racing championship! Master the frozen circuits and become the emperor of speed.",
        category: "Arcade",
        gameUrl: "https://html5.gamedistribution.com/405c00612981466cbc5d9dcef4214811/",
        thumbnailUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.5",
        featured: "false"
      },
      
      // Cooking Games  
      {
        title: "Minicraft Chef Cake Wars",
        description: "Become a master chef and compete in epic cake-making battles! Create delicious treats to warm hearts in the cold arctic kitchen.",
        category: "Cooking",
        gameUrl: "https://html5.gamedistribution.com/fjf2rxzypz98j86jzv3mxc0djp5v1hec/",
        thumbnailUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.8",
        featured: "false"
      },
      {
        title: "Frozen Bakery Delights",
        description: "Bake the most delicious treats in the arctic! From ice cream cakes to warm cookies, satisfy every penguin's sweet tooth.",
        category: "Cooking",
        gameUrl: "https://html5.gamedistribution.com/8899aabbccddeeff0011223344556677/",
        thumbnailUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.7",
        featured: "false"
      },
      {
        title: "Ice Cream Factory Fun",
        description: "Create the coolest ice cream flavors in the empire! Mix, blend, and serve frozen treats to happy penguin customers.",
        category: "Cooking",
        gameUrl: "https://html5.gamedistribution.com/99aabbccddeeff001122334455667788/",
        thumbnailUrl: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.5",
        featured: "false"
      },
      
      // Adventure Games
      {
        title: "Poptropica",
        description: "Explore mysterious islands and solve puzzles in this beloved adventure game! Journey through different worlds in the penguin universe.",
        category: "Adventure",
        gameUrl: "https://html5.gamedistribution.com/c5c714ae3a7d4f869a5d41acb93788a6/",
        thumbnailUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.7",
        featured: "false"
      },
      {
        title: "Lost in the Arctic",
        description: "Survive in the harsh polar wilderness! Find shelter, hunt for food, and discover the secrets hidden beneath the ice.",
        category: "Adventure",
        gameUrl: "https://html5.gamedistribution.com/445566778899aabbccddeeff00112233/",
        thumbnailUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.7",
        featured: "false"
      },
      {
        title: "Penguin Explorer Quest",
        description: "Embark on an epic journey across the frozen continent! Discover ancient penguin civilizations and hidden treasures.",
        category: "Adventure",
        gameUrl: "https://html5.gamedistribution.com/5566778899aabbccddeeff0011223344/",
        thumbnailUrl: "https://images.unsplash.com/photo-1586182987320-4f376dc31cd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.8",
        featured: "false"
      },
      
      // Action Games
      {
        title: "Madness: Sheriff's Compound",
        description: "Intense action-packed shooter set in the wild frozen frontier! Take down enemies with precision and strategy in this arctic showdown.",
        category: "Action",
        gameUrl: "https://html5.gamedistribution.com/18e4d3589cc944b89baea65f7d7074e2/",
        thumbnailUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.3",
        featured: "false"
      },
      {
        title: "Penguin Ninja Academy",
        description: "Train as a stealthy penguin ninja! Master the art of ice combat and stealth in this epic martial arts adventure.",
        category: "Action",
        gameUrl: "https://html5.gamedistribution.com/11223344556677889900aabbccddeeff/",
        thumbnailUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.6",
        featured: "false"
      },
      {
        title: "Ice Warrior Battle",
        description: "Epic battles await in the frozen wasteland! Choose your ice weapons and fight for control of the arctic territories.",
        category: "Action",
        gameUrl: "https://html5.gamedistribution.com/2233445566778899aabbccddeeff0011/",
        thumbnailUrl: "https://images.unsplash.com/photo-1520637836862-4d197d17c635?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.3",
        featured: "false"
      },
      {
        title: "Snowball Fight Arena",
        description: "The ultimate snowball fighting championship! Aim, throw, and dodge in this fun-filled winter combat game.",
        category: "Action",
        gameUrl: "https://html5.gamedistribution.com/33445566778899aabbccddeeff001122/",
        thumbnailUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.4",
        featured: "false"
      },
      
      // Simulation Games
      {
        title: "E-Life Simulation", 
        description: "Live a virtual life and make important decisions! Experience life's journey from birth to old age in the cozy penguin community.",
        category: "Simulation",
        gameUrl: "https://html5.gamedistribution.com/ac6a950a44d144139dabe7837aa4aab9/",
        thumbnailUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.4",
        featured: "false"
      },
      {
        title: "Arctic Farm Simulator",
        description: "Build the ultimate ice farm! Raise arctic animals, grow ice crops, and manage your frozen agricultural empire.",
        category: "Simulation",
        gameUrl: "https://html5.gamedistribution.com/66778899aabbccddeeff001122334455/",
        thumbnailUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.5",
        featured: "false"
      },
      {
        title: "Penguin Cafe Manager",
        description: "Run the coziest cafe in Antarctica! Serve hot drinks and warm treats to visiting penguins and arctic explorers.",
        category: "Simulation",
        gameUrl: "https://html5.gamedistribution.com/778899aabbccddeeff00112233445566/",
        thumbnailUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.6",
        featured: "false"
      },
      
      // More Multiplayer Games
      {
        title: "Penguin Battle Royale",
        description: "100 penguins enter, only one survives! Fight your way through the shrinking ice arena in this epic multiplayer showdown.",
        category: "Multiplayer",
        gameUrl: "https://html5.gamedistribution.com/aabbccddeeff00112233445566778899/",
        thumbnailUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.8",
        featured: "false"
      },
      {
        title: "Arctic Team Wars",
        description: "Join forces with other penguins in strategic team battles! Coordinate attacks and defend your icy territory together.",
        category: "Multiplayer",
        gameUrl: "https://html5.gamedistribution.com/bbccddeeff00112233445566778899aa/",
        thumbnailUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.4",
        featured: "false"
      },
      {
        title: "Penguin Soccer Championship",
        description: "Lead your penguin team to victory in the most exciting ice soccer tournament! Slide, score, and celebrate in style.",
        category: "Multiplayer",
        gameUrl: "https://html5.gamedistribution.com/a1b2c3d4e5f678901234567890abcdef/",
        thumbnailUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        rating: "4.6",
        featured: "false"
      }
    ];

    defaultGames.forEach(game => {
      const id = randomUUID();
      const fullGame: Game = {
        ...game,
        id,
        rating: game.rating || "4.0",
        featured: game.featured || "false",
        createdAt: new Date()
      };
      this.games.set(id, fullGame);
    });
  }

  async getGames(): Promise<Game[]> {
    return Array.from(this.games.values());
  }

  async getGamesByCategory(category: string): Promise<Game[]> {
    return Array.from(this.games.values()).filter(
      game => game.category.toLowerCase() === category.toLowerCase()
    );
  }

  async getFeaturedGames(): Promise<Game[]> {
    return Array.from(this.games.values()).filter(
      game => game.featured === "true"
    );
  }

  async searchGames(query: string): Promise<Game[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.games.values()).filter(
      game => 
        game.title.toLowerCase().includes(searchTerm) ||
        game.description.toLowerCase().includes(searchTerm) ||
        game.category.toLowerCase().includes(searchTerm)
    );
  }

  async createGame(insertGame: InsertGame): Promise<Game> {
    const id = randomUUID();
    const game: Game = { 
      ...insertGame, 
      id,
      createdAt: new Date()
    };
    this.games.set(id, game);
    return game;
  }
}

export const storage = new MemStorage();