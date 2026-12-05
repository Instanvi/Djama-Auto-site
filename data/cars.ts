/**
 * Demo fleet. Replace a photo, price, or spec here — the pages read this list
 * and do not need a layout change. Image URLs can be remote stock photos or
 * files under public/cars (for example "/cars/prado.jpg").
 */
export type Fuel = "petrol" | "diesel" | "hybrid";
export type Transmission = "automatic" | "manual";
export type Condition = "used";

export type Car = {
  slug: string;
  make: string;
  model: string;
  year: number;
  engineCc: number;
  transmission: Transmission;
  fuel: Fuel;
  mileageKm: number;
  condition: Condition;
  /** Vehicle price in FCFA. Duty in the demo is a percentage of this figure. */
  priceFcfa: number;
  /** Sea freight to Douala, stored per car so it stays obvious and editable. */
  freightFcfa: number;
  fiscalHp: number;
  images: string[];
};

export const cars: Car[] = [
  {
    slug: "toyota-land-cruiser-prado-2022",
    make: "Toyota",
    model: "Land Cruiser Prado",
    year: 2022,
    engineCc: 2700,
    transmission: "automatic",
    fuel: "diesel",
    mileageKm: 48000,
    condition: "used",
    priceFcfa: 28_500_000,
    freightFcfa: 1_800_000,
    fiscalHp: 16,
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "toyota-hilux-2023",
    make: "Toyota",
    model: "Hilux",
    year: 2023,
    engineCc: 2393,
    transmission: "manual",
    fuel: "diesel",
    mileageKm: 32000,
    condition: "used",
    priceFcfa: 22_000_000,
    freightFcfa: 1_600_000,
    fiscalHp: 12,
    images: [
      "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1605893477799-b99e3b8b93fe?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "mercedes-benz-c-class-2023",
    make: "Mercedes-Benz",
    model: "C-Class",
    year: 2023,
    engineCc: 1991,
    transmission: "automatic",
    fuel: "petrol",
    mileageKm: 21000,
    condition: "used",
    priceFcfa: 24_500_000,
    freightFcfa: 1_450_000,
    fiscalHp: 11,
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "hyundai-tucson-2024",
    make: "Hyundai",
    model: "Tucson",
    year: 2024,
    engineCc: 1999,
    transmission: "automatic",
    fuel: "petrol",
    mileageKm: 14000,
    condition: "used",
    priceFcfa: 18_500_000,
    freightFcfa: 1_350_000,
    fiscalHp: 10,
    images: [
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "toyota-rav4-2021",
    make: "Toyota",
    model: "RAV4",
    year: 2021,
    engineCc: 2487,
    transmission: "automatic",
    fuel: "hybrid",
    mileageKm: 61000,
    condition: "used",
    priceFcfa: 16_800_000,
    freightFcfa: 1_400_000,
    fiscalHp: 10,
    images: [
      "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "nissan-x-trail-2024",
    make: "Nissan",
    model: "X-Trail",
    year: 2024,
    engineCc: 1997,
    transmission: "automatic",
    fuel: "petrol",
    mileageKm: 18000,
    condition: "used",
    priceFcfa: 17_400_000,
    freightFcfa: 1_350_000,
    fiscalHp: 10,
    images: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "kia-sportage-2023",
    make: "Kia",
    model: "Sportage",
    year: 2023,
    engineCc: 1999,
    transmission: "automatic",
    fuel: "petrol",
    mileageKm: 27000,
    condition: "used",
    priceFcfa: 17_900_000,
    freightFcfa: 1_350_000,
    fiscalHp: 10,
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1542362567-48480f0e0b1d?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "lexus-rx-2022",
    make: "Lexus",
    model: "RX",
    year: 2022,
    engineCc: 2494,
    transmission: "automatic",
    fuel: "hybrid",
    mileageKm: 39000,
    condition: "used",
    priceFcfa: 26_200_000,
    freightFcfa: 1_550_000,
    fiscalHp: 14,
    images: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=80",
    ],
  },
];

export function getCar(slug: string): Car | undefined {
  return cars.find((car) => car.slug === slug);
}

export function getMakes(): string[] {
  return [...new Set(cars.map((car) => car.make))];
}
