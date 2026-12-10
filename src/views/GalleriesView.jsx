import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import GalleryList from '../components/GalleryList';
import GalleryDetail from '../components/GalleryDetail';
import GalleryPaintings from '../components/GalleryPaintings';

export default function GalleriesView({
  favoriteGalleries = [],
  onAddFavoriteGallery,
  onSelectPainting,
}) {
  const [galleries, setGalleries] = useState([]);
  const [paintings, setPaintings] = useState([]);
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchGalleryData() {
      console.log('1. Starting Supabase fetch...');
      try {
        // 1. Fetch galleries first so the UI renders immediately
        const { data: galleryData, error: galleryError } = await supabase
          .from('galleries')
          .select('*')
          .order('galleryName', { ascending: true });

        console.log('2. Galleries response:', { count: galleryData?.length, galleryError });

        if (isMounted && galleryData && galleryData.length > 0) {
          setGalleries(galleryData);
          setSelectedGallery(galleryData[0]);
        }
      } catch (err) {
        console.error('Galleries fetch threw:', err);
      } finally {
        // Unlock the screen right away once galleries finish!
        if (isMounted) setLoading(false);
      }

      // 2. Fetch paintings and artists right after
      try {
        const [paintingRes, artistRes] = await Promise.all([
          supabase.from('paintings').select('*'),
          supabase.from('artist').select('artistId, firstName, lastName'),
        ]);

        console.log('3. Paintings & Artists response:', {
          paintingsCount: paintingRes.data?.length,
          paintingError: paintingRes.error,
          artistsCount: artistRes.data?.length,
          artistError: artistRes.error,
        });

        const artistMap = {};
        (artistRes.data || []).forEach((a) => {
          artistMap[a.artistId] = `${a.firstName || ''} ${a.lastName || ''}`.trim();
        });

        const formattedPaintings = (paintingRes.data || []).map((p) => ({
          ...p,
          artistName: artistMap[p.artistID] || 'Unknown Artist',
        }));

        if (isMounted) setPaintings(formattedPaintings);
      } catch (err) {
        console.error('Paintings/Artists fetch threw:', err);
      }
    }

    fetchGalleryData();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="p-6 flex-1 flex items-center justify-center font-bold text-slate-600">
        Loading galleries from Supabase...
      </main>
    );
  }

  const galleryPaintings = paintings.filter(
    (p) => p.galleryID === selectedGallery?.galleryId
  );

  const isFavorite = favoriteGalleries.some(
    (g) => g.galleryId === selectedGallery?.galleryId
  );

  return (
    <main className="p-4 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-3">
        <GalleryList
          galleries={galleries}
          selectedGallery={selectedGallery}
          onSelectGallery={setSelectedGallery}
        />
      </div>

      <div className="lg:col-span-5">
        <GalleryDetail
          gallery={selectedGallery}
          isFavorite={isFavorite}
          onAddFavorite={onAddFavoriteGallery}
        />
      </div>

      <div className="lg:col-span-4">
        <GalleryPaintings
          paintings={galleryPaintings}
          onSelectPainting={onSelectPainting}
        />
      </div>
    </main>
  );
}