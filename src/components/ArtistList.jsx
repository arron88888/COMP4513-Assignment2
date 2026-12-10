/**
 * Left column of ArtistsView: displays artists sorted by last name
 * in "Last Name, First Name" format.
 */
export default function ArtistList({ artists = [], selectedArtist, onSelectArtist }) {
  return (
    <aside className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-3 h-full">
      <h2 className="font-bold text-lg text-slate-900 border-b border-slate-200 pb-2">
        Artists ({artists.length})
      </h2>

      <ul className="space-y-1 overflow-y-auto max-h-[75vh]">
        {artists.map((artist) => {
          const isSelected = selectedArtist?.artistId === artist.artistId;
          const displayName = artist.firstName
            ? `${artist.lastName}, ${artist.firstName}`
            : artist.lastName;

          return (
            <li key={artist.artistId}>
              <button
                onClick={() => onSelectArtist(artist)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white font-bold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {displayName}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}