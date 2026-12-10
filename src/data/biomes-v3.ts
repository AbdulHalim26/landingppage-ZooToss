// Dibuat dari prototype-merge/src/gameData.js (ZONES): biome, warna aksen, dan semua hewan + rarity.
// Jangan edit manual; buat ulang kalau data game berubah.
export type Rarity = "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";
export const BIOMES = [
  {
    "id": "lobby",
    "name": "Lobby",
    "accent": "#ff3d7f",
    "animals": [
      {
        "id": "rabbit",
        "name": "Rabbit",
        "rarity": "Common"
      },
      {
        "id": "puppy",
        "name": "Puppy",
        "rarity": "Common"
      },
      {
        "id": "cat",
        "name": "Cat",
        "rarity": "Rare"
      },
      {
        "id": "golden-retriever",
        "name": "Golden Retriever",
        "rarity": "Epic"
      }
    ]
  },
  {
    "id": "farm",
    "name": "Farm",
    "accent": "#ffe29a",
    "animals": [
      {
        "id": "pastel-chick",
        "name": "Farm Chick",
        "rarity": "Common"
      },
      {
        "id": "farm-goat",
        "name": "Farm Goat",
        "rarity": "Common"
      },
      {
        "id": "pastel-sheep",
        "name": "Farm Sheep",
        "rarity": "Rare"
      },
      {
        "id": "farm-duck",
        "name": "Farm Duck",
        "rarity": "Rare"
      },
      {
        "id": "pastel-donkey",
        "name": "Farm Donkey",
        "rarity": "Epic"
      },
      {
        "id": "farm-llama",
        "name": "Farm Llama",
        "rarity": "Epic"
      },
      {
        "id": "giant-pastel-pig",
        "name": "Giant Farm Pig",
        "rarity": "Legendary"
      },
      {
        "id": "giant-farm-turkey",
        "name": "Giant Farm Turkey",
        "rarity": "Legendary"
      }
    ]
  },
  {
    "id": "jungle",
    "name": "Jungle",
    "accent": "#ff9a3d",
    "animals": [
      {
        "id": "sunset-monkey",
        "name": "Jungle Monkey",
        "rarity": "Common"
      },
      {
        "id": "jungle-flamingo",
        "name": "Jungle Flamingo",
        "rarity": "Common"
      },
      {
        "id": "sunset-parrot",
        "name": "Jungle Parrot",
        "rarity": "Rare"
      },
      {
        "id": "jungle-zebra",
        "name": "Jungle Zebra",
        "rarity": "Rare"
      },
      {
        "id": "sunset-croc",
        "name": "Jungle Croc",
        "rarity": "Epic"
      },
      {
        "id": "jungle-tiger",
        "name": "Jungle Tiger",
        "rarity": "Epic"
      },
      {
        "id": "giant-sunset-elephant",
        "name": "Giant Jungle Elephant",
        "rarity": "Legendary"
      },
      {
        "id": "giant-jungle-buffalo",
        "name": "Giant Jungle Buffalo",
        "rarity": "Legendary"
      }
    ]
  },
  {
    "id": "toxic",
    "name": "Toxic",
    "accent": "#8cff3a",
    "animals": [
      {
        "id": "toxic-bunny",
        "name": "Toxic Bunny",
        "rarity": "Common"
      },
      {
        "id": "ghost-owl",
        "name": "Ghost Owl",
        "rarity": "Common"
      },
      {
        "id": "slime-frog",
        "name": "Slime Frog",
        "rarity": "Rare"
      },
      {
        "id": "sludge-worm",
        "name": "Sludge Worm",
        "rarity": "Rare"
      },
      {
        "id": "mummy-cat",
        "name": "Mummy Cat",
        "rarity": "Epic"
      },
      {
        "id": "cyclops-imp",
        "name": "Cyclops Imp",
        "rarity": "Epic"
      },
      {
        "id": "giant-bat-bear",
        "name": "Giant Bat Bear",
        "rarity": "Legendary"
      },
      {
        "id": "giant-cauldron-witch",
        "name": "Giant Cauldron Witch",
        "rarity": "Legendary"
      }
    ]
  },
  {
    "id": "lava",
    "name": "Lava",
    "accent": "#ff5a1f",
    "animals": [
      {
        "id": "lava-raptor",
        "name": "Lava Raptor",
        "rarity": "Common"
      },
      {
        "id": "cinder-boar",
        "name": "Cinder Boar",
        "rarity": "Common"
      },
      {
        "id": "magma-ankylo",
        "name": "Magma Ankylo",
        "rarity": "Rare"
      },
      {
        "id": "hellhound-pup",
        "name": "Hellhound Pup",
        "rarity": "Rare"
      },
      {
        "id": "lava-trike",
        "name": "Lava Trike",
        "rarity": "Epic"
      },
      {
        "id": "lava-stego",
        "name": "Lava Stego",
        "rarity": "Epic"
      },
      {
        "id": "volcano-brachio",
        "name": "Volcano Brachio",
        "rarity": "Legendary"
      },
      {
        "id": "giant-obsidian-ape",
        "name": "Giant Obsidian Ape",
        "rarity": "Legendary"
      }
    ]
  },
  {
    "id": "glow-sea",
    "name": "Glow Sea",
    "accent": "#3ff0ff",
    "animals": [
      {
        "id": "glow-squid",
        "name": "Glow Squid",
        "rarity": "Common"
      },
      {
        "id": "glow-jelly",
        "name": "Glow Jelly",
        "rarity": "Common"
      },
      {
        "id": "glow-hermit-crab",
        "name": "Glow Hermit Crab",
        "rarity": "Rare"
      },
      {
        "id": "glow-pufferfish",
        "name": "Glow Pufferfish",
        "rarity": "Rare"
      },
      {
        "id": "glow-manta",
        "name": "Glow Manta",
        "rarity": "Epic"
      },
      {
        "id": "glow-shark",
        "name": "Glow Shark",
        "rarity": "Epic"
      },
      {
        "id": "abyss-serpent",
        "name": "Abyss Serpent",
        "rarity": "Legendary"
      },
      {
        "id": "giant-glow-anglerfish",
        "name": "Giant Glow Anglerfish",
        "rarity": "Legendary"
      }
    ]
  },
  {
    "id": "christmas",
    "name": "Christmas",
    "accent": "#e8384f",
    "animals": [
      {
        "id": "gingerbread-kitty",
        "name": "Gingerbread Kitty",
        "rarity": "Common"
      },
      {
        "id": "elf-penguin",
        "name": "Elf Penguin",
        "rarity": "Common"
      },
      {
        "id": "candy-reindeer",
        "name": "Candy Reindeer",
        "rarity": "Rare"
      },
      {
        "id": "ribbon-fox",
        "name": "Ribbon Fox",
        "rarity": "Rare"
      },
      {
        "id": "peppermint-dragon",
        "name": "Peppermint Dragon",
        "rarity": "Epic"
      },
      {
        "id": "candy-hamster",
        "name": "Candy Hamster",
        "rarity": "Epic"
      },
      {
        "id": "giant-yeti",
        "name": "Giant Yeti",
        "rarity": "Legendary"
      },
      {
        "id": "giant-gingerbread-bear",
        "name": "Giant Gingerbread Bear",
        "rarity": "Legendary"
      }
    ]
  },
  {
    "id": "frost",
    "name": "Frost",
    "accent": "#7fd3ff",
    "animals": [
      {
        "id": "frost-whelp",
        "name": "Frost Whelp",
        "rarity": "Common"
      },
      {
        "id": "snow-owl",
        "name": "Snow Owl",
        "rarity": "Common"
      },
      {
        "id": "frost-wolf",
        "name": "Frost Wolf",
        "rarity": "Rare"
      },
      {
        "id": "walrus",
        "name": "Walrus",
        "rarity": "Rare"
      },
      {
        "id": "ice-mammoth",
        "name": "Ice Mammoth",
        "rarity": "Epic"
      },
      {
        "id": "crystal-drake",
        "name": "Crystal Drake",
        "rarity": "Epic"
      },
      {
        "id": "frost-wyrm",
        "name": "Frost Wyrm",
        "rarity": "Legendary"
      },
      {
        "id": "giant-blizzard-hydra",
        "name": "Giant Blizzard Hydra",
        "rarity": "Legendary"
      }
    ]
  },
  {
    "id": "galaxy",
    "name": "Galaxy",
    "accent": "#fff27a",
    "animals": [
      {
        "id": "nebula-cat",
        "name": "Nebula Cat",
        "rarity": "Rare"
      },
      {
        "id": "space-axolotl",
        "name": "Space Axolotl",
        "rarity": "Rare"
      },
      {
        "id": "astral-whale",
        "name": "Astral Whale",
        "rarity": "Epic"
      },
      {
        "id": "robo-alien",
        "name": "Robo Alien",
        "rarity": "Epic"
      },
      {
        "id": "star-phoenix",
        "name": "Star Phoenix",
        "rarity": "Legendary"
      },
      {
        "id": "star-unicorn",
        "name": "Star Unicorn",
        "rarity": "Legendary"
      },
      {
        "id": "cosmic-dragon",
        "name": "Cosmic Dragon",
        "rarity": "Mythic"
      },
      {
        "id": "giant-moon-griffin",
        "name": "Giant Moon Griffin",
        "rarity": "Mythic"
      }
    ]
  }
] as const;
