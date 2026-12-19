export interface HarvestLotPreview {
  id: string;
  title: string;
  cropCategory: "Vegetables" | "Paddy & Grains" | "Fruits" | "Spices";
  district: string;
  farmName: string;
  grade: "Grade A" | "Export Grade" | "Surplus Rescue";
  pricePerKgLkr: number;
  availableKg: number;
  isSurplus: boolean;
  countdownLabel: string;
  harvestedWindow: string;
}

export const FEATURED_HARVEST_LOTS: HarvestLotPreview[] = [
  {
    id: "lot-dambulla-onion",
    title: "Dambulla Red Shallots",
    cropCategory: "Vegetables",
    district: "Dambulla",
    farmName: "Rajarata Cooperative Plot 14",
    grade: "Grade A",
    pricePerKgLkr: 320,
    availableKg: 850,
    isSurplus: false,
    countdownLabel: "36h window",
    harvestedWindow: "Picked this morning",
  },
  {
    id: "lot-nuwara-eliya-carrot",
    title: "Upcountry Washed Carrots",
    cropCategory: "Vegetables",
    district: "Nuwara Eliya",
    farmName: "Kandapola Terrace Growers",
    grade: "Surplus Rescue",
    pricePerKgLkr: 165,
    availableKg: 420,
    isSurplus: true,
    countdownLabel: "05h 40m",
    harvestedWindow: "Surplus dispatch today",
  },
  {
    id: "lot-polonnaruwa-samba",
    title: "Keeri Samba Paddy Lot",
    cropCategory: "Paddy & Grains",
    district: "Polonnaruwa",
    farmName: "Parakrama Tank Farmers Guild",
    grade: "Export Grade",
    pricePerKgLkr: 245,
    availableKg: 2400,
    isSurplus: false,
    countdownLabel: "4d window",
    harvestedWindow: "Sun-dried · 13% moisture",
  },
  {
    id: "lot-matale-pepper",
    title: "Matale Black Peppercorns",
    cropCategory: "Spices",
    district: "Matale",
    farmName: "Knuckles Foothill Estate",
    grade: "Export Grade",
    pricePerKgLkr: 1850,
    availableKg: 140,
    isSurplus: false,
    countdownLabel: "7d window",
    harvestedWindow: "Single-origin highland",
  },
  {
    id: "lot-hambantota-papaya",
    title: "Red Lady Papaya Crate Lot",
    cropCategory: "Fruits",
    district: "Hambantota",
    farmName: "Walawe Basin Orchards",
    grade: "Surplus Rescue",
    pricePerKgLkr: 110,
    availableKg: 610,
    isSurplus: true,
    countdownLabel: "08h 15m",
    harvestedWindow: "Ripe for 48h consumption",
  },
  {
    id: "lot-kurunegala-coconut",
    title: "Dehusked Mature Coconuts",
    cropCategory: "Fruits",
    district: "Kurunegala",
    farmName: "Wayamba Smallholder Collective",
    grade: "Grade A",
    pricePerKgLkr: 145,
    availableKg: 1200,
    isSurplus: false,
    countdownLabel: "5d window",
    harvestedWindow: "Sorted 650g+ avg",
  },
];
