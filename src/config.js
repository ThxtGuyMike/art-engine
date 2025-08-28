"use strict";

const path = require("path");
const isLocal = typeof process.pkg === "undefined";
const basePath = isLocal ? process.cwd() : path.dirname(process.execPath);

const { MODE } = require(path.join(basePath, "src/blendMode.js"));

const buildDir = path.join(basePath, "/build");
const layersDir = path.join(basePath, "/layers");

/*********************
 * General Options
 *********************/

const description = "Enter the Yugen Drift — 2,222 Drifters across Light, Dark, and Holo.";
const baseUri = "ipfs://NewUriToReplace";

const outputJPEG = false;
const startIndex = 0;

const format = {
  width: 1024,
  height: 1024,
  smoothing: true,
};

const background = {
  generate: false,
};

/*********************
 * Layer Configurations
 *********************/

// Split the run into 3 “base families” so skin tones match offhands & accessories
const layerConfigurations = [
  {
    // Light family
    growEditionSizeTo: 740, // ~1/3 of 2222
    namePrefix: "Yugen Drift",
    layersOrder: [
      { name: "Background" },
      { name: "BaseLight" },
      { name: "ClothesLight" },
      { name: "HeadLight" },
      { name: "EyesLight" },
      { name: "MouthLight" },
      { name: "EarringsLight", options: { probability: 0.40 } },
      { name: "AccessoriesLight", options: { probability: 0.50 } },
      { name: "FacewearLight", options: { probability: 0.35 } },
      { name: "OffhandLight", options: { probability: 0.35 } },
      { name: "CompanionLight", options: { probability: 0.15 } },
    ],
  },
  {
    // Dark family
    growEditionSizeTo: 1480, // cumulative (740+740)
    namePrefix: "Yugen Drift",
    layersOrder: [
      { name: "Background" },
      { name: "BaseDark" },
      { name: "ClothesDark" },
      { name: "HeadDark" },
      { name: "EyesDark" },
      { name: "MouthDark" },
      { name: "EarringsDark", options: { probability: 0.40 } },
      { name: "AccessoriesDark", options: { probability: 0.50 } },
      { name: "FacewearDark", options: { probability: 0.35 } },
      { name: "OffhandDark", options: { probability: 0.35 } },
      { name: "CompanionDark", options: { probability: 0.15 } },
    ],
  },
  {
    // Holo family
    growEditionSizeTo: 2222, // cumulative final
    namePrefix: "Yugen Drift",
    layersOrder: [
      { name: "Background" },
      { name: "BaseHolo" },
      { name: "ClothesHolo" },
      { name: "HeadHolo" },
      { name: "EyesHolo" },
      { name: "MouthHolo" },
      { name: "EarringsHolo", options: { probability: 0.40 } },
      { name: "AccessoriesHolo", options: { probability: 0.50 } },
      { name: "FacewearHolo", options: { probability: 0.35 } },
      { name: "OffhandHolo", options: { probability: 0.35 } },
      { name: "CompanionHolo", options: { probability: 0.15 } },
    ],
  },
];

const shuffleLayerConfigurations = true;
const debugLogs = true;

const emptyLayerName = "NONE";

/*********************
 * Trait Rules
 *********************/


// Incompatibilities from Yugen Drift Trait Sheet
const incompatible = {
  // Cookie mouth conflicts
  "Mouth#Cookie": [
    "Head#Cat Skull Mask",
    "Head#Long Bun",
    "Head#Long",
    "Head#Man Bun",
    "Head#Space Riders Helmet",
  ],

  // Rose Flower conflicts
  "Mouth#Rose Flower": [
    "Companion#Bear",
    "Head#Long Blue",
    "Head#Long",
    "Head#Mafia",
    "Head#Man Bun",
    "Head#Pimp Hat",
    "Head#Space Riders Helmet",
  ],

  // Ring Chains conflict
  "Accessories#Ring Chains": ["Clothes#Turtleneck", "Head#Messy"],

  // Boxhead conflicts
  "Head#Boxhead": [
    "Facewear#Rocket Toy",
    "Clothes#Dress Shirt 2",
    "Head#Motor Helmet",
  ],

  // Motor Helmet conflicts
  "Head#Motor Helmet": [
    "Accessories#Cat Skull Mask",
    "Facewear#Space Rebreather",
    "Offhand#Saber",
  ],

  // Dress Jacket conflict
  "Clothes#Dress Jacket": ["Head#Oni Mask"],

  // Space Riders Helmet conflicts
  "Head#Space Riders Helmet": [
    "Facewear#Sammich",
    "Head#Pimp Hat",
    "Companion#Power Bear",
    "Clothes#Crimson",
    "Mouth#Flurry",
    "Head#HL Cap",
    "Head#Locs",
    "Head#Long Bun",
    "Head#Long",
    "Head#Mafia",
    "Head#Man Bun",
    "Head#Messy",
    "Head#Motor Helmet",
    "Head#Oni Mask",
    "Head#Pimp Hat",
    "Head#Plain",
    "Head#Short",
    "Head#Victor",
  ],

  // Shadow Sword conflict
  "Offhand#Shadow Sword": ["Head#Plain"],

  // Puffy Penguin conflicts
  "Companion#Puffy Penguin": [
    "Clothes#Hoodie",
    "Clothes#Shirt",
    "Clothes#Suit 1",
    "Clothes#Suit 2",
    "Clothes#Suit 3",
    "Clothes#Turtleneck",
    "Accessories#Smoke Pipe",
    "Head#Ronin Hat",
  ],

  // Blindfold conflicts
  "Facewear#Blindfold": [
    "Facewear#Monocle",
    "Facewear#Punk Glasses",
    "Facewear#Reading Glasses",
    "Facewear#Rounded Glasses",
    "Facewear#Electro Glasses",
    "Facewear#Future Vision",
    "Facewear#Hexagonal Glasses",
    "Companion#Slime",
  ],

  // Snow Goggles conflict
  "Facewear#Snow Goggles": ["Facewear#Future Vision"],

  // Sushi conflicts
  "Accessories#Sushi": [
    "Head#Long Bun",
    "Head#Long",
    "Head#Man Bun",
    "Head#Motor Helmet",
    "Head#Oni Mask",
    "Head#Space Riders Helmet",
  ],

  // Short hair conflicts
  "Head#Short": [
    "Facewear#Eye Patch",
    "Facewear#Monocle",
    "Facewear#Punk Glasses",
    "Facewear#Reading Glasses",
    "Facewear#Rounded Glasses",
    "Facewear#Electro Glasses",
    "Facewear#Future Vision",
    "Facewear#Hexagonal Glasses",
  ],

  // Tree Blade conflict
  "Offhand#Tree Blade": ["Head#Ronin Hat"],

  // Smoker conflicts
  "Accessories#Smoker": [
    "Clothes#Crimson",
    "Head#Long",
    "Head#Mafia",
    "Head#Man Bun",
    "Head#Motor Helmet",
    "Head#Pimp Hat",
    "Head#Space Riders Helmet",
    "Offhand#Cig",
    "Accessories#Smoke Pipe",
    "Facewear#Space Rebreather",
  ],

  // SR Bucket Hat conflict
  "Head#SR Bucket Hat": ["Accessories#Ramen", "Head#Space Riders Helmet"],

  // Spikey Straw Hat conflict
  "Head#Spikey Straw Hat": [],
};


// Forced combos
const forcedCombinations = {
  "Clothes#Planetary Suit 1": ["Facewear#Space Rebreather"],
  "Clothes#Potion Suit 2": ["Facewear#Space Rebreather"],
  "Head#Boxhead": ["Accessories#NONE"],
};

const traitValueOverrides = {};
const extraMetadata = {};
const extraAttributes = () => [];

const hashImages = true;
const rarityDelimiter = "#";
const uniqueDnaTorrance = 10000;
const useRootTraitType = true;

const preview = {
  thumbPerRow: 5,
  thumbWidth: 50,
  imageRatio: format.width / format.height,
  imageName: "preview.png",
};

const preview_gif = {
  numberOfImages: 5,
  order: "ASC",
  repeat: 0,
  quality: 100,
  delay: 500,
  imageName: "preview.gif",
};

module.exports = {
  background,
  baseUri,
  buildDir,
  debugLogs,
  description,
  emptyLayerName,
  extraAttributes,
  extraMetadata,
  forcedCombinations,
  format,
  hashImages,
  incompatible,
  layerConfigurations,
  layersDir,
  outputJPEG,
  preview,
  preview_gif,
  rarityDelimiter,
  shuffleLayerConfigurations,
  startIndex,
  traitValueOverrides,
  uniqueDnaTorrance,
  useRootTraitType,
};
