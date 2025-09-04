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
  // ------------------- 1/1 BLOCK (editions #1–#4) -------------------
  {
    // Put your finished PNGs in layers/OneOfOnes/
    // Hypers Drifter, Oni Flame, Shadow, Space Rider
    growEditionSizeTo: 4, // <-- number of files in layers/OneOfOnes
    namePrefix: "Drifter",
    layersOrder: [{ name: "OneOfOnes" }], // nothing else stacks on top
  },

  // ------------------- LIGHT FAMILY -------------------
  {
    growEditionSizeTo: 4 + 740, // cumulative
    namePrefix: "Drifter",
    layersOrder: [
      { name: "Background" },
      { name: "OffhandLight" },     // NONE for ~35%
      { name: "BaseLight" },
      { name: "ClothesLight" },
      { name: "EyesLight" },
      { name: "MouthLight" },
      { name: "EarringsLight" },    // NONE for ~40%
      { name: "AccessoriesLight" }, // NONE for ~50%
      { name: "HeadLight" },
      { name: "FacewearLight" },    // NONE for ~35%
      { name: "CompanionLight" },   // NONE for ~15%
    ],
  },

  // ------------------- DARK FAMILY -------------------
  {
    growEditionSizeTo: 4 + 740 + 740, // cumulative ( = 1484 )
    namePrefix: "Drifter",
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

  // ------------------- HOLO FAMILY -------------------
  {
    growEditionSizeTo: 2222, // cumulative final
    namePrefix: "Drifter",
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

// Keep 1/1s at the start (editions #1–#4)
const shuffleLayerConfigurations = false;

const debugLogs = true;
const emptyLayerName = "NONE"; // must match the empty trait filename

/*********************
 * Rules — INCOMPATIBLES ONLY
 * Use clean filenames (no "#weights", no layer prefixes). The key item must live
 * in a layer that appears earlier than any items it blocks.
 *********************/
const incompatible = {
  // Cookie mouth conflicts
  "Cookie": ["Cat Skull Mask", "Long Bun", "Long", "Man Bun", "Space Riders Helmet"],

  // Rose Flower conflicts
  "Rose Flower": [
    "Bear", "Long Blue", "Long", "Mafia", "Man Bun", "Pimp Hat", "Space Riders Helmet",
  ],

  // Space Riders Helmet conflict (note spelling in your files)
  "Space Riders Helemet": [
    "Monocle", "Punk Glasses", "Reading Glasses", "Rounded Glasses",
    "Cat Skull Mask", "Electro Glasses", "Space Rebreather", "Future Vision",
    "Hexagonal Glasses", "Rocketman Glasses"
  ],

  // Boxhead conflicts (blocks all facewear)
  "Boxhead": [
    "Monocle", "Punk Glasses", "Reading Glasses", "Rounded Glasses",
    "Cat Skull Mask", "Electro Glasses", "Space Rebreather", "Future Vision",
    "Hexagonal Glasses", "Rocketman Glasses"
  ],

  // Motor Helmet conflicts
  "Motor Helmet": ["Cat Skull Mask", "Space Rebreather"],

  // Power (from your sheet)
  "Power": [
    "Cat Skull Mask", "Bear", "Crimson", "Flurry", "HL Hat", "Locs",
    "Long Bun", "Long", "Mafia", "Man Bun", "Messy", "Motor Helmet", "Oni Mask",
    "Pimp Hat", "Plain", "Short", "Space Riders Helmet", "Victor"
  ],

  // Puffy Penguin conflicts
  "Puffy Penguin": [
    "Hoodie","Shirt","Suit 1","Suit 2","Suit 3","Turtleneck","Smoke Pipe",
  ],

  // Blindfold conflicts
  "Blindfold": [
    "Monocle", "Punk Glasses", "Reading Glasses", "Rounded Glasses",
    "Electro Glasses", "Future Vision", "Hexagonal Glasses", "Rocketman Glasses"
  ],

  // Eye Patch conflicts
  "Eye Patch": [
    "Monocle", "Punk Glasses", "Reading Glasses", "Rounded Glasses",
    "Electro Glasses", "Future Vision", "Hexagonal Glasses", "Rocketman Glasses"
  ],

  // Smoker conflicts
  "Smoker": [
    "Crimson","Long","Mafia","Man Bun","Motor Helmet","Pimp Hat",
    "Space Riders Helmet","Cig","Smoke Pipe","Space Rebreather",
  ],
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
