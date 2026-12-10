import { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import ArtistList from '../components/ArtistList';
import ArtistDetail from '../components/ArtistDetail';
import ArtistPaintings from '../components/ArtistPaintings';

export default function ArtistsView({
  favoriteArtists = [],
  onAddFavoriteArtist,
  onSelectPainting,
}) {
  const [artists, setArtists] = useState([]);
  const [paintings, setPaintings] = useState([]);
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArtistData() {
      try {
        setLoading(true);

        // Fetch artists sorted by lastName and all paintings in parallel
        const [artistRes, paintingRes] = await Promise.all([
          supabase.from('artist').select('*').order('lastName', { ascending: true }),
          supabase.from('paintings').select('*'),
        ]);

        if (artistRes.error) console.error('Artist fetch error:', artistRes.error);
        if (paintingRes.error) console.error('Paintings fetch error:', paintingRes.error);

        const artistList = artistRes.data || [];
        setArtists(artistList);
        if (artistList.length > 0) {
          setSelectedArtist(artistList[0]);
        }

        // Attach artistName to each painting so the Single Painting Modal displays it properly
        const artistMap = {};
        artistList.forEach((a) => {
          artistMap[a.artistId] = `${a.firstName || ''} ${a.lastName || ''}`.trim();
        });

        const formattedPaintings = (paintingRes.data || []).map((p) => ({
          ...p,
          artistName: artistMap[p.artistID] || 'Unknown Artist',
        }));

        setPaintings(formattedPaintings);
      } catch (err) {
        console.error('Unexpected error in ArtistsView:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchArtistData();
  }, []);

  if (loading) {
    return (
      <main className="p-6 flex-1 flex items-center justify-center font-bold text-slate-600">
        Loading artists from Supabase...
      </main>
    );
  }

  // Filter paintings belonging to the selected artist (paintings.artistID === artist.artistId)
  const artistPaintings = paintings.filter(
    (p) => p.artistID === selectedArtist?.artistId
  );

  const isFavorite = favoriteArtists.some(
    (a) => a.artistId === selectedArtist?.artistId
  );

  return (
    <main className="p-4 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Left Column: Artist List */}
      <div className="lg:col-span-3">
        <ArtistList
          artists={artists}
          selectedArtist={selectedArtist}
          onSelectArtist={setSelectedArtist}
        />
      </div>

      {/* Middle Column: Artist Bio & Image */}
      <div className="lg:col-span-5">
        <ArtistDetail
          artist={selectedArtist}
          isFavorite={isFavorite}
          onAddFavorite={onAddFavoriteArtist}
        />
      </div>

      {/* Right Column: Artist's Paintings */}
      <div className="lg:col-span-4">
        <ArtistPaintings
          paintings={artistPaintings}
          onSelectPainting={onSelectPainting}
        />
      </div>
    </main>
  );
}