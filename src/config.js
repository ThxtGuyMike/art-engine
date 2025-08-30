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

const format = { width: 2000, height: 2000, smoothing: true };
const background = { generate: false };

/*********************
 * Layer Configurations
 * Optional layers: add a transparent file named EXACTLY "NONE#<weight>.png" in the layer folder.
 *********************/
const layerConfigurations = [
  {
    // Light family
    growEditionSizeTo: 740,
    namePrefix: "Yugen Drift",
    layersOrder: [
      { name: "Background" },
      { name: "OffhandLight" },    // NONE for ~35%
      { name: "BaseLight" },
      { name: "ClothesLight" },
      { name: "EyesLight" },
      { name: "MouthLight" },
      { name: "EarringsLight" },   // add NONE#*.png for ~40% present
      { name: "AccessoriesLight" },// NONE for ~50%
      { name: "HeadLight" },
      { name: "FacewearLight" },   // NONE for ~35
      { name: "CompanionLight" },  // NONE for ~15%
    ],
  },
  {
    // Dark family
    growEditionSizeTo: 1480, // cumulative
    namePrefix: "Yugen Drift",
    layersOrder: [
      { name: "Background" },
      { name: "OffhandDark" },
      { name: "BaseDark" },
      { name: "ClothesDark" },
      { name: "EyesDark" },
      { name: "MouthDark" },
      { name: "AccessoriesDark" },
      { name: "HeadDark" },
      { name: "FacewearDark" },
      { name: "CompanionDark" },
    ],
  },
  {
    // Holo family
    growEditionSizeTo: 2222, // cumulative final
    namePrefix: "Yugen Drift",
    layersOrder: [
      { name: "Background" },
      { name: "OffhandHolo" },
      { name: "BaseHolo" },
      { name: "ClothesHolo" },
      { name: "EyesHolo" },
      { name: "MouthHolo" },
      { name: "EarringsHolo" },
      { name: "AccessoriesHolo" },
      { name: "HeadHolo" },
      { name: "FacewearHolo" },
      { name: "CompanionHolo" },
    ],
  },
];

const shuffleLayerConfigurations = true;
const debugLogs = true;

const emptyLayerName = "NONE"; // must match the empty trait filename

/*********************
 * Rules — INCOMPATIBLES ONLY
 * Use clean filenames (no "#weights", no layer prefixes). The key item must live
 * in a layer that appears earlier than any items it blocks.
 *********************/
const incompatible = {
  // Cookie mouth conflicts
  "Cookie": ["Long Bun", "Long", "Man Bun", "Space Riders Helmet"],

  // Rose Flower conflicts
  "Rose Flower": [
    "Bear", "Long Blue", "Long", "Mafia", "Man Bun", "Pimp Hat", "Space Riders Helmet",
  ],

  // Ring Chains conflict
  "Ring Chains": ["Turtleneck", "Messy"],

  // Boxhead conflicts (blocks all facewear & some extras)
  "Boxhead": [
    "Rocket Toy", "Dress Shirt 2", "Motor Helmet",
    "Monocle","Punk Glasses","Reading Glasses","Rounded Glasses",
    "Electro Glasses","Hexagonal Glasses","Space Rebreather","Skull Mask",
    "Snow Goggles","Future Vision","Blindfold"
  ],

  // Motor Helmet conflicts
  "Motor Helmet": ["Cat Skull Mask", "Space Rebreather", "Saber"],

  // Dress Jacket conflict
  "Dress Jacket": ["Oni Mask"],

  // Space Riders Helmet conflicts
  "Space Riders Helmet": [
    "Sammich","Pimp Hat","Power Bear","Crimson","Flurry","HL Cap","Locs",
    "Long Bun","Long","Mafia","Man Bun","Messy","Motor Helmet","Oni Mask",
    "Plain","Short","Victor",
  ],

  // Shadow Sword conflict
  "Shadow Sword": ["Plain"],

  // Puffy Penguin conflicts
  "Puffy Penguin": [
    "Hoodie","Shirt","Suit 1","Suit 2","Suit 3","Turtleneck","Smoke Pipe","Ronin Hat",
  ],

  // Blindfold conflicts
  "Blindfold": [
    "Monocle","Punk Glasses","Reading Glasses","Rounded Glasses",
    "Electro Glasses","Future Vision","Hexagonal Glasses","Slime",
  ],

  // Snow Goggles conflict
  "Snow Goggles": ["Future Vision"],

  // Sushi conflicts
  "Sushi": ["Long Bun","Long","Man Bun","Motor Helmet","Oni Mask","Space Riders Helmet"],

  // Short hair conflicts
  "Short": [
    "Eye Patch","Monocle","Punk Glasses","Reading Glasses",
    "Rounded Glasses","Electro Glasses","Future Vision","Hexagonal Glasses",
  ],

  // Tree Blade conflict
  "Tree Blade": ["Ronin Hat"],

  // Smoker conflicts
  "Smoker": [
    "Crimson","Long","Mafia","Man Bun","Motor Helmet","Pimp Hat",
    "Space Riders Helmet","Cig","Smoke Pipe","Space Rebreather",
  ],

  // SR Bucket Hat conflict
  "SR Bucket Hat": ["Ramen", "Space Riders Helmet"],
};

/*********************
 * Keep this defined (empty) so art-engine doesn't crash looking for it.
 *********************/
const forcedCombinations = {};

const traitValueOverrides = {};
const extraMetadata = {};
const extraAttributes = () => [];

const hashImages = true;
const rarityDelimiter = "#";
const uniqueDnaTorrance = 100000; // more headroom near max combos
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
  forcedCombinations,   // keep exported (empty) so engine logic is happy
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
