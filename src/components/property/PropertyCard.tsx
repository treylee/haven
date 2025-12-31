'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/data/properties';

interface PropertyCardProps {
  property: Property;
  stayLength?: number;
}

export default function PropertyCard({ property, stayLength = 30 }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const totalPrice = property.pricePerNight * stayLength + property.serviceFee;
  const pricePerMonth = Math.round(totalPrice);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <article className="group">
      <Link
        href={`/property/${property.id}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a4d3e] focus-visible:ring-offset-4 rounded-2xl"
        aria-label={`${property.name} in ${property.neighborhood}, ${property.city}. ${property.type}. $${pricePerMonth.toLocaleString()} per month total.`}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#f5f5f5] mb-4">
          {!imageError ? (
            <Image
              src={property.images[currentImageIndex]}
              alt={`${property.name} - Photo ${currentImageIndex + 1}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              onError={() => setImageError(true)}
              priority={currentImageIndex === 0}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[#f5f5f5]">
              <svg
                className="w-12 h-12 text-[#d4d4d4]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
              </svg>
            </div>
          )}

          {/* Image Navigation */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                aria-label="Previous image"
              >
                <svg
                  className="w-4 h-4 text-[#0a0a0a]"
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
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                aria-label="Next image"
              >
                <svg
                  className="w-4 h-4 text-[#0a0a0a]"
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

              {/* Image Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {property.images.slice(0, 5).map((_, index) => (
                  <span
                    key={index}
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      index === currentImageIndex
                        ? 'bg-white'
                        : 'bg-white/50'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-[#0a0a0a] text-lg leading-tight group-hover:text-[#1a4d3e] transition-colors">
                {property.name}
              </h3>
              <p className="text-[#737373] text-sm">
                {property.neighborhood}, {property.city}
              </p>
            </div>
          </div>

          <p className="text-[#525252] text-sm">
            {property.bedrooms === 0 ? 'Studio' : `${property.bedrooms} bed`}
            {property.amenities.length > 0 && (
              <span className="text-[#a3a3a3]"> · </span>
            )}
            {property.amenities.slice(0, 2).join(' · ')}
          </p>

          <p className="font-semibold text-[#0a0a0a]">
            ${pricePerMonth.toLocaleString()}
            <span className="text-[#737373] font-normal">/mo total</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
