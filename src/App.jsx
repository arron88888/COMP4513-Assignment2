import { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import GalleriesView from './views/GalleriesView';
import ArtistsView from './views/ArtistsView';
import PaintingsView from './views/PaintingsView';
import PaintingModal from './components/PaintingModal';
import FavoritesModal from './components/FavoritesModal';
import AboutModal from './components/AboutModal';

export default function App() {
  const [favoriteGalleries, setFavoriteGalleries] = useState([]);
  const [favoriteArtists, setFavoriteArtists] = useState([]);
  const [favoritePaintings, setFavoritePaintings] = useState([]);
  const [selectedPainting, setSelectedPainting] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const handleAddFavoriteGallery = (gallery) => {
    setFavoriteGalleries((prev) => {
      if (prev.some((g) => g.galleryId === gallery.galleryId)) return prev;
      return [...prev, gallery];
    });
  };

  const handleAddFavoriteArtist = (artist) => {
    setFavoriteArtists((prev) => {
      if (prev.some((a) => a.artistId === artist.artistId)) return prev;
      return [...prev, artist];
    });
  };

  const handleAddFavoritePainting = (painting) => {
    setFavoritePaintings((prev) => {
      if (prev.some((p) => p.paintingID === painting.paintingID)) return prev;
      return [...prev, painting];
    });
  };

  const handleEmptyFavorites = () => {
    setFavoriteGalleries([]);
    setFavoriteArtists([]);
    setFavoritePaintings([]);
  };

  const totalFavorites =
    favoriteGalleries.length + favoriteArtists.length + favoritePaintings.length;

  const isSelectedPaintingFavorite = selectedPainting
    ? favoritePaintings.some((p) => p.paintingID === selectedPainting.paintingID)
    : false;

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-100">
        <Header
          favoritesCount={totalFavorites}
          onOpenFavorites={() => setShowFavorites(true)}
          onOpenAbout={() => setShowAbout(true)}
        />

        <Routes>
          <Route path="/" element={<Navigate to="/galleries" replace />} />
          <Route
            path="/galleries"
            element={
              <GalleriesView
                favoriteGalleries={favoriteGalleries}
                onAddFavoriteGallery={handleAddFavoriteGallery}
                onSelectPainting={setSelectedPainting}
              />
            }
          />
          <Route
            path="/artists"
            element={
              <ArtistsView
                favoriteArtists={favoriteArtists}
                onAddFavoriteArtist={handleAddFavoriteArtist}
                onSelectPainting={setSelectedPainting}
              />
            }
          />
          <Route
            path="/paintings"
            element={<PaintingsView onSelectPainting={setSelectedPainting} />}
          />
        </Routes>

        {/* Global Single Painting Modal */}
        <PaintingModal
          painting={selectedPainting}
          isFavorite={isSelectedPaintingFavorite}
          onAddFavorite={handleAddFavoritePainting}
          onClose={() => setSelectedPainting(null)}
        />

        {/* Global Favorites Modal */}
        <FavoritesModal
          isOpen={showFavorites}
          favoriteGalleries={favoriteGalleries}
          favoriteArtists={favoriteArtists}
          favoritePaintings={favoritePaintings}
          onEmptyFavorites={handleEmptyFavorites}
          onSelectPainting={setSelectedPainting}
          onClose={() => setShowFavorites(false)}
        />

        {/* Global About Us Dialog */}
        <AboutModal
          isOpen={showAbout}
          onClose={() => setShowAbout(false)}
        />
      </div>
    </HashRouter>
  );
}