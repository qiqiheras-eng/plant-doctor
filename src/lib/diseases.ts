import type { DiseaseInfo } from "./types";

export const DISEASES: DiseaseInfo[] = [
  {
    id: "anthracnose",
    name: "Anthracnose",
    scientificName: "Colletotrichum gloeosporioides",
    category: "disease",
    description:
      "Fungal disease affecting fruits and leaves, especially on avocado, mango, and chili. Marked by spreading dark brown to black lesions.",
    symptoms: [
      "Dark brown to black spots on fruit and leaves",
      "Lesions enlarge with concentric rings",
      "Fruit rots at the infected area",
      "Premature leaf drop",
    ],
    affectedPlants: ["Avocado", "Mango", "Chili", "Papaya", "Banana"],
    severity: "moderate",
    treatment: {
      organic: [
        "Spray neem leaf extract twice a week",
        "Apply Trichoderma sp. around the root zone",
        "Baking soda solution (1 tbsp + 1 L water + a few drops of soap), spray on leaves",
        "Prune and burn infected parts",
      ],
      chemical: [
        "Mancozeb 80% WP fungicide (2 g/L water)",
        "Propineb 70 WP fungicide (2 g/L water)",
        "Difenoconazole systemic fungicide for severe infections",
      ],
      prevention: [
        "Maintain airflow between plants",
        "Avoid overhead watering — water at the base",
        "Field sanitation: remove fallen leaves and fruit",
        "Balanced fertilization, avoid excess nitrogen",
      ],
    },
  },
  {
    id: "mealybug",
    name: "Mealybug",
    scientificName: "Pseudococcus spp.",
    category: "pest",
    description:
      "Small white cottony insects that suck plant sap. Commonly found on shoots, leaf axils, and undersides of leaves.",
    symptoms: [
      "White cotton-like clusters on leaves and stems",
      "Yellowing and wrinkled leaves",
      "Stunted growth",
      "Sooty mold (black fungus) from honeydew secretions",
      "Many ants around the plant",
    ],
    affectedPlants: ["Avocado", "Citrus", "Orchid", "Cassava", "Houseplants"],
    severity: "moderate",
    treatment: {
      organic: [
        "Spray dish soap solution (1 tsp/L water) directly on colonies",
        "Neem oil 5 ml/L water, spray twice a week",
        "Wipe manually with 70% alcohol on cotton swab for small infestations",
        "Release natural predators: Cryptolaemus ladybeetles",
      ],
      chemical: [
        "Imidacloprid systemic insecticide (label rate)",
        "Profenofos contact insecticide for heavy infestations",
        "Horticultural (white) oil 2-3%",
      ],
      prevention: [
        "Routine inspection of shoots and leaf undersides",
        "Quarantine new plants before introducing",
        "Control ants that protect mealybugs",
        "Prune heavily infested parts",
      ],
    },
  },
  {
    id: "powdery-mildew",
    name: "Powdery Mildew",
    scientificName: "Erysiphe spp.",
    category: "disease",
    description:
      "Fungal disease forming a white powdery layer on leaf surfaces. Spreads quickly in humid conditions with poor airflow.",
    symptoms: [
      "White powdery coating on leaf surfaces",
      "Curling and yellowing leaves",
      "Stunted growth",
      "Flowers and fruit fail to form properly",
    ],
    affectedPlants: ["Cucumber", "Squash", "Rose", "Tomato", "Grape"],
    severity: "mild",
    treatment: {
      organic: [
        "Milk solution 1:10 with water, spray in the morning",
        "Baking soda solution (1 tsp + 1 L water + 1/2 tsp liquid soap)",
        "Garlic extract + water, spray twice a week",
        "Remove heavily infected leaves",
      ],
      chemical: [
        "Sulfur 80 WP fungicide",
        "Tebuconazole for systemic infection",
        "Hexaconazole 50 EC",
      ],
      prevention: [
        "Provide adequate plant spacing",
        "Prune overlapping foliage",
        "Water in the morning, avoid wetting leaves",
        "Balanced fertilization, avoid excess nitrogen",
      ],
    },
  },
  {
    id: "phytophthora-root-rot",
    name: "Phytophthora Root Rot",
    scientificName: "Phytophthora cinnamomi",
    category: "disease",
    description:
      "Highly destructive root rot in avocado and other woody perennials. Can kill plants if untreated.",
    symptoms: [
      "Wilting leaves even when soil is wet",
      "Yellowing and dropping leaves from the top",
      "Branch dieback from the tips",
      "Brown to black, brittle roots",
      "Stagnant growth",
    ],
    affectedPlants: ["Avocado", "Durian", "Rubber", "Pine", "Cacao"],
    severity: "severe",
    treatment: {
      organic: [
        "Apply Trichoderma harzianum to the root zone",
        "Improve soil drainage; add mature compost",
        "Use organic mulch to maintain stable moisture",
        "Apply mycorrhiza to strengthen the root system",
      ],
      chemical: [
        "Fosetyl-Aluminum (Aliette) systemic fungicide — drench at the root",
        "Metalaxyl 8% + Mancozeb 64% — soil drench at the base",
        "Phosphonic acid trunk injection for mature trees",
      ],
      prevention: [
        "Ensure perfect drainage; avoid waterlogging",
        "Plant on raised mounds or beds",
        "Use disease-free certified seedlings",
        "Avoid root injury during weeding",
      ],
    },
  },
  {
    id: "thrips",
    name: "Thrips",
    scientificName: "Thrips parvispinus",
    category: "pest",
    description:
      "Tiny elongated insects that suck sap from leaves and flowers. Vectors of plant viruses.",
    symptoms: [
      "Silvery streaks on leaves",
      "Leaves curling upward",
      "Premature flower drop",
      "Black specks (thrips droppings) on leaves",
      "Deformed or speckled fruit",
    ],
    affectedPlants: ["Chili", "Mango", "Onion", "Rose", "Orchid"],
    severity: "moderate",
    treatment: {
      organic: [
        "Install blue/yellow sticky traps",
        "Spray neem leaf extract (5 ml/L) in the morning or evening",
        "Apply Beauveria bassiana (entomopathogenic fungus)",
        "Soapy water spray for light infestations",
      ],
      chemical: [
        "Spinosad 25 SC insecticide",
        "Abamectin 18 EC for heavy infestations",
        "Imidacloprid systemic (rotate active ingredients)",
      ],
      prevention: [
        "Sanitize weeds around plants",
        "Reflective (silver) mulch to repel thrips",
        "Crop and insecticide rotation",
        "Monitor with sticky traps weekly",
      ],
    },
  },
  {
    id: "cercospora-leaf-spot",
    name: "Cercospora Leaf Spot",
    scientificName: "Cercospora spp.",
    category: "disease",
    description:
      "Fungal disease causing round spots with dark borders and lighter centers on leaves.",
    symptoms: [
      "Round spots with grey centers and brown-purple borders",
      "Spots merge into large necrotic areas",
      "Premature leaf drop",
      "Reduced fruit quality",
    ],
    affectedPlants: ["Banana", "Peanut", "Coffee", "Spinach", "Beet"],
    severity: "moderate",
    treatment: {
      organic: [
        "Spray compost tea once a week",
        "Baking soda + horticultural oil solution",
        "Papaya leaf extract spray on foliage",
        "Prune and destroy infected leaves",
      ],
      chemical: [
        "Chlorothalonil 75 WP",
        "Mancozeb 80 WP every 7-10 days",
        "Copper oxychloride for prevention",
      ],
      prevention: [
        "Crop rotation for 2-3 seasons",
        "Adequate plant spacing",
        "Use resistant varieties",
        "Sanitize crop residues after harvest",
      ],
    },
  },
  {
    id: "fall-armyworm",
    name: "Fall Armyworm",
    scientificName: "Spodoptera frugiperda",
    category: "pest",
    description:
      "Polyphagous caterpillar that feeds on many plant species. Active at night and can cause complete defoliation.",
    symptoms: [
      "Irregular holes in leaves",
      "Caterpillar frass on plant shoots",
      "Caterpillars hide in soil/whorl during the day",
      "Damage to corn whorls and ears",
    ],
    affectedPlants: ["Corn", "Rice", "Soybean", "Leafy vegetables", "Tomato"],
    severity: "severe",
    treatment: {
      organic: [
        "Apply Bacillus thuringiensis (Bt) when caterpillars are small",
        "Release Trichogramma sp. parasitoids",
        "Pheromone traps for adult moths",
        "Hand-pick caterpillars in the morning or evening",
      ],
      chemical: [
        "Emamectin Benzoate 5 SG insecticide",
        "Chlorantraniliprole 200 SC (Prevathon)",
        "Spinetoram 60 SC for active ingredient rotation",
      ],
      prevention: [
        "Plant simultaneously across the field",
        "Tillage to destroy pupae",
        "Trap crops (e.g. corn at field edges)",
        "Monitor with pheromone traps",
      ],
    },
  },
  {
    id: "nitrogen-deficiency",
    name: "Nitrogen Deficiency",
    category: "deficiency",
    description:
      "Lack of nitrogen causes uniform yellowing of older leaves first. Stunted growth.",
    symptoms: [
      "Uniform yellowing (chlorosis) of older leaves",
      "Slow, stunted growth",
      "Small, thin leaves",
      "Overall pale appearance",
    ],
    affectedPlants: ["All plants"],
    severity: "mild",
    treatment: {
      organic: [
        "Mature chicken manure (high N source)",
        "Green manure from legume crops",
        "Compost tea as a foliar feed",
        "Fish or seaweed waste extract",
      ],
      chemical: [
        "Urea 46% N fertilizer (rate per crop)",
        "Ammonium Sulfate (ZA)",
        "Balanced NPK with high N (e.g. 25-7-7)",
        "KNO3 foliar fertilizer",
      ],
      prevention: [
        "Balanced fertilization based on crop needs",
        "Periodic soil testing",
        "Add organic matter regularly",
        "Avoid nutrient leaching from heavy rains",
      ],
    },
  },
  {
    id: "healthy",
    name: "Healthy Plant",
    category: "healthy",
    description:
      "No significant pest or disease symptoms detected. The plant is in good condition.",
    symptoms: [
      "Fresh green leaves with good turgor",
      "Normal growth",
      "No abnormal spots, holes, or discoloration",
    ],
    affectedPlants: [],
    severity: "mild",
    treatment: {
      organic: [
        "Continue routine care: watering, mulching, organic fertilization",
        "Apply compost monthly",
      ],
      chemical: ["Scheduled NPK fertilization"],
      prevention: [
        "Weekly inspection",
        "Maintain sanitation around the plant",
        "Prune old branches and leaves",
        "Watch the weather and adjust watering",
      ],
    },
  },
];

export function getDiseaseById(id: string) {
  return DISEASES.find((d) => d.id === id);
}
