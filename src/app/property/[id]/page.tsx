'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { properties, stayLengths } from '@/data/properties';

export default function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const property = properties.find((p) => p.id === id);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [stayLength, setStayLength] = useState(30);
  const [moveInDate, setMoveInDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString().split('T')[0];
  });

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#0a0a0a] mb-4">Property not found</h1>
          <Link
            href="/search"
            className="text-[#1a4d3e] font-medium hover:underline"
          >
            Back to search
          </Link>
        </div>
      </div>
    );
  }

  const nightlyTotal = property.pricePerNight * stayLength;
  const total = nightlyTotal + property.serviceFee;
  const perNightAllIn = Math.round(total / stayLength);

  const getMoveOutDate = () => {
    const date = new Date(moveInDate);
    date.setDate(date.getDate() + stayLength);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getCancellationDate = () => {
    const date = new Date(moveInDate);
    date.setDate(date.getDate() - 7);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleReserve = () => {
    const params = new URLSearchParams({
      date: moveInDate,
      length: stayLength.toString(),
    });
    router.push(`/book/${property.id}?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Back Navigation */}
      <div className="bg-white border-b border-[#e5e5e5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 text-[#525252] hover:text-[#0a0a0a] transition-colors"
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>Back to results</span>
          </Link>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative bg-[#f5f5f5]">
        <div className="max-w-[1200px] mx-auto">
          <div className="relative aspect-[16/9] md:aspect-[21/9]">
            <Image
              src={property.images[currentImageIndex]}
              alt={`${property.name} - Photo ${currentImageIndex + 1}`}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />

            {/* Image Navigation */}
            {property.images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setCurrentImageIndex((prev) =>
                      prev === 0 ? property.images.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors"
                  aria-label="Previous image"
                >
                  <svg
                    className="w-6 h-6 text-[#0a0a0a]"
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
                </button>
                <button
                  onClick={() =>
                    setCurrentImageIndex((prev) => (prev + 1) % property.images.length)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors"
                  aria-label="Next image"
                >
                  <svg
                    className="w-6 h-6 text-[#0a0a0a]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm font-medium">
                  {currentImageIndex + 1} / {property.images.length}
                </div>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          <div className="hidden md:flex gap-2 p-4 overflow-x-auto">
            {property.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 ${
                  index === currentImageIndex
                    ? 'ring-2 ring-[#1a4d3e]'
                    : 'opacity-70 hover:opacity-100'
                } transition-all`}
              >
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-[#0a0a0a] mb-2">
                {property.name}
              </h1>
              <p className="text-lg text-[#525252]">
                {property.neighborhood}, {property.city}, {property.state}
              </p>
              <div className="flex flex-wrap gap-4 mt-4 text-[#525252]">
                <span>{property.bedrooms === 0 ? 'Studio' : `${property.bedrooms} bedroom`}</span>
                <span className="text-[#d4d4d4]">·</span>
                <span>{property.bathrooms} bathroom</span>
                <span className="text-[#d4d4d4]">·</span>
                <span>{property.sqft.toLocaleString()} sq ft</span>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-[#e5e5e5] pt-8">
              <p className="text-[#525252] text-lg leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Workspace */}
            <div className="border-t border-[#e5e5e5] pt-8">
              <h2 className="text-xl font-semibold text-[#0a0a0a] mb-4">Workspace</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 bg-[#fafafa] rounded-xl">
                  <svg
                    className="w-6 h-6 text-[#1a4d3e]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-[#525252]">
                    {property.workspace.hasDedicatedDesk ? 'Dedicated desk' : 'Work area'}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#fafafa] rounded-xl">
                  <svg
                    className="w-6 h-6 text-[#1a4d3e]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
                    />
                  </svg>
                  <span className="text-[#525252]">{property.workspace.wifiSpeed} Mbps WiFi</span>
                </div>
                {property.workspace.hasMonitor && (
                  <div className="flex items-center gap-3 p-4 bg-[#fafafa] rounded-xl">
                    <svg
                      className="w-6 h-6 text-[#1a4d3e]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-[#525252]">Monitor available</span>
                  </div>
                )}
              </div>
            </div>

            {/* What's Included */}
            <div className="border-t border-[#e5e5e5] pt-8">
              <h2 className="text-xl font-semibold text-[#0a0a0a] mb-4">Included with your stay</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {['All utilities', 'Weekly cleaning', 'Fresh linens', 'Kitchen essentials', 'Toiletries', 'Coffee & tea'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-[#1a4d3e]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[#525252]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Building Amenities */}
            <div className="border-t border-[#e5e5e5] pt-8">
              <h2 className="text-xl font-semibold text-[#0a0a0a] mb-4">Building</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {property.building.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-[#1a4d3e]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[#525252]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="border-t border-[#e5e5e5] pt-8">
              <h2 className="text-xl font-semibold text-[#0a0a0a] mb-4">Location</h2>
              <div className="bg-[#f5f5f5] rounded-2xl p-6">
                <div className="flex flex-wrap gap-6 mb-4">
                  <div>
                    <p className="text-sm text-[#737373]">Walk Score</p>
                    <p className="text-2xl font-semibold text-[#0a0a0a]">{property.walkScore}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#737373]">Bike Score</p>
                    <p className="text-2xl font-semibold text-[#0a0a0a]">{property.bikeScore}</p>
                  </div>
                </div>
                <p className="text-[#525252]">{property.nearbyHighlights}</p>
              </div>
            </div>

            {/* House Rules */}
            <div className="border-t border-[#e5e5e5] pt-8">
              <h2 className="text-xl font-semibold text-[#0a0a0a] mb-4">House rules</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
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
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-[#525252]">
                    Check-in: {property.checkIn} / Check-out: {property.checkOut}
                  </span>
                </div>
                {property.houseRules.map((rule) => (
                  <div key={rule} className="flex items-center gap-3">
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
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-[#525252]">{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cancellation Policy */}
            <div className="border-t border-[#e5e5e5] pt-8">
              <h2 className="text-xl font-semibold text-[#0a0a0a] mb-4">Cancellation policy</h2>
              <div className="space-y-2 text-[#525252]">
                <p>Full refund if canceled 7+ days before move-in.</p>
                <p>50% refund if canceled 3-7 days before.</p>
                <p>No refund within 3 days of move-in.</p>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-[140px] bg-white border border-[#e5e5e5] rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-semibold text-[#0a0a0a] mb-6">Your stay</h2>

              {/* Date Selection */}
              <div className="space-y-4 mb-6">
                <div>
                  <label
                    htmlFor="move-in"
                    className="block text-sm font-medium text-[#525252] mb-2"
                  >
                    Move in
                  </label>
                  <input
                    type="date"
                    id="move-in"
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="stay-length"
                    className="block text-sm font-medium text-[#525252] mb-2"
                  >
                    Stay length
                  </label>
                  <select
                    id="stay-length"
                    value={stayLength}
                    onChange={(e) => setStayLength(Number(e.target.value))}
                    className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e] bg-white appearance-none cursor-pointer"
                  >
                    {stayLengths.map((length) => (
                      <option key={length.value} value={length.value}>
                        {length.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Stay Summary */}
              <div className="bg-[#fafafa] rounded-xl p-4 mb-6">
                <p className="text-sm text-[#737373] mb-1">
                  {new Date(moveInDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}{' '}
                  – {getMoveOutDate()}
                </p>
                <p className="font-medium text-[#0a0a0a]">{stayLength} nights</p>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#525252]">
                    ${property.pricePerNight}/night × {stayLength} nights
                  </span>
                  <span className="text-[#0a0a0a]">${nightlyTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#525252]">Service fee</span>
                  <span className="text-[#0a0a0a]">${property.serviceFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#525252]">Cleaning</span>
                  <span className="text-[#047857]">$0</span>
                </div>
                <div className="border-t border-[#e5e5e5] pt-3 flex justify-between">
                  <span className="font-semibold text-[#0a0a0a]">Total</span>
                  <span className="font-semibold text-[#0a0a0a]">${total.toLocaleString()}</span>
                </div>
              </div>

              <p className="text-sm text-[#737373] text-center mb-6">
                That&apos;s ${perNightAllIn}/night all-in
              </p>

              {/* Reserve Button */}
              <button
                onClick={handleReserve}
                className="w-full h-14 bg-[#1a4d3e] text-white font-semibold rounded-xl hover:bg-[#143d31] transition-colors"
              >
                Reserve this stay
              </button>

              {/* Cancellation Note */}
              <div className="flex items-center gap-2 mt-4 text-sm text-[#525252]">
                <svg
                  className="w-5 h-5 text-[#047857]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Free cancellation until {getCancellationDate()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
