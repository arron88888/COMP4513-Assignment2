import { useState } from 'react';

/**
 * Right column of PaintingsView: displays filtered paintings initially sorted
 * by year, with sorting by year, title, artist, or gallery.
 */
export default function PaintingResults({ paintings = [], onSelectPainting }) {
  // Wireframe specifies initially sorted by year
  const [sortBy, setSortBy] = useState('year'); // 'year' | 'title' | 'artist' | 'gallery'

  const sortedPaintings = [...paintings].sort((a, b) => {
    if (sortBy === 'year') return (a.yearOfWork || 0) - (b.yearOfWork || 0);
    if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
    if (sortBy === 'artist') return (a.artistName || '').localeCompare(b.artistName || '');
    if (sortBy === 'gallery') return (a.galleryName || '').localeCompare(b.galleryName || '');
    return 0;
  });

  return (
    <section className="bg-white rounded-xl shadow-sm p-5 flex flex-col gap-4 h-full">
      {/* Header + Sort Controls */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="font-bold text-lg text-slate-900">
          Paintings ({paintings.length})
        </h2>

        <div className="flex items-center gap-2">
          <label htmlFor="painting-sort" className="text-sm text-slate-600">
            Sort by:
          </label>
          <select
            id="painting-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-slate-300 rounded-md px-2.5 py-1 text-sm bg-white cursor-pointer focus:outline-none focus:border-slate-500"
          >
            <option value="year">Year</option>
            <option value="title">Painting Title</option>
            <option value="artist">Artist Name</option>
            <option value="gallery">Gallery Name</option>
          </select>
        </div>
      </div>

      {/* Results List */}
      {sortedPaintings.length === 0 ? (
        <p className="text-sm text-slate-500 py-10 text-center">
          No paintings match the current filter.
        </p>
      ) : (
        <div className="space-y-2.5 overflow-y-auto max-h-[75vh]">
          {sortedPaintings.map((painting) => {
            const paddedFileName = painting.imageFileName
              ? String(painting.imageFileName).padStart(6, '0')
              : null;

            const thumbUrl = paddedFileName
              ? `https://res.cloudinary.com/funwebdev/image/upload/w_100,h_100,c_fill/art/paintings/square/${paddedFileName}.jpg`
              : null;

            return (
              <div
                key={painting.paintingID}
                onClick={() => onSelectPainting(painting)}
                className="border border-slate-200 rounded-lg p-3 flex items-center gap-4 hover:bg-slate-50 hover:border-slate-400 cursor-pointer transition"
              >
                {/* Thumbnail */}
                {thumbUrl ? (
                  <img
                    src={thumbUrl}
                    alt={painting.title}
                    className="w-16 h-16 object-cover rounded border border-slate-300 shrink-0 bg-slate-100"
                  />
                ) : (
                  <div className="w-16 h-16 bg-slate-100 border border-slate-300 rounded flex items-center justify-center text-xs text-slate-400 shrink-0">
                    No Image
                  </div>
                )}

                {/* Painting Details: Title, Artist, Year, Gallery, Medium, Width & Height */}
                <div className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-0.5">
                  <div>
                    <p className="font-bold text-sm text-slate-900 truncate">
                      {painting.title}
                    </p>
                    <p className="text-xs text-slate-700 truncate">
                      {painting.artistName} • {painting.yearOfWork}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {painting.galleryName}
                    </p>
                  </div>

                  <div className="text-xs text-slate-600 md:text-right flex flex-col justify-center">
                    <p className="truncate">{painting.medium || 'Unknown medium'}</p>
                    <p>
                      {painting.width && painting.height
                        ? `${painting.width} × ${painting.height} cm`
                        : 'Dimensions N/A'}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}