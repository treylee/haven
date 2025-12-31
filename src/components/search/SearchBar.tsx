'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { cities, stayLengths } from '@/data/properties';

interface SearchBarProps {
  variant?: 'hero' | 'compact';
  initialCity?: string;
  initialDate?: string;
  initialLength?: number;
}

export default function SearchBar({
  variant = 'hero',
  initialCity = '',
  initialDate = '',
  initialLength = 30,
}: SearchBarProps) {
  const router = useRouter();
  const [city, setCity] = useState(initialCity);
  const [date, setDate] = useState(initialDate || getDefaultDate());
  const [stayLength, setStayLength] = useState(initialLength);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [filteredCities, setFilteredCities] = useState(cities);
  const cityInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  function getDefaultDate() {
    const today = new Date();
    today.setDate(today.getDate() + 7);
    return today.toISOString().split('T')[0];
  }

  useEffect(() => {
    const filtered = cities.filter(
      (c) =>
        c.name.toLowerCase().includes(city.toLowerCase()) ||
        c.state.toLowerCase().includes(city.toLowerCase())
    );
    setFilteredCities(filtered);
  }, [city]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCityDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (!city) {
      cityInputRef.current?.focus();
      return;
    }
    const params = new URLSearchParams({
      city: city,
      date: date,
      length: stayLength.toString(),
    });
    router.push(`/search?${params.toString()}`);
  };

  const handleCitySelect = (cityName: string, stateName: string) => {
    setCity(`${cityName}, ${stateName}`);
    setShowCityDropdown(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2 p-2 bg-white border-2 border-[#e5e5e5] rounded-full shadow-sm hover:shadow-md transition-shadow">
        <button
          onClick={() => cityInputRef.current?.focus()}
          className="flex items-center gap-2 px-4 py-2 text-left hover:bg-[#f5f5f5] rounded-full transition-colors"
        >
          <span className="text-sm font-medium text-[#0a0a0a]">
            {city || 'Anywhere'}
          </span>
        </button>
        <span className="text-[#e5e5e5]">|</span>
        <button className="flex items-center gap-2 px-4 py-2 text-left hover:bg-[#f5f5f5] rounded-full transition-colors">
          <span className="text-sm text-[#525252]">
            {stayLengths.find((s) => s.value === stayLength)?.label}
          </span>
        </button>
        <button
          onClick={handleSearch}
          className="p-3 bg-[#1a4d3e] text-white rounded-full hover:bg-[#143d31] transition-colors"
          aria-label="Search"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-stretch bg-white rounded-2xl shadow-xl border border-[#e5e5e5] overflow-hidden">
        {/* City Input */}
        <div className="relative flex-1 border-b md:border-b-0 md:border-r border-[#e5e5e5]" ref={dropdownRef}>
          <label htmlFor="city-search" className="sr-only">
            Where do you want to stay?
          </label>
          <div className="flex items-center px-6 py-4">
            <svg
              className="w-5 h-5 text-[#737373] mr-3 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <div className="flex-1">
              <p className="text-xs font-medium text-[#737373] uppercase tracking-wide">
                Where
              </p>
              <input
                ref={cityInputRef}
                id="city-search"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onFocus={() => setShowCityDropdown(true)}
                onKeyDown={handleKeyDown}
                placeholder="Search cities"
                className="w-full text-base text-[#0a0a0a] placeholder:text-[#a3a3a3] bg-transparent border-none outline-none"
                autoComplete="off"
                aria-autocomplete="list"
                aria-expanded={showCityDropdown}
                aria-controls="city-listbox"
              />
            </div>
          </div>

          {/* City Dropdown */}
          {showCityDropdown && (
            <div
              id="city-listbox"
              role="listbox"
              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-[#e5e5e5] py-2 z-50 max-h-64 overflow-y-auto"
            >
              {filteredCities.length > 0 ? (
                filteredCities.map((c) => (
                  <button
                    key={`${c.name}-${c.state}`}
                    role="option"
                    onClick={() => handleCitySelect(c.name, c.state)}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#f5f5f5] transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#f5f5f5] rounded-lg flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-[#737373]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-[#0a0a0a]">
                          {c.name}, {c.state}
                        </p>
                        <p className="text-sm text-[#737373]">
                          {c.propertyCount} properties
                        </p>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-[#737373] text-sm">
                  No cities found. Try a different search.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Date Input */}
        <div className="flex-1 border-b md:border-b-0 md:border-r border-[#e5e5e5]">
          <label htmlFor="move-in-date" className="sr-only">
            Move-in date
          </label>
          <div className="flex items-center px-6 py-4">
            <svg
              className="w-5 h-5 text-[#737373] mr-3 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <div className="flex-1">
              <p className="text-xs font-medium text-[#737373] uppercase tracking-wide">
                Move in
              </p>
              <input
                id="move-in-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                onKeyDown={handleKeyDown}
                min={new Date().toISOString().split('T')[0]}
                className="w-full text-base text-[#0a0a0a] bg-transparent border-none outline-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Stay Length Select */}
        <div className="flex-1 border-b md:border-b-0 md:border-r border-[#e5e5e5]">
          <label htmlFor="stay-length" className="sr-only">
            Length of stay
          </label>
          <div className="flex items-center px-6 py-4">
            <svg
              className="w-5 h-5 text-[#737373] mr-3 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="flex-1">
              <p className="text-xs font-medium text-[#737373] uppercase tracking-wide">
                Stay length
              </p>
              <select
                id="stay-length"
                value={stayLength}
                onChange={(e) => setStayLength(Number(e.target.value))}
                onKeyDown={handleKeyDown}
                className="w-full text-base text-[#0a0a0a] bg-transparent border-none outline-none cursor-pointer appearance-none"
              >
                {stayLengths.map((length) => (
                  <option key={length.value} value={length.value}>
                    {length.label}
                    {length.popular ? ' (most popular)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="flex items-center justify-center gap-2 px-8 py-4 md:py-0 bg-[#1a4d3e] text-white font-medium hover:bg-[#143d31] transition-colors md:rounded-r-2xl"
          aria-label="Search properties"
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
              strokeWidth={2.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span className="md:hidden lg:inline">Search</span>
        </button>
      </div>
    </div>
  );
}
