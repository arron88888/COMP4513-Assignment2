import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Leaflet's default marker assets break in Vite bundlers unless explicitly imported and merged
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

/**
 * Middle column of GalleriesView: displays the selected gallery's details,
 * an Add Favorites action button, and an interactive Leaflet map.
 *
 * @param {Object|null} gallery - Currently selected gallery object from Supabase
 * @param {boolean} isFavorite - True if this gallery is already in the user's favorites list
 * @param {Function} onAddFavorite - Callback to add this gallery to global favorites state
 */
export default function GalleryDetail({ gallery, isFavorite, onAddFavorite }) {
  // Fallback state shown before a gallery is selected or while data is loading
  if (!gallery) {
    return (
      <section className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-center text-slate-500 h-full">
        Select a gallery from the list to view details.
      </section>
    );
  }

  // Convert database coordinates to numeric [latitude, longitude] tuple required by Leaflet
  const position = [Number(gallery.latitude), Number(gallery.longitude)];

  return (
    // Borderless card container styled with soft rounded corners and subtle elevation
    <section className="bg-white rounded-xl shadow-sm p-6 flex flex-col gap-5 h-full">
      {/* Gallery Metadata Section */}
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-slate-900">{gallery.galleryName}</h2>

        {/* Render native-language name only if present in the database record */}
        {gallery.galleryNativeName && (
          <p className="text-sm italic text-slate-600">{gallery.galleryNativeName}</p>
        )}

        <p className="text-sm text-slate-800">
          {gallery.galleryAddress}, {gallery.galleryCity}, {gallery.galleryCountry}
        </p>

        {/* External link to the museum's official website */}
        {gallery.galleryWebSite && (
          <a
            href={gallery.galleryWebSite}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-blue-700 underline hover:text-blue-900 text-sm pt-1"
          >
            {gallery.galleryWebSite}
          </a>
        )}
      </div>

      {/* Add Favorites Action Button (disables automatically once saved) */}
      <div>
        <button
          disabled={isFavorite}
          onClick={() => onAddFavorite(gallery)}
          className="px-5 py-2 rounded-lg border-2 border-slate-600 bg-gray-300 font-bold hover:bg-gray-400 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isFavorite ? 'Added to Favorites' : 'Add Favorites'}
        </button>
      </div>

      {/* Interactive Map Section: renders only when valid coordinates exist */}
      {gallery.latitude != null && gallery.longitude != null && (
        <div className="w-full h-80 rounded-lg overflow-hidden shadow-inner z-0">
          {/* Passing galleryId as the key forces MapContainer to remount and recenter on gallery change */}
          <MapContainer
            key={gallery.galleryId}
            center={position}
            zoom={15}
            style={{ height: '100%', width: '100%' }}
          >
            {/* OpenStreetMap street tile layer */}
            <TileLayer
              attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Pin marker placed at the gallery's coordinates with a clickable name popup */}
            <Marker position={position}>
              <Popup>{gallery.galleryName}</Popup>
            </Marker>
          </MapContainer>
        </div>
      )}
    </section>
  );
}