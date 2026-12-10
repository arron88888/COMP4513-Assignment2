import { useLocation, useNavigate } from 'react-router-dom';
import logoImage from '../assets/logo.png';

export default function Header({ favoritesCount, onOpenFavorites, onOpenAbout }) {
  // React Router hooks to read the current URL path and programmatically switch views
  const location = useLocation();
  const navigate = useNavigate();

  // Boolean flags to detect which page is currently active (used to disable the active nav button)
  const isArtists = location.pathname === '/artists';
  const isPaintings = location.pathname === '/paintings';
  const isGalleries = location.pathname === '/galleries';

  // Returns the matching header title based on the active route
  const getTitle = () => {
    if (isArtists) return 'Art Dashboard Project Artists View';
    if (isPaintings) return 'Art Dashboard Project Paintings View';
    if (isGalleries) return 'Art Dashboard Project Gallery View';
    return 'Art Dashboard Project';
  };

  // Shared Tailwind utility classes for all 5 header buttons (normal, hover, and disabled states)
  const btnClass =
    'px-6 py-2.5 rounded-lg border-2 border-slate-600 bg-gray-300 font-bold text-black ' +
    'hover:bg-gray-400 transition cursor-pointer focus:outline-none ' +
    'disabled:text-gray-400 disabled:border-gray-400 disabled:bg-gray-200 disabled:cursor-not-allowed';

  return (
    // Full-width flex container pushing the logo/title left and nav groups right (no outer border)
    <header className="bg-slate-50 px-6 py-3 flex items-center justify-between">
      {/* Left Side: Clickable Logo + Dynamic View Title */}
      <div className="flex items-center gap-6 lg:gap-12">
        <button
          onClick={() => navigate('/galleries')}
          className="group flex items-center gap-3.5 cursor-pointer focus:outline-none text-left"
          title="Return to Galleries View"
        >
          {/* Cropped frame that zooms into the top emblem and blends out the JPG's white background */}
          <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <img
              src={logoImage}
              alt="Art Dashboard Logo"
              className="w-full h-full object-cover object-top scale-125 mix-blend-multiply"
            />
          </div>

          <h1 className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-slate-600 transition-colors">
            {getTitle()}
          </h1>
        </button>
      </div>

      {/* Right Side: Navigation Controls separated into two distinct button groups */}
      <nav className="flex items-center gap-10">
        {/* Group 1: Main View Routes (active route button is automatically disabled) */}
        <div className="flex items-center gap-3">
          <button
            disabled={isArtists}
            onClick={() => navigate('/artists')}
            className={btnClass}
          >
            Artists
          </button>

          <button
            disabled={isPaintings}
            onClick={() => navigate('/paintings')}
            className={btnClass}
          >
            Paintings
          </button>

          <button
            disabled={isGalleries}
            onClick={() => navigate('/galleries')}
            className={btnClass}
          >
            Galleries
          </button>
        </div>

        {/* Group 2: Modal Triggers (Favorites stays disabled until at least 1 favorite is added) */}
        <div className="flex items-center gap-3">
          <button
            disabled={favoritesCount === 0}
            onClick={onOpenFavorites}
            className={btnClass}
          >
            Favorites {favoritesCount > 0 && `(${favoritesCount})`}
          </button>

          <button
            onClick={onOpenAbout}
            className={btnClass}
          >
            About
          </button>
        </div>
      </nav>
    </header>
  );
}