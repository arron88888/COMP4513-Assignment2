import { useEffect, useRef } from 'react';

export default function AboutModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        // Close when clicking the backdrop outside the dialog box
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="backdrop:bg-black/50 bg-white rounded-xl shadow-2xl max-w-2xl w-full p-0 m-auto border border-slate-300 text-slate-800"
    >
      <div className="p-6 flex flex-col gap-5 max-h-[85vh] overflow-y-auto">
        {/* Header with Upper-Right Close (X) Button */}
        <div className="flex items-start justify-between border-b border-slate-200 pb-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              About This Application
            </h2>
            <p className="text-xs font-medium text-slate-500">
              COMP 4513 — Assignment #2: Single-Page App in React
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close About Dialog"
            className="w-8 h-8 rounded-full border border-slate-400 bg-slate-100 hover:bg-slate-200 flex items-center justify-center font-bold text-slate-700 cursor-pointer transition"
          >
            ✕
          </button>
        </div>

        {/* Project Description */}
        <section className="space-y-1.5">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
            Project Overview
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            An interactive single-page art gallery dashboard built to explore
            galleries, artists, and paintings, inspect full artwork metadata and
            dominant color palettes, and manage a personalized favorites
            collection.
          </p>
        </section>

        {/* Technologies & Data Source Disclosure */}
        <section className="space-y-2">
          <section className="space-y-1.5">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
            Technologies & Data Source
          </h3>
          <ul className="list-disc list-inside text-sm text-slate-600 space-y-0.5">
            <li>React & Vite</li>
            <li>Tailwind CSS</li>
            <li>React Router</li>
            <li>Supabase JS SDK (PostgreSQL database API)</li>
            <li>React Leaflet & Cloudinary CDN</li>
          </ul>
        </section>
          <p className="text-sm text-slate-600 pt-1">
            <span className="font-semibold text-slate-800">Data Source:</span>{' '}
            Retrieved directly from a hosted{' '}
            Supabase PostgreSQL database
            via the Supabase JavaScript client API.
          </p>
        </section>

        {/* Name & GitHub Link */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">
              Name
            </h3>
            <p className="text-sm font-semibold text-slate-900">
              Arron Chen
            </p>
            <p className="text-xs text-slate-600">Mount Royal University</p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">
              Source Code Repository
            </h3>
            <a
              href="https://github.com/arron88888/COMP4513-Assignment2.git"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-blue-700 underline hover:text-blue-900 break-all"
            >
              https://github.com/arron88888/COMP4513-Assignment2.git
            </a>
          </div>
        </section>

        {/* Footer with Bottom-Right Close Button */}
        <div className="flex justify-end border-t border-slate-200 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-1.5 rounded-lg border border-slate-600 bg-gray-300 hover:bg-gray-400 font-bold text-sm text-slate-900 cursor-pointer transition"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}