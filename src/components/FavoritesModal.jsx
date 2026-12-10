/**
 * Global Favorites Modal triggered by clicking "Favorites" in the Header.
 * Displays saved galleries, artists, and paintings in three columns,
 * with controls to empty all favorites or close the dialog.
 */
export default function FavoritesModal({
  isOpen,
  favoriteGalleries = [],
  favoriteArtists = [],
  favoritePaintings = [],
  onEmptyFavorites,
  onSelectPainting,
  onClose,
}) {
  if (!isOpen) return null;

  const hasAnyFavorites =
    favoriteGalleries.length > 0 ||
    favoriteArtists.length > 0 ||
    favoritePaintings.length > 0;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-100 rounded-xl shadow-xl max-w-4xl w-full max-h-[85vh] overflow-y-auto p-6 flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar: Favorites Title + Empty Favorites & Close Buttons */}
        <div className="flex items-center justify-between border-b border-slate-300 pb-3">
          <h2 className="text-xl font-bold text-slate-900">Favorites</h2>

          <div className="flex items-center gap-3">
            <button
              disabled={!hasAnyFavorites}
              onClick={onEmptyFavorites}
              className="px-4 py-1.5 rounded-lg border border-slate-600 bg-gray-300 hover:bg-gray-400 font-bold text-sm text-slate-900 cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Empty Favorites
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg border border-slate-600 bg-gray-300 hover:bg-gray-400 font-bold text-sm text-slate-900 cursor-pointer transition"
            >
              Close
            </button>
          </div>
        </div>

        {/* Three Columns: Galleries | Artists | Paintings */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Column 1: Galleries */}
          <div className="md:col-span-3 flex flex-col gap-2">
            <h3 className="font-bold text-base text-slate-900">
              Galleries ({favoriteGalleries.length})
            </h3>
            <div className="bg-white border border-slate-400 rounded-lg p-3 min-h-[260px] max-h-[50vh] overflow-y-auto">
              {favoriteGalleries.length === 0 ? (
                <p className="text-xs text-slate-400">No favorite galleries.</p>
              ) : (
                <ul className="space-y-2 text-sm text-slate-800">
                  {favoriteGalleries.map((g) => (
                    <li
                      key={g.galleryId}
                      className="border-b border-slate-100 pb-1 last:border-none"
                    >
                      {g.galleryName}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Column 2: Artists */}
          <div className="md:col-span-4 flex flex-col gap-2">
            <h3 className="font-bold text-base text-slate-900">
              Artists ({favoriteArtists.length})
            </h3>
            <div className="bg-white border border-slate-400 rounded-lg p-3 min-h-[260px] max-h-[50vh] overflow-y-auto">
              {favoriteArtists.length === 0 ? (
                <p className="text-xs text-slate-400">No favorite artists.</p>
              ) : (
                <ul className="space-y-2 text-sm text-slate-800">
                  {favoriteArtists.map((a) => (
                    <li
                      key={a.artistId}
                      className="border-b border-slate-100 pb-1 last:border-none"
                    >
                      {`${a.firstName || ''} ${a.lastName || ''}`.trim()}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Column 3: Paintings */}
          <div className="md:col-span-5 flex flex-col gap-2">
            <h3 className="font-bold text-base text-slate-900">
              Paintings ({favoritePaintings.length})
            </h3>
            <div className="bg-white border border-slate-400 rounded-lg p-3 min-h-[260px] max-h-[50vh] overflow-y-auto">
              {favoritePaintings.length === 0 ? (
                <p className="text-xs text-slate-400">No favorite paintings.</p>
              ) : (
                <ul className="space-y-2 text-sm text-slate-800">
                  {favoritePaintings.map((p) => (
                    <li
                      key={p.paintingID}
                      onClick={() => {
                        if (onSelectPainting) {
                          onClose();
                          onSelectPainting(p);
                        }
                      }}
                      className="border-b border-slate-100 pb-1 last:border-none hover:text-blue-700 hover:underline cursor-pointer"
                    >
                      {p.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}