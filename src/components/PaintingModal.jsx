export default function PaintingModal({
  painting,
  isFavorite,
  onAddFavorite,
  onClose,
}) {
  if (!painting) return null;

  // Pad imageFileName to 6 digits (int8 in Supabase drops leading zeros)
  const paddedFileName = painting.imageFileName
    ? String(painting.imageFileName).padStart(6, '0')
    : null;

  // Original portrait/landscape painting URL per assignment spec (no /full/ subfolder)
  const fullImageUrl = paddedFileName
    ? `https://res.cloudinary.com/funwebdev/image/upload/w_400/art/paintings/${paddedFileName}.jpg`
    : null;

  // Safely extract dominantColors from jsonAnnotations (jsonb column)
  let annotations = painting.jsonAnnotations;
  if (typeof annotations === 'string') {
    try {
      annotations = JSON.parse(annotations);
    } catch {
      annotations = null;
    }
  }
  const dominantColors = annotations?.dominantColors || [];

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar: Title & Top-Right Action Buttons (Close + Add Favorites) */}
        <div className="flex items-start justify-between border-b border-slate-200 pb-3">
          <h2 className="text-xl font-bold text-slate-900">Painting Details</h2>

          <div className="flex flex-col gap-2">
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg border border-slate-500 bg-slate-200 hover:bg-slate-300 font-bold text-sm text-slate-900 cursor-pointer transition"
            >
              Close
            </button>
            <button
              disabled={isFavorite}
              onClick={() => onAddFavorite(painting)}
              className="px-4 py-1.5 rounded-lg border border-slate-600 bg-gray-300 hover:bg-gray-400 font-bold text-sm text-slate-900 cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isFavorite ? 'Added to Favorites' : 'Add Favorites'}
            </button>
          </div>
        </div>

        {/* Main Content: Left Painting Image + Right Painting Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left Column: Painting Image */}
          <div className="md:col-span-5 flex items-center justify-center bg-slate-100 rounded-lg border border-slate-200 p-3 min-h-[300px]">
            {fullImageUrl ? (
              <img
                src={fullImageUrl}
                alt={painting.title}
                onError={(e) => {
                  const pad5Original = `https://res.cloudinary.com/funwebdev/image/upload/w_400/art/paintings/${String(painting.imageFileName).padStart(5, '0')}.jpg`;
                  const pad6Square = `https://res.cloudinary.com/funwebdev/image/upload/w_300/art/paintings/square/${paddedFileName}.jpg`;

                  if (!e.currentTarget.dataset.triedPad5) {
                    e.currentTarget.dataset.triedPad5 = 'true';
                    e.currentTarget.src = pad5Original;
                  } else if (!e.currentTarget.dataset.triedSquare) {
                    e.currentTarget.dataset.triedSquare = 'true';
                    e.currentTarget.src = pad6Square;
                  }
                }}
                className="max-h-[420px] w-auto object-contain rounded"
              />
            ) : (
              <span className="text-sm text-slate-400">No Image Available</span>
            )}
          </div>

          {/* Right Column: Title, Artist, Metadata, Links, Description & Dominant Colors */}
          <div className="md:col-span-7 flex flex-col gap-3">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                {painting.title}
              </h3>
              <p className="text-base font-semibold text-slate-700">
                {painting.artistName || 'Unknown Artist'}
              </p>
            </div>

            <div className="text-sm text-slate-700 space-y-1 border-t border-slate-100 pt-2">
              <p>
                <span className="font-semibold">Year of Work:</span>{' '}
                {painting.yearOfWork || 'N/A'}
              </p>
              <p>
                <span className="font-semibold">Medium:</span>{' '}
                {painting.medium || 'N/A'}
              </p>
              <p>
                <span className="font-semibold">Dimensions:</span>{' '}
                {painting.width && painting.height
                  ? `${painting.width} × ${painting.height} cm`
                  : 'N/A'}
              </p>
              <p>
                <span className="font-semibold">Gallery:</span>{' '}
                {painting.galleryName || 'N/A'}
                {painting.galleryCity ? ` (${painting.galleryCity})` : ''}
              </p>
              {painting.copyrightText && (
                <p>
                  <span className="font-semibold">Copyright:</span>{' '}
                  {painting.copyrightText}
                </p>
              )}
            </div>

            {/* Working External Links (Museum & Wiki) */}
            <div className="flex flex-wrap gap-4 text-sm pt-1">
              {painting.museumLink && (
                <a
                  href={painting.museumLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 underline hover:text-blue-900 font-medium"
                >
                  Museum Link
                </a>
              )}
              {painting.wikiLink && (
                <a
                  href={painting.wikiLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 underline hover:text-blue-900 font-medium"
                >
                  Wikipedia Link
                </a>
              )}
            </div>

            {/* Description */}
            {painting.description && (
              <p className="text-sm text-slate-600 leading-relaxed pt-1">
                {painting.description}
              </p>
            )}

            {/* Dominant Colors Swatches */}
            {dominantColors.length > 0 && (
              <div className="pt-2">
                <h4 className="font-bold text-sm text-slate-900 mb-2">
                  Dominant Colors
                </h4>
                <div className="flex flex-wrap gap-2">
                  {dominantColors.map((colorObj, idx) => (
                    <div
                      key={idx}
                      title={`${colorObj.name || ''} (${colorObj.web})`}
                      style={{ backgroundColor: colorObj.web }}
                      className="w-9 h-9 rounded border border-slate-700 shadow-xs"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}