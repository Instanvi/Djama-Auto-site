'use client';

import { useState, useEffect } from 'react';
import { X, Upload, Image as ImageIcon, Trash } from '@phosphor-icons/react/dist/ssr';
import type { Car, Fuel, Transmission, Condition } from '@/data/cars';
import type { AdminListing } from '@/app/[locale]/admin/listings/page';

interface AddListingModalProps {
  listing: AdminListing | null;
  onClose: () => void;
  onSave: (data: Omit<AdminListing, 'id'>) => void;
}

const makes = [
  'Audi',
  'BMW',
  'Chevrolet',
  'Ford',
  'Honda',
  'Hyundai',
  'Kia',
  'Land Rover',
  'Lexus',
  'Mercedes-Benz',
  'Nissan',
  'Porsche',
  'Range Rover',
  'Toyota',
  'Volkswagen',
  'Volvo'
];

const transmissions: { value: Transmission; label: string }[] = [
  { value: 'automatic', label: 'Automatique' },
  { value: 'manual', label: 'Manuelle' }
];

const fuels: { value: Fuel; label: string }[] = [
  { value: 'petrol', label: 'Essence' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'hybrid', label: 'Hybride' }
];

export default function AddListingModal({ listing, onClose, onSave }: AddListingModalProps) {
  const [formData, setFormData] = useState<Omit<AdminListing, 'id'>>({
    slug: listing?.slug || '',
    make: listing?.make || '',
    model: listing?.model || '',
    year: listing?.year || new Date().getFullYear(),
    engineCc: listing?.engineCc || 2000,
    transmission: listing?.transmission || 'automatic',
    fuel: listing?.fuel || 'petrol',
    mileageKm: listing?.mileageKm || 0,
    condition: listing?.condition || 'used',
    priceFcfa: listing?.priceFcfa || 0,
    freightFcfa: listing?.freightFcfa || 1_500_000,
    fiscalHp: listing?.fiscalHp || 10,
    images: listing?.images || [],
    status: listing?.status || 'draft'
  });

  const [imagePreviews, setImagePreviews] = useState<string[]>(listing?.images || []);

  // Generate slug from make and model
  useEffect(() => {
    if (formData.make && formData.model && formData.year) {
      const slug = `${formData.make}-${formData.model}-${formData.year}`
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]/g, '');
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.make, formData.model, formData.year]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          setImagePreviews(prev => [...prev, result]);
          setFormData(prev => ({ ...prev, images: [...prev.images, result] }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
    setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof Omit<AdminListing, 'id'>, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-scrim"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-2xl rounded-xl bg-white shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <h2 className="text-xl font-bold text-ink">
              {listing ? 'Modifier le Véhicule' : 'Ajouter un Véhicule'}
            </h2>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-muted transition-colors hover:bg-paper hover:text-ink"
            >
              <X className="h-5 w-5" weight="bold" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-5">
              {/* Image Upload - Multiple */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-ink">
                  Photos du Véhicule
                </label>
                
                {/* Image Previews */}
                <div className="mb-3 grid grid-cols-4 gap-3">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative h-24 overflow-hidden rounded-lg border-2 border-line bg-paper">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute right-1 top-1 rounded-md bg-accent p-1 text-white transition-colors hover:bg-accent/90"
                      >
                        <Trash className="h-3 w-3" weight="bold" />
                      </button>
                    </div>
                  ))}
                  
                  {/* Empty slots */}
                  {imagePreviews.length === 0 && (
                    <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-line bg-paper">
                      <ImageIcon className="h-6 w-6 text-muted" weight="duotone" />
                    </div>
                  )}
                </div>

                {/* Upload Button */}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper">
                  <Upload className="h-4 w-4" weight="bold" />
                  Ajouter des photos
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
                <p className="mt-2 text-xs text-muted">
                  JPG, PNG ou WebP • Max 5 MB par photo • Plusieurs photos recommandées
                </p>
              </div>

              {/* Make and Model Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="make" className="mb-2 block text-sm font-semibold text-ink">
                    Marque
                  </label>
                  <select
                    id="make"
                    value={formData.make}
                    onChange={(e) => handleChange('make', e.target.value)}
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  >
                    <option value="">Sélectionner...</option>
                    {makes.map(make => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="model" className="mb-2 block text-sm font-semibold text-ink">
                    Modèle
                  </label>
                  <input
                    id="model"
                    type="text"
                    value={formData.model}
                    onChange={(e) => handleChange('model', e.target.value)}
                    placeholder="ex: Land Cruiser Prado"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              {/* Year and Engine CC Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="year" className="mb-2 block text-sm font-semibold text-ink">
                    Année
                  </label>
                  <input
                    id="year"
                    type="number"
                    value={formData.year}
                    onChange={(e) => handleChange('year', parseInt(e.target.value))}
                    min="1990"
                    max={new Date().getFullYear() + 1}
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>

                <div>
                  <label htmlFor="engineCc" className="mb-2 block text-sm font-semibold text-ink">
                    Cylindrée (cc)
                  </label>
                  <input
                    id="engineCc"
                    type="number"
                    value={formData.engineCc}
                    onChange={(e) => handleChange('engineCc', parseInt(e.target.value))}
                    placeholder="2700"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              {/* Price and Freight Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="priceFcfa" className="mb-2 block text-sm font-semibold text-ink">
                    Prix (FCFA)
                  </label>
                  <input
                    id="priceFcfa"
                    type="number"
                    value={formData.priceFcfa}
                    onChange={(e) => handleChange('priceFcfa', parseInt(e.target.value))}
                    placeholder="28500000"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>

                <div>
                  <label htmlFor="freightFcfa" className="mb-2 block text-sm font-semibold text-ink">
                    Fret Maritime (FCFA)
                  </label>
                  <input
                    id="freightFcfa"
                    type="number"
                    value={formData.freightFcfa}
                    onChange={(e) => handleChange('freightFcfa', parseInt(e.target.value))}
                    placeholder="1800000"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              {/* Mileage and Fiscal HP Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="mileageKm" className="mb-2 block text-sm font-semibold text-ink">
                    Kilométrage (km)
                  </label>
                  <input
                    id="mileageKm"
                    type="number"
                    value={formData.mileageKm}
                    onChange={(e) => handleChange('mileageKm', parseInt(e.target.value))}
                    placeholder="48000"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>

                <div>
                  <label htmlFor="fiscalHp" className="mb-2 block text-sm font-semibold text-ink">
                    CV Fiscaux
                  </label>
                  <input
                    id="fiscalHp"
                    type="number"
                    value={formData.fiscalHp}
                    onChange={(e) => handleChange('fiscalHp', parseInt(e.target.value))}
                    placeholder="16"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              {/* Transmission and Fuel Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="transmission" className="mb-2 block text-sm font-semibold text-ink">
                    Transmission
                  </label>
                  <select
                    id="transmission"
                    value={formData.transmission}
                    onChange={(e) => handleChange('transmission', e.target.value as Transmission)}
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  >
                    {transmissions.map(trans => (
                      <option key={trans.value} value={trans.value}>{trans.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="fuel" className="mb-2 block text-sm font-semibold text-ink">
                    Carburant
                  </label>
                  <select
                    id="fuel"
                    value={formData.fuel}
                    onChange={(e) => handleChange('fuel', e.target.value as Fuel)}
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  >
                    {fuels.map(fuel => (
                      <option key={fuel.value} value={fuel.value}>{fuel.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-ink">
                  Statut
                </label>
                <div className="flex gap-4">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="status"
                      value="draft"
                      checked={formData.status === 'draft'}
                      onChange={(e) => handleChange('status', e.target.value as 'draft' | 'published')}
                      className="h-4 w-4 border-line text-brand focus:ring-brand"
                    />
                    <span className="text-sm text-ink">Brouillon</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="status"
                      value="published"
                      checked={formData.status === 'published'}
                      onChange={(e) => handleChange('status', e.target.value as 'draft' | 'published')}
                      className="h-4 w-4 border-line text-brand focus:ring-brand"
                    />
                    <span className="text-sm text-ink">Publié</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex items-center justify-end gap-3 border-t border-line pt-6">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-line bg-white px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-paper"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-strong"
              >
                {listing ? 'Enregistrer' : 'Ajouter'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
