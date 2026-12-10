/**
 * Left column: Alphabetical list of galleries.
 */
export default function GalleryList({ galleries, selectedGallery, onSelectGallery }) {
  // Sort galleries alphabetically by galleryName without mutating props
  const sortedGalleries = [...galleries].sort((a, b) =>
    a.galleryName.localeCompare(b.galleryName)
  );

  return (
    <aside className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col gap-3 h-full">
      <h2 className="font-bold text-lg border-b border-slate-300 pb-2">Galleries</h2>

      <ul className="space-y-1.5 overflow-y-auto">
        {sortedGalleries.map((gallery) => {
          const isSelected = selectedGallery?.galleryId === gallery.galleryId;

          return (
            <li key={gallery.galleryId}>
              <button
                onClick={() => onSelectGallery(gallery)}
                className={`w-full text-left px-3 py-2 rounded transition cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800 text-white font-bold'
                    : 'hover:bg-slate-200 text-slate-900'
                }`}
              >
                {gallery.galleryName}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}