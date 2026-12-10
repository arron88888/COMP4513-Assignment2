/**
 * Middle column of ArtistsView: displays selected artist's biography,
 * external link, Add Favorites button, and portrait image.
 */
export default function ArtistDetail({ artist, isFavorite, onAddFavorite }) {
  if (!artist) {
    return (
      <section className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-center text-slate-500 h-full">
        Select an artist from the list to view details.
      </section>
    );
  }

  // Standard COMP 4513 Cloudinary artist portrait URL (uses artistId)
  const artistImageUrl = `https://res.cloudinary.com/funwebdev/image/upload/w_300/art/artists/full/${artist.artistId}.jpg`;

  return (
    <section className="bg-white rounded-xl shadow-sm p-6 flex flex-col gap-5 h-full">
      {/* Artist Metadata */}
      <div className="space-y-1.5">
        <h2 className="text-xl font-bold text-slate-900">
          {artist.firstName} {artist.lastName}
        </h2>

        <p className="text-sm text-slate-700">
          <span className="font-semibold">Nationality:</span> {artist.nationality || 'Unknown'} •{' '}
          <span className="font-semibold">Gender:</span> {artist.gender || 'N/A'}
        </p>

        <p className="text-sm text-slate-700">
          <span className="font-semibold">Years:</span> {artist.yearOfBirth || '?'} –{' '}
          {artist.yearOfDeath || 'Present'}
        </p>

        {artist.artistLink && (
          <a
            href={artist.artistLink}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-blue-700 underline hover:text-blue-900 text-sm pt-1 break-all"
          >
            {artist.artistLink}
          </a>
        )}

        {artist.details && (
          <p className="text-sm text-slate-600 leading-relaxed pt-2">
            {artist.details}
          </p>
        )}
      </div>

      {/* Add Favorites Button */}
      <div>
        <button
          disabled={isFavorite}
          onClick={() => onAddFavorite(artist)}
          className="px-5 py-2 rounded-lg border-2 border-slate-600 bg-gray-300 font-bold hover:bg-gray-400 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isFavorite ? 'Added to Favorites' : 'Add Favorites'}
        </button>
      </div>

      {/* Artist Image */}
      <div className="mt-2">
        <img
          src={artistImageUrl}
          alt={`${artist.firstName} ${artist.lastName}`}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="w-56 h-auto rounded-lg border border-slate-200 shadow-sm object-cover bg-slate-100"
        />
      </div>
    </section>
  );
}