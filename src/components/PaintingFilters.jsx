import { useState } from 'react';

/**
 * Left column of PaintingsView: radio-button-controlled filter panel
 * supporting Title, Artist, Gallery, or Year range (Less / Greater).
 */
export default function PaintingFilters({
  artists = [],
  galleries = [],
  onApplyFilter,
  onClearFilter,
}) {
  // 'title' | 'artist' | 'gallery' | 'year'
  const [filterType, setFilterType] = useState('title');
  const [titleText, setTitleText] = useState('');
  const [selectedArtistId, setSelectedArtistId] = useState('');
  const [selectedGalleryId, setSelectedGalleryId] = useState('');
  const [yearLess, setYearLess] = useState('');
  const [yearGreater, setYearGreater] = useState('');

  const handleFilterClick = (e) => {
    e.preventDefault();
    onApplyFilter({
      type: filterType,
      title: titleText,
      artistId: selectedArtistId,
      galleryId: selectedGalleryId,
      yearLess,
      yearGreater,
    });
  };

  const handleClearClick = () => {
    setTitleText('');
    setSelectedArtistId('');
    setSelectedGalleryId('');
    setYearLess('');
    setYearGreater('');
    onClearFilter();
  };

  return (
    <aside className="bg-white rounded-xl shadow-sm p-5 flex flex-col gap-5 h-full">
      <h2 className="font-bold text-xl text-slate-900 text-center border-b border-slate-200 pb-3">
        Painting Filters
      </h2>

      <form onSubmit={handleFilterClick} className="flex flex-col gap-4">
        {/* 1. Title Filter */}
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 w-20 text-sm font-medium text-slate-800 cursor-pointer">
            <input
              type="radio"
              name="filterType"
              checked={filterType === 'title'}
              onChange={() => setFilterType('title')}
              className="cursor-pointer"
            />
            Title
          </label>
          <input
            type="text"
            value={titleText}
            onChange={(e) => setTitleText(e.target.value)}
            disabled={filterType !== 'title'}
            placeholder="Search title..."
            className="flex-1 border border-slate-300 rounded-md px-2.5 py-1.5 text-sm disabled:bg-slate-100 disabled:text-slate-400"
          />
        </div>

        {/* 2. Artist Filter */}
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 w-20 text-sm font-medium text-slate-800 cursor-pointer">
            <input
              type="radio"
              name="filterType"
              checked={filterType === 'artist'}
              onChange={() => setFilterType('artist')}
              className="cursor-pointer"
            />
            Artist
          </label>
          <select
            value={selectedArtistId}
            onChange={(e) => setSelectedArtistId(e.target.value)}
            disabled={filterType !== 'artist'}
            className="flex-1 border border-slate-300 rounded-md px-2 py-1.5 text-sm bg-white disabled:bg-slate-100 disabled:text-slate-400"
          >
            <option value="">Select Artist...</option>
            {artists.map((a) => (
              <option key={a.artistId} value={a.artistId}>
                {a.firstName ? `${a.lastName}, ${a.firstName}` : a.lastName}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Gallery Filter */}
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 w-20 text-sm font-medium text-slate-800 cursor-pointer">
            <input
              type="radio"
              name="filterType"
              checked={filterType === 'gallery'}
              onChange={() => setFilterType('gallery')}
              className="cursor-pointer"
            />
            Gallery
          </label>
          <select
            value={selectedGalleryId}
            onChange={(e) => setSelectedGalleryId(e.target.value)}
            disabled={filterType !== 'gallery'}
            className="flex-1 border border-slate-300 rounded-md px-2 py-1.5 text-sm bg-white disabled:bg-slate-100 disabled:text-slate-400"
          >
            <option value="">Select Gallery...</option>
            {galleries.map((g) => (
              <option key={g.galleryId} value={g.galleryId}>
                {g.galleryName}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Year Range Filter (Less / Greater) */}
        <div className="border border-slate-200 rounded-lg p-3 flex flex-col gap-2.5">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-800 cursor-pointer">
            <input
              type="radio"
              name="filterType"
              checked={filterType === 'year'}
              onChange={() => setFilterType('year')}
              className="cursor-pointer"
            />
            Year
          </label>

          <div className="pl-6 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">Less</span>
              <input
                type="number"
                value={yearLess}
                onChange={(e) => setYearLess(e.target.value)}
                disabled={filterType !== 'year'}
                placeholder="e.g. 1900"
                className="w-28 border border-slate-300 rounded-md px-2 py-1 text-sm disabled:bg-slate-100 disabled:text-slate-400"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">Greater</span>
              <input
                type="number"
                value={yearGreater}
                onChange={(e) => setYearGreater(e.target.value)}
                disabled={filterType !== 'year'}
                placeholder="e.g. 1500"
                className="w-28 border border-slate-300 rounded-md px-2 py-1 text-sm disabled:bg-slate-100 disabled:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Clear & Filter Buttons */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleClearClick}
            className="flex-1 py-1.5 rounded-lg border border-slate-400 bg-slate-200 hover:bg-slate-300 font-semibold text-sm text-slate-800 cursor-pointer transition"
          >
            Clear
          </button>
          <button
            type="submit"
            className="flex-1 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-900 font-semibold text-sm text-white cursor-pointer transition"
          >
            Filter
          </button>
        </div>
      </form>
    </aside>
  );
}