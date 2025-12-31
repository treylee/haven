'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import PropertyCard from '@/components/property/PropertyCard';
import { properties, stayLengths } from '@/data/properties';

function SearchContent() {
  const searchParams = useSearchParams();
  const cityParam = searchParams.get('city') || '';
  const dateParam = searchParams.get('date') || '';
  const lengthParam = parseInt(searchParams.get('length') || '30', 10);

  const [city, setCity] = useState(cityParam);
  const [date, setDate] = useState(dateParam);
  const [stayLength, setStayLength] = useState(lengthParam);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [bedrooms, setBedrooms] = useState<string>('any');
  const [sortBy, setSortBy] = useState<string>('recommended');
  const [showFilters, setShowFilters] = useState(false);

  // Filter properties
  const filteredProperties = properties.filter((property) => {
    // Price filter
    if (property.pricePerNight < priceRange[0] || property.pricePerNight > priceRange[1]) {
      return false;
    }
    // Bedrooms filter
    if (bedrooms !== 'any') {
      const bedroomCount = parseInt(bedrooms, 10);
      if (bedroomCount === 3) {
        if (property.bedrooms < 3) return false;
      } else if (property.bedrooms !== bedroomCount) {
        return false;
      }
    }
    return true;
  });

  // Sort properties
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.pricePerNight - b.pricePerNight;
      case 'price-high':
        return b.pricePerNight - a.pricePerNight;
      case 'size':
        return b.sqft - a.sqft;
      default:
        return 0;
    }
  });

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getStayLengthLabel = (days: number) => {
    const length = stayLengths.find((l) => l.value === days);
    return length?.label || `${days} days`;
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Search Header */}
      <div className="bg-white border-b border-[#e5e5e5] sticky top-[72px] z-40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Summary */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="p-2 rounded-full hover:bg-[#f5f5f5] transition-colors"
                aria-label="Back to home"
              >
                <svg
                  className="w-5 h-5 text-[#525252]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </Link>
              <div>
                <h1 className="font-semibold text-[#0a0a0a]">
                  {city || 'All cities'}
                </h1>
                <p className="text-sm text-[#737373]">
                  {date && `${formatDate(date)} · `}
                  {getStayLengthLabel(stayLength)}
                </p>
              </div>
            </div>

            {/* Edit Search / Filters */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-colors ${
                  showFilters
                    ? 'border-[#1a4d3e] bg-[#1a4d3e] text-white'
                    : 'border-[#e5e5e5] hover:border-[#d4d4d4]'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
                <span className="font-medium">Filters</span>
              </button>

              <Link
                href="/"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[#e5e5e5] hover:border-[#d4d4d4] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span className="font-medium">Edit search</span>
              </Link>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-[#e5e5e5]">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-[#525252] mb-2">
                    Price per night
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])
                      }
                      className="w-full h-10 px-3 border-2 border-[#e5e5e5] rounded-lg focus:outline-none focus:border-[#1a4d3e]"
                      placeholder="Min"
                    />
                    <span className="text-[#737373]">—</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value) || 200])
                      }
                      className="w-full h-10 px-3 border-2 border-[#e5e5e5] rounded-lg focus:outline-none focus:border-[#1a4d3e]"
                      placeholder="Max"
                    />
                  </div>
                </div>

                {/* Bedrooms */}
                <div>
                  <label className="block text-sm font-medium text-[#525252] mb-2">
                    Bedrooms
                  </label>
                  <div className="flex gap-2">
                    {['any', '0', '1', '2', '3'].map((value) => (
                      <button
                        key={value}
                        onClick={() => setBedrooms(value)}
                        className={`flex-1 h-10 rounded-lg border-2 font-medium transition-colors ${
                          bedrooms === value
                            ? 'border-[#1a4d3e] bg-[#1a4d3e] text-white'
                            : 'border-[#e5e5e5] hover:border-[#d4d4d4]'
                        }`}
                      >
                        {value === 'any' ? 'Any' : value === '0' ? 'Studio' : value === '3' ? '3+' : value}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <label
                    htmlFor="sort-select"
                    className="block text-sm font-medium text-[#525252] mb-2"
                  >
                    Sort by
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full h-10 px-3 border-2 border-[#e5e5e5] rounded-lg focus:outline-none focus:border-[#1a4d3e] bg-white appearance-none cursor-pointer"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to high</option>
                    <option value="price-high">Price: High to low</option>
                    <option value="size">Size</option>
                  </select>
                </div>

                {/* Clear Filters */}
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setPriceRange([0, 200]);
                      setBedrooms('any');
                      setSortBy('recommended');
                    }}
                    className="h-10 px-4 text-[#1a4d3e] font-medium hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Count */}
        <div className="mb-6">
          <p className="text-[#525252]">
            <span className="font-semibold text-[#0a0a0a]">{sortedProperties.length}</span>
            {' '}furnished {sortedProperties.length === 1 ? 'apartment' : 'apartments'} available
          </p>
        </div>

        {/* Property Grid */}
        {sortedProperties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                stayLength={stayLength}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-[#f5f5f5] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-8 h-8 text-[#a3a3a3]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-[#0a0a0a] mb-2">
              No properties found
            </h2>
            <p className="text-[#737373] mb-6">
              Try adjusting your filters or search for a different location.
            </p>
            <button
              onClick={() => {
                setPriceRange([0, 200]);
                setBedrooms('any');
                setSortBy('recommended');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a4d3e] text-white font-medium rounded-xl hover:bg-[#143d31] transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Pagination placeholder */}
        {sortedProperties.length > 0 && (
          <div className="mt-12 flex justify-center">
            <p className="text-sm text-[#737373]">
              Showing all {sortedProperties.length} results
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-2 border-[#1a4d3e] border-t-transparent rounded-full" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
