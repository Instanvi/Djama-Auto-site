"use client";

import { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import type { Car } from "@/data/cars";
import CarDetail from "./CarDetail";

interface AdminListing extends Car {
  id: number;
  status: 'published' | 'draft';
}

interface CarDetailClientProps {
  slug: string;
  initialCar: Car | null;
}

export default function CarDetailClient({ slug, initialCar }: CarDetailClientProps) {
  const [car, setCar] = useState<Car | null>(initialCar);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedListings = localStorage.getItem('djama_listings');
      if (savedListings) {
        const listings: AdminListing[] = JSON.parse(savedListings);
        
        // Find the car by slug, only if it's published
        const foundListing = listings.find(
          listing => listing.slug === slug && listing.status === 'published'
        );
        
        if (foundListing) {
          // Remove admin fields
          const { id, status, ...carData } = foundListing;
          setCar(carData);
        } else if (!initialCar) {
          // Car not found in localStorage and no initial car from static data
          setCar(null);
        }
      }
    } catch (error) {
      console.error('Error loading car from localStorage:', error);
      // Keep initial car if there's an error
    } finally {
      setLoading(false);
    }
  }, [slug, initialCar]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <div className="text-muted">Chargement...</div>
      </div>
    );
  }

  if (!car) {
    notFound();
  }

  return <CarDetail car={car} />;
}
