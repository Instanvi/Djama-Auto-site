'use client';

import { useState, useEffect } from 'react';
import { X, Upload, Image as ImageIcon } from '@phosphor-icons/react/dist/ssr';

interface ListingData {
  id?: number;
  image: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  transmission: string;
  fuel: string;
  status: 'published' | 'draft';
}

interface AddListingModalProps {
  listing: ListingData | null;
  onClose: () => void;
  onSave: (data: ListingData) => void;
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

const transmissions = ['Automatique', 'Manuelle'];
const fuels = ['Essence', 'Diesel', 'Hybride', 'Électrique', 'GPL'];

export default function AddListingModal({ listing, onClose, onSave }: AddListingModalProps) {
  const [formData, setFormData] = useState<ListingData>({
    image: listing?.image || '/vehicles/placeholder.jpg',
    make: listing?.make || '',
    model: listing?.model || '',
    year: listing?.year || new Date().getFullYear(),
    price: listing?.price || 0,
    mileage: listing?.mileage || 0,
    transmission: listing?.transmission || 'Automatique',
    fuel: listing?.fuel || 'Essence',
    status: listing?.status || 'draft'
  });

  const [imagePreview, setImagePreview] = useState<string | null>(listing?.image || null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setFormData({ ...formData, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof ListingData, value: any) => {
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
              {/* Image Upload */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-ink">
                  Photo du Véhicule
                </label>
                <div className="flex items-start gap-4">
                  {/* Preview */}
                  <div className="relative h-32 w-48 flex-shrink-0 overflow-hidden rounded-lg border-2 border-dashed border-line bg-paper">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ImageIcon className="h-8 w-8 text-muted" weight="duotone" />
                      </div>
                    )}
                  </div>

                  {/* Upload Button */}
                  <div className="flex-1">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper">
                      <Upload className="h-4 w-4" weight="bold" />
                      Télécharger une photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                    <p className="mt-2 text-xs text-muted">
                      JPG, PNG ou WebP • Max 5 MB
                    </p>
                  </div>
                </div>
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
                    placeholder="ex: RX 2022"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              {/* Year and Price Row */}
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
                  <label htmlFor="price" className="mb-2 block text-sm font-semibold text-ink">
                    Prix (FCFA)
                  </label>
                  <input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => handleChange('price', parseInt(e.target.value))}
                    placeholder="28500000"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              {/* Mileage and Transmission Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="mileage" className="mb-2 block text-sm font-semibold text-ink">
                    Kilométrage
                  </label>
                  <input
                    id="mileage"
                    type="number"
                    value={formData.mileage}
                    onChange={(e) => handleChange('mileage', parseInt(e.target.value))}
                    placeholder="39000"
                    required
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>

                <div>
                  <label htmlFor="transmission" className="mb-2 block text-sm font-semibold text-ink">
                    Transmission
                  </label>
                  <select
                    id="transmission"
                    value={formData.transmission}
                    onChange={(e) => handleChange('transmission', e.target.value)}
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  >
                    {transmissions.map(trans => (
                      <option key={trans} value={trans}>{trans}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Fuel Type */}
              <div>
                <label htmlFor="fuel" className="mb-2 block text-sm font-semibold text-ink">
                  Carburant
                </label>
                <select
                  id="fuel"
                  value={formData.fuel}
                  onChange={(e) => handleChange('fuel', e.target.value)}
                  className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                >
                  {fuels.map(fuel => (
                    <option key={fuel} value={fuel}>{fuel}</option>
                  ))}
                </select>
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
                      onChange={(e) => handleChange('status', e.target.value)}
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
                      onChange={(e) => handleChange('status', e.target.value)}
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
