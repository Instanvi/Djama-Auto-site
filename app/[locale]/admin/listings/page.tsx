'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Plus, MagnifyingGlass, PencilSimple, Trash, Eye, EyeSlash, SignOut } from '@phosphor-icons/react/dist/ssr';
import AddListingModal from '@/components/AddListingModal';

// Define the listing type
interface ListingData {
  id: number;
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

// Mock data for demonstration
const mockListings: ListingData[] = [
  {
    id: 1,
    image: '/vehicles/lexus-rx-2022.jpg',
    make: 'Lexus',
    model: 'RX 2022',
    year: 2022,
    price: 28500000,
    mileage: 39000,
    transmission: 'Automatique',
    fuel: 'Hybride',
    status: 'published'
  },
  {
    id: 2,
    image: '/vehicles/mercedes-gle-2021.jpg',
    make: 'Mercedes-Benz',
    model: 'GLE 350d',
    year: 2021,
    price: 32000000,
    mileage: 45000,
    transmission: 'Automatique',
    fuel: 'Diesel',
    status: 'published'
  },
  {
    id: 3,
    image: '/vehicles/toyota-land-cruiser-2023.jpg',
    make: 'Toyota',
    model: 'Land Cruiser V8',
    year: 2023,
    price: 45000000,
    mileage: 12000,
    transmission: 'Automatique',
    fuel: 'Essence',
    status: 'draft'
  },
  {
    id: 4,
    image: '/vehicles/range-rover-2022.jpg',
    make: 'Land Rover',
    model: 'Range Rover Sport',
    year: 2022,
    price: 38500000,
    mileage: 28000,
    transmission: 'Automatique',
    fuel: 'Diesel',
    status: 'published'
  }
];

export default function AdminListingsPage() {
  const router = useRouter();
  const [listings, setListings] = useState<ListingData[]>(mockListings);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingListing, setEditingListing] = useState<ListingData | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check authentication and load listings from localStorage
  useEffect(() => {
    const checkAuth = () => {
      const session = localStorage.getItem('djama_session');
      
      if (!session) {
        router.push('/login?redirect=/admin/listings');
        return;
      }

      try {
        const { expiresAt, role } = JSON.parse(session);
        
        // Check if session expired
        if (Date.now() > expiresAt) {
          localStorage.removeItem('djama_session');
          router.push('/login?redirect=/admin/listings');
          return;
        }

        // Check if user has admin role
        if (role !== 'admin') {
          router.push('/'); // Regular users can't access admin panel
          return;
        }

        setIsAuthenticated(true);
        
        // Load listings from localStorage
        const savedListings = localStorage.getItem('djama_listings');
        if (savedListings) {
          setListings(JSON.parse(savedListings));
        }
      } catch (error) {
        console.error('Auth error:', error);
        router.push('/login?redirect=/admin/listings');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  // Save listings to localStorage whenever they change
  useEffect(() => {
    if (isAuthenticated && listings.length > 0) {
      localStorage.setItem('djama_listings', JSON.stringify(listings));
    }
  }, [listings, isAuthenticated]);

  const handleLogout = () => {
    localStorage.removeItem('djama_session');
    router.push('/login');
  };

  const filteredListings = listings.filter(listing =>
    `${listing.make} ${listing.model}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce véhicule ?')) {
      setListings(listings.filter(l => l.id !== id));
    }
  };

  const handleEdit = (listing: ListingData) => {
    setEditingListing(listing);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingListing(null);
    setIsModalOpen(true);
  };

  const toggleStatus = (id: number) => {
    setListings(listings.map(l =>
      l.id === id
        ? { ...l, status: l.status === 'published' ? 'draft' : 'published' }
        : l
    ));
  };

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper">
        <div className="text-center">
          <div className="mb-4 text-lg font-semibold text-ink">Chargement...</div>
        </div>
      </div>
    );
  }

  // Don't render anything if not authenticated (redirect will happen)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-paper">
      {/* Header */}
      <div className="bg-sheet text-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Gestion des Annonces</h1>
              <p className="mt-1 text-sm text-sheet-muted">
                Gérez les véhicules disponibles sur votre site
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-sheet-line bg-sheet-raised px-4 py-2 text-sm font-semibold transition-colors hover:bg-sheet-line"
            >
              <SignOut className="h-4 w-4" weight="bold" />
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Actions Bar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <MagnifyingGlass className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" weight="regular" />
            <input
              type="text"
              placeholder="Rechercher un véhicule..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-line bg-white py-2 pl-10 pr-4 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>

          {/* Add Button */}
          <button
            onClick={handleAddNew}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-strong"
          >
            <Plus className="h-5 w-5" weight="bold" />
            Ajouter un Véhicule
          </button>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-line bg-paper-raised">
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                    Véhicule
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                    Année
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                    Prix (FCFA)
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                    Kilométrage
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                    Statut
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredListings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted">
                      {searchTerm ? 'Aucun véhicule trouvé' : 'Aucun véhicule ajouté'}
                    </td>
                  </tr>
                ) : (
                  filteredListings.map((listing) => (
                    <tr key={listing.id} className="transition-colors hover:bg-paper">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-md bg-paper">
                            <Image
                              src={listing.image}
                              alt={`${listing.make} ${listing.model}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-semibold text-ink">
                              {listing.make}
                            </div>
                            <div className="text-sm text-muted">
                              {listing.model}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-ink">
                        {listing.year}
                      </td>
                      <td className="px-4 py-4 text-sm font-semibold text-ink">
                        {listing.price.toLocaleString('fr-FR')}
                      </td>
                      <td className="px-4 py-4 text-sm text-muted">
                        {listing.mileage.toLocaleString('fr-FR')} km
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => toggleStatus(listing.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                            listing.status === 'published'
                              ? 'bg-brand-soft text-brand-strong hover:bg-brand hover:text-on-brand'
                              : 'bg-line text-muted hover:bg-muted hover:text-white'
                          }`}
                        >
                          {listing.status === 'published' ? (
                            <>
                              <Eye className="h-3 w-3" weight="bold" />
                              Publié
                            </>
                          ) : (
                            <>
                              <EyeSlash className="h-3 w-3" weight="bold" />
                              Brouillon
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(listing)}
                            className="rounded-lg p-2 text-muted transition-colors hover:bg-brand-soft hover:text-brand"
                            title="Modifier"
                          >
                            <PencilSimple className="h-4 w-4" weight="bold" />
                          </button>
                          <button
                            onClick={() => handleDelete(listing.id)}
                            className="rounded-lg p-2 text-muted transition-colors hover:bg-accent/10 hover:text-accent"
                            title="Supprimer"
                          >
                            <Trash className="h-4 w-4" weight="bold" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-4 text-sm text-muted">
          {filteredListings.length} véhicule{filteredListings.length > 1 ? 's' : ''}{' '}
          {searchTerm && `sur ${listings.length}`}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <AddListingModal
          listing={editingListing}
          onClose={() => {
            setIsModalOpen(false);
            setEditingListing(null);
          }}
          onSave={(data) => {
            if (editingListing) {
              // Update existing
              setListings(listings.map(l =>
                l.id === editingListing.id ? { ...l, ...data } : l
              ));
            } else {
              // Add new
              const newListing = {
                ...data,
                id: Math.max(...listings.map(l => l.id)) + 1
              };
              setListings([...listings, newListing]);
            }
            setIsModalOpen(false);
            setEditingListing(null);
          }}
        />
      )}
    </div>
  );
}
