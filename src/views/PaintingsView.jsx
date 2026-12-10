import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import PaintingFilters from '../components/PaintingFilters';
import PaintingResults from '../components/PaintingResults';

export default function PaintingsView({ onSelectPainting }) {
  const [allPaintings, setAllPaintings] = useState([]);
  const [filteredPaintings, setFilteredPaintings] = useState([]);
  const [artists, setArtists] = useState([]);
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllData() {
      try {
        setLoading(true);

        // Fetch paintings, artists, and galleries in parallel
        const [paintingRes, artistRes, galleryRes] = await Promise.all([
          supabase.from('paintings').select('*'),
          supabase.from('artist').select('artistId, firstName, lastName').order('lastName', { ascending: true }),
          supabase.from('galleries').select('galleryId, galleryName').order('galleryName', { ascending: true }),
        ]);

        const artistList = artistRes.data || [];
        const galleryList = galleryRes.data || [];
        setArtists(artistList);
        setGalleries(galleryList);

        // Lookup maps for artistName and galleryName
        const artistMap = {};
        artistList.forEach((a) => {
          artistMap[a.artistId] = `${a.firstName || ''} ${a.lastName || ''}`.trim();
        });

        const galleryMap = {};
        galleryList.forEach((g) => {
          galleryMap[g.galleryId] = g.galleryName;
        });

        const enriched = (paintingRes.data || []).map((p) => ({
          ...p,
          artistName: artistMap[p.artistID] || 'Unknown Artist',
          galleryName: galleryMap[p.galleryID] || 'Unknown Gallery',
        }));

        setAllPaintings(enriched);
        setFilteredPaintings(enriched);
      } catch (err) {
        console.error('Error loading PaintingsView data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchAllData();
  }, []);

  const handleApplyFilter = (criteria) => {
    const results = allPaintings.filter((p) => {
      if (criteria.type === 'title') {
        if (!criteria.title.trim()) return true;
        return (p.title || '').toLowerCase().includes(criteria.title.trim().toLowerCase());
      }
      if (criteria.type === 'artist') {
        if (!criteria.artistId) return true;
        return String(p.artistID) === String(criteria.artistId);
      }
      if (criteria.type === 'gallery') {
        if (!criteria.galleryId) return true;
        return String(p.galleryID) === String(criteria.galleryId);
      }
      if (criteria.type === 'year') {
        const year = Number(p.yearOfWork);
        if (criteria.yearLess && year >= Number(criteria.yearLess)) return false;
        if (criteria.yearGreater && year <= Number(criteria.yearGreater)) return false;
        return true;
      }
      return true;
    });

    setFilteredPaintings(results);
  };

  const handleClearFilter = () => {
    setFilteredPaintings(allPaintings);
  };

  if (loading) {
    return (
      <main className="p-6 flex-1 flex items-center justify-center font-bold text-slate-600">
        Loading paintings from Supabase...
      </main>
    );
  }

  return (
    <main className="p-4 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Left Column: Painting Filters */}
      <div className="lg:col-span-3">
        <PaintingFilters
          artists={artists}
          galleries={galleries}
          onApplyFilter={handleApplyFilter}
          onClearFilter={handleClearFilter}
        />
      </div>

      {/* Right Column: Filtered & Sorted Paintings */}
      <div className="lg:col-span-9">
        <PaintingResults
          paintings={filteredPaintings}
          onSelectPainting={onSelectPainting}
        />
      </div>
    </main>
  );
}