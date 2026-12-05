export type Rarity = "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";

export interface BiomeInfo {
  id: string;
  name: string;
  range: string;
  theme: string;
  groundColor: string;
  accentColor: string;
  cardImage: string;
  holoPreset: "bursts" | "stars" | "shards" | "cosmos" | "rainbow" | "swirl" | "glitter" | "gold";
  gimmick: string;
  gimmickBadge: string;
  foods: { basic: string; enhanced: string };
  animals: { name: string; rarity: Rarity; isV2?: boolean }[];
}

export const ZOOTOSS_LINKS = {
  liveDemo: "https://web-game-drab.vercel.app",
  referenceRepo: "https://github.com/briannasywa/throw-food-for-animals",
  landingRepo: "https://github.com/AbdulHalim26/landingppage-ZooToss",
  shopContract: "0xC534030255AD3EB0b57f4c3A8894721248b7dd89",
  usdcContract: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
  basescanShop:
    "https://sepolia.basescan.org/address/0xC534030255AD3EB0b57f4c3A8894721248b7dd89",
  version: "v0.18.2",
};

export const RARITY_STYLES: Record<
  Rarity,
  { bg: string; text: string; border: string }
> = {
  Common: {
    bg: "bg-[#B8C2CC]/15",
    text: "text-[#D4DCE4]",
    border: "border-[#B8C2CC]/30",
  },
  Rare: {
    bg: "bg-[#2F8CFF]/15",
    text: "text-[#6EB2FF]",
    border: "border-[#2F8CFF]/35",
  },
  Epic: {
    bg: "bg-[#A24BFF]/15",
    text: "text-[#C68BFF]",
    border: "border-[#A24BFF]/35",
  },
  Legendary: {
    bg: "bg-[#FFC21A]/15",
    text: "text-[#FFD866]",
    border: "border-[#FFC21A]/40",
  },
  Mythic: {
    bg: "bg-[#19E6C1]/15",
    text: "text-[#5CF5D8]",
    border: "border-[#19E6C1]/45",
  },
};

export const MUTATIONS = [
  { name: "Normal", mult: "1.0×", chance: "85%", color: "#B8C2CC" },
  { name: "Gold", mult: "1.8×", chance: "10%", color: "#FFD54A" },
  { name: "Diamond", mult: "3.5×", chance: "3.5%", color: "#9BEBFF" },
  { name: "Emerald", mult: "6.0×", chance: "1.2%", color: "#2EE59D" },
  {
    name: "Rainbow",
    mult: "12.0×",
    chance: "0.3%",
    color: "#FF3D7F",
    rainbow: true,
  },
];

export const BIOMES: BiomeInfo[] = [
  {
    id: "lobby",
    name: "Lobby",
    range: "0 – 200 m",
    theme: "Training Courtyard",
    groundColor: "#8EE06A",
    accentColor: "#FF3D7F",
    cardImage: "/images/biome-lobby.jpg",
    holoPreset: "stars",
    gimmick:
      "Safe onboarding zone & training grounds with calm winds for instant first-minute wins.",
    gimmickBadge: "Beginner Safe Zone",
    foods: { basic: "Carrot", enhanced: "Golden Carrot" },
    animals: [
      { name: "Rabbit", rarity: "Common" },
      { name: "Puppy", rarity: "Common" },
      { name: "Cat", rarity: "Rare" },
      { name: "Golden Retriever", rarity: "Epic" },
    ],
  },
  {
    id: "farm",
    name: "Farm",
    range: "201 – 260 m",
    theme: "Farm Pastel",
    groundColor: "#B8EFA0",
    accentColor: "#FFE29A",
    cardImage: "/images/biome-farm.jpg",
    holoPreset: "bursts",
    gimmick: "Hay Fever: gentle breeze accelerates stamina regeneration by +20%.",
    gimmickBadge: "+20% Stamina Regen",
    foods: { basic: "Apple", enhanced: "Honey Apple" },
    animals: [
      { name: "Farm Chick", rarity: "Common" },
      { name: "Farm Goat", rarity: "Common", isV2: true },
      { name: "Farm Sheep", rarity: "Rare" },
      { name: "Farm Duck", rarity: "Rare", isV2: true },
      { name: "Farm Donkey", rarity: "Epic" },
      { name: "Farm Llama", rarity: "Epic", isV2: true },
      { name: "Giant Farm Pig", rarity: "Legendary" },
      { name: "Giant Farm Turkey", rarity: "Legendary", isV2: true },
    ],
  },
  {
    id: "jungle",
    name: "Jungle",
    range: "261 – 385 m",
    theme: "Jungle Sunset",
    groundColor: "#2FA84F",
    accentColor: "#FF9A3D",
    cardImage: "/images/biome-jungle.jpg",
    holoPreset: "glitter",
    gimmick: "Tropical Rainstorm: rain currents let thrown food glide +8% farther.",
    gimmickBadge: "+8% Rain Glide",
    foods: { basic: "Meat", enhanced: "Prime Steak" },
    animals: [
      { name: "Jungle Monkey", rarity: "Common" },
      { name: "Jungle Flamingo", rarity: "Common", isV2: true },
      { name: "Jungle Parrot", rarity: "Rare" },
      { name: "Jungle Zebra", rarity: "Rare", isV2: true },
      { name: "Jungle Croc", rarity: "Epic" },
      { name: "Jungle Tiger", rarity: "Epic", isV2: true },
      { name: "Giant Jungle Elephant", rarity: "Legendary" },
      { name: "Giant Jungle Buffalo", rarity: "Legendary", isV2: true },
    ],
  },
  {
    id: "toxic",
    name: "Toxic",
    range: "386 – 595 m",
    theme: "Spooky Slime",
    groundColor: "#3A2F4F",
    accentColor: "#8CFF3A",
    cardImage: "/images/biome-toxic.svg",
    holoPreset: "shards",
    gimmick:
      "Radioactive Fallout: boosts rare animal mutation odds up to 3× per catch.",
    gimmickBadge: "3× Mutation Odds",
    foods: { basic: "Burger", enhanced: "Mega Burger" },
    animals: [
      { name: "Toxic Bunny", rarity: "Common" },
      { name: "Ghost Owl", rarity: "Common", isV2: true },
      { name: "Slime Frog", rarity: "Rare" },
      { name: "Sludge Worm", rarity: "Rare", isV2: true },
      { name: "Mummy Cat", rarity: "Epic" },
      { name: "Cyclops Imp", rarity: "Epic", isV2: true },
      { name: "Giant Bat Bear", rarity: "Legendary" },
      { name: "Giant Cauldron Witch", rarity: "Legendary", isV2: true },
    ],
  },
  {
    id: "lava",
    name: "Lava",
    range: "596 – 925 m",
    theme: "Magma Crater",
    groundColor: "#3B2A2A",
    accentColor: "#FF5A1F",
    cardImage: "/images/card-lava-titan.jpg",
    holoPreset: "gold",
    gimmick: "Heatwave: rising volcanic thermals lift food into a higher arc.",
    gimmickBadge: "Thermal Lift Arc",
    foods: { basic: "Lava Roll", enhanced: "Magma Roll" },
    animals: [
      { name: "Lava Raptor", rarity: "Common" },
      { name: "Cinder Boar", rarity: "Common", isV2: true },
      { name: "Magma Ankylo", rarity: "Rare" },
      { name: "Hellhound Pup", rarity: "Rare", isV2: true },
      { name: "Lava Trike", rarity: "Epic" },
      { name: "Lava Stego", rarity: "Epic", isV2: true },
      { name: "Volcano Brachio", rarity: "Legendary" },
      { name: "Giant Obsidian Ape", rarity: "Legendary", isV2: true },
    ],
  },
  {
    id: "glow_sea",
    name: "Glow Sea",
    range: "926 – 1,425 m",
    theme: "Neon Reef",
    groundColor: "#1F3A6B",
    accentColor: "#3FF0FF",
    cardImage: "/images/biome-glow-sea.jpg",
    holoPreset: "swirl",
    gimmick:
      "Abyssal Pressure: strong gusts accelerate the throw meter by 1.25× for high-skill rewards.",
    gimmickBadge: "1.25× Meter Speed",
    foods: { basic: "Pearl", enhanced: "Black Pearl" },
    animals: [
      { name: "Glow Squid", rarity: "Common" },
      { name: "Glow Jelly", rarity: "Common", isV2: true },
      { name: "Glow Hermit Crab", rarity: "Rare" },
      { name: "Glow Pufferfish", rarity: "Rare", isV2: true },
      { name: "Glow Manta", rarity: "Epic" },
      { name: "Glow Shark", rarity: "Epic", isV2: true },
      { name: "Abyss Serpent", rarity: "Legendary" },
      { name: "Giant Glow Anglerfish", rarity: "Legendary", isV2: true },
    ],
  },
  {
    id: "christmas",
    name: "Christmas",
    range: "1,426 – 2,095 m",
    theme: "Cookie & Peppermint",
    groundColor: "#F2E6D8",
    accentColor: "#E8384F",
    cardImage: "/images/biome-christmas.jpg",
    holoPreset: "rainbow",
    gimmick:
      "Holiday Blessing: animals caught here sell for +50% bonus cash at the booth.",
    gimmickBadge: "+50% Sell Value",
    foods: { basic: "Candy", enhanced: "Gingerbread Star" },
    animals: [
      { name: "Gingerbread Kitty", rarity: "Common" },
      { name: "Elf Penguin", rarity: "Common", isV2: true },
      { name: "Candy Reindeer", rarity: "Rare" },
      { name: "Ribbon Fox", rarity: "Rare", isV2: true },
      { name: "Peppermint Dragon", rarity: "Epic" },
      { name: "Candy Hamster", rarity: "Epic", isV2: true },
      { name: "Giant Yeti", rarity: "Legendary" },
      { name: "Giant Gingerbread Bear", rarity: "Legendary", isV2: true },
    ],
  },
  {
    id: "frost",
    name: "Frost",
    range: "2,096 – 3,005 m",
    theme: "Aurora Glacier",
    groundColor: "#CFEFFF",
    accentColor: "#7FD3FF",
    cardImage: "/images/biome-frost.jpg",
    holoPreset: "shards",
    gimmick:
      "Blizzard: extreme cold drains stamina 2× faster, testing late-game builds.",
    gimmickBadge: "2× Stamina Challenge",
    foods: { basic: "Ice Gem", enhanced: "Frost Crystal" },
    animals: [
      { name: "Frost Whelp", rarity: "Common" },
      { name: "Snow Owl", rarity: "Common", isV2: true },
      { name: "Frost Wolf", rarity: "Rare" },
      { name: "Walrus", rarity: "Rare", isV2: true },
      { name: "Ice Mammoth", rarity: "Epic" },
      { name: "Crystal Drake", rarity: "Epic", isV2: true },
      { name: "Frost Wyrm", rarity: "Legendary" },
      { name: "Giant Blizzard Hydra", rarity: "Legendary", isV2: true },
    ],
  },
  {
    id: "galaxy",
    name: "Galaxy",
    range: "3,006 – 5,000 m",
    theme: "Starlight Rift",
    groundColor: "#2A1B4F",
    accentColor: "#FFF27A",
    cardImage: "/images/card-cosmic-dragon.jpg",
    holoPreset: "cosmos",
    gimmick:
      "Zero Gravity: frictionless cosmos gives throws +15% glide to reach Mythic beasts.",
    gimmickBadge: "+15% Zero-G Glide",
    foods: { basic: "Galaxy Cake", enhanced: "Nebula Cake" },
    animals: [
      { name: "Nebula Cat", rarity: "Rare" },
      { name: "Space Axolotl", rarity: "Rare", isV2: true },
      { name: "Astral Whale", rarity: "Epic" },
      { name: "Robo Alien", rarity: "Epic", isV2: true },
      { name: "Star Phoenix", rarity: "Legendary" },
      { name: "Star Unicorn", rarity: "Legendary", isV2: true },
      { name: "Cosmic Dragon", rarity: "Mythic" },
      { name: "Giant Moon Griffin", rarity: "Mythic", isV2: true },
    ],
  },
];

export const ROADMAP_PHASES = [
  {
    phase: "Phase 1",
    status: "Shipped · v0.18.2",
    statusColor: "text-[#3CCB5A] bg-[#3CCB5A]/15 border-[#3CCB5A]/30",
    title: "Playable 3D Voxel Core & Live Testnet Economy",
    milestones: [
      "9 interconnected biomes across a 5,000m seamless Three.js voxel runway",
      "68 original procedural voxel animals (v1 + v2 rosters) & 5 mutation tiers",
      "Guest-first Supabase Cloud Save with Google & Ethereum (SIWE) wallet sync",
      "Live ZooTossShop smart contract on Base Sepolia accepting Circle USDC",
      "Adaptive PC (WASD/Orbit) & Mobile/Tablet (Joystick) layouts + Daily Quests",
    ],
  },
  {
    phase: "Phase 2",
    status: "Next · Mainnet & v3",
    statusColor: "text-[#FFC21A] bg-[#FFC21A]/15 border-[#FFC21A]/30",
    title: "Base Mainnet Launch & Content Scale-Up",
    milestones: [
      "Audited ZooTossShop deployment on Base Mainnet with real USDC settlement",
      "v3 Animal Expansion: +32 new voxel species (100+ total, 12 per biome) including Giant Magma T-Rex & Giant Void Gorilla",
      "Seasonal Leaderboards, Limited-Time Event Biomes, and Referral Rewards",
      "Gasless / Smart Wallet onboarding (Coinbase Smart Wallet & Paymaster)",
    ],
  },
  {
    phase: "Phase 3",
    status: "Scale · v4 & Ecosystem",
    statusColor: "text-[#19E6C1] bg-[#19E6C1]/15 border-[#19E6C1]/30",
    title: "Social Multiplayer, Trading & Multi-Channel Distribution",
    milestones: [
      "v4 Animal Roster & Collectible Cosmetic Skins for Zookeepers & Pens",
      "Peer-to-peer Rare/Mutation Pet Marketplace settled in USDC on Base",
      "PWA Mobile Install, Telegram / Farcaster Mini-App distribution funnels",
      "LiveOps telemetry dashboard for LTV, D1/D7/D30 retention & ARPPU tuning",
    ],
  },
];
