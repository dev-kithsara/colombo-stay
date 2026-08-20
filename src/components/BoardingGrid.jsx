import React, { useState } from 'react';
import BoardingCard from './BoardingCard';
import { FaThLarge, FaList, FaSortAmountDown } from 'react-icons/fa';

const TYPE_FILTERS = [
  { label: 'All Types', value: 'All', color: 'bg-blue-600 text-white', inactive: 'bg-white text-gray-600 border border-gray-200 hover:border-blue-400' },
  { label: 'Gents',     value: 'Gents',  color: 'bg-blue-600 text-white', inactive: 'bg-white text-gray-600 border border-gray-200 hover:border-blue-400' },
  { label: 'Ladies',    value: 'Ladies', color: 'bg-pink-500 text-white',  inactive: 'bg-white text-gray-600 border border-gray-200 hover:border-pink-400' },
  { label: 'Both',      value: 'Both',   color: 'bg-green-600 text-white', inactive: 'bg-white text-gray-600 border border-gray-200 hover:border-green-400' },
];

const SORT_OPTIONS = [
  { label: 'Default',         value: 'default' },
  { label: 'Price: Low → High', value: 'low' },
  { label: 'Price: High → Low', value: 'high' },
  { label: 'Newest First',    value: 'newest' },
];

const BoardingGrid = ({ houses, onCardClick }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortOrder, setSortOrder]       = useState('default');
  const [gridView, setGridView]         = useState(true);

  // Type filter
  let list = activeFilter === 'All'
    ? [...houses]
    : houses.filter(h => h.type === activeFilter);

  // Sort
  if (sortOrder === 'low')    list.sort((a, b) => (a.price || 0) - (b.price || 0));
  if (sortOrder === 'high')   list.sort((a, b) => (b.price || 0) - (a.price || 0));
  if (sortOrder === 'newest') list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <section className="cartoon-listings py-14 px-4 bg-gray-50" id="listings">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-wide mb-1">Live Listings</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Available Listings
              <span className="ml-3 text-base font-normal text-gray-400">
                ({list.length} found)
              </span>
            </h2>
          </div>

          {/* Controls */}
          <div className="cartoon-grid-controls flex flex-wrap items-center gap-3">
            {/* Type filters */}
            <div className="flex gap-2">
              {TYPE_FILTERS.map(f => (
                <button
                  key={f.value}
                  onClick={() => setActiveFilter(f.value)}
                  className={`cartoon-filter px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    activeFilter === f.value ? 'cartoon-filter-active shadow-md' : 'cartoon-filter-inactive'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-full px-3 py-2">
              <FaSortAmountDown className="text-gray-400 text-xs" />
              <select
                onChange={e => setSortOrder(e.target.value)}
                value={sortOrder}
                className="text-xs sm:text-sm text-gray-600 focus:outline-none bg-transparent cursor-pointer"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* Grid/List toggle */}
            <div className="hidden sm:flex items-center bg-white border border-gray-200 rounded-full p-1">
              <button
                onClick={() => setGridView(true)}
                className={`p-1.5 rounded-full transition-all ${gridView ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <FaThLarge className="text-xs" />
              </button>
              <button
                onClick={() => setGridView(false)}
                className={`p-1.5 rounded-full transition-all ${!gridView ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <FaList className="text-xs" />
              </button>
            </div>
          </div>
        </div>

        {/* Grid */}
        {list.length > 0 ? (
          <div className={
            gridView
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
              : 'flex flex-col gap-4'
          }>
            {list.map(house => (
              <BoardingCard
                key={house._id}
                house={house}
                onClick={onCardClick}
              />
            ))}
          </div>
        ) : (
          <div className="cartoon-empty text-center py-24 bg-white rounded-2xl border border-gray-100">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-xl font-bold text-gray-600 mb-2">No listings found</h3>
            <p className="text-gray-400 text-sm mb-6">Try adjusting your search filters or browse all listings.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-blue-700 transition"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BoardingGrid;
