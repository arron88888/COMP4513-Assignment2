import { useState } from 'react';

/**
 * Right column of GalleriesView: displays a sortable list of paintings
 * belonging to the currently selected gallery.
 */
export default function GalleryPaintings({ paintings = [], onSelectPainting }) {
  const [sortBy, setSortBy] = useState('title'); // 'title' | 'artist' | 'year'

  const sortedPaintings = [...paintings].sort((a, b) => {
    if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
    if (sortBy === 'artist') return (a.artistName || '').localeCompare(b.artistName || '');
    if (sortBy === 'year') return (a.yearOfWork || 0) - (b.yearOfWork || 0);
    return 0;
  });

  return (
    <aside className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-3 h-full">
      {/* Header + Sort Selector */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <h2 className="font-bold text-lg text-slate-900">
          Paintings ({paintings.length})
        </h2>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-slate-300 rounded-md px-2 py-1 text-sm bg-white cursor-pointer focus:outline-none focus:border-slate-500"
        >
          <option value="title">Sort: Title</option>
          <option value="artist">Sort: Artist</option>
          <option value="year">Sort: Year</option>
        </select>
      </div>

      {/* Paintings List */}
      {sortedPaintings.length === 0 ? (
        <p className="text-sm text-slate-500 py-6 text-center">
          No paintings found for this gallery.
        </p>
      ) : (
        <div className="space-y-2 overflow-y-auto">
          {sortedPaintings.map((painting) => {
            const thumbUrl = painting.imageFileName
              ? `https://res.cloudinary.com/funwebdev/image/upload/w_100,h_100,c_fill/art/paintings/square/${painting.imageFileName}.jpg`
              : null;

            return (
              <div
                key={painting.paintingID}
                onClick={() => onSelectPainting(painting)}
                className="border border-slate-200 rounded-lg p-2.5 flex items-center gap-3 hover:bg-slate-50 hover:border-slate-400 cursor-pointer transition"
              >
                {thumbUrl ? (
                  <img
                    src={thumbUrl}
                    alt={painting.title}
                    className="w-14 h-14 object-cover rounded border border-slate-300 shrink-0 bg-slate-100"
                  />
                ) : (
                  <div className="w-14 h-14 bg-slate-100 border border-slate-300 rounded flex items-center justify-center text-xs text-slate-400 shrink-0">
                    No Image
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="font-bold text-sm text-slate-900 truncate">
                    {painting.title}
                  </p>
                  <p className="text-xs text-slate-700 truncate">
                    {painting.artistName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {painting.yearOfWork}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}