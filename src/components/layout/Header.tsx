'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#e5e5e5]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <nav
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-[#1a4d3e] hover:opacity-80 transition-opacity"
            aria-label="Haven, home"
          >
            <svg
              className="w-8 h-8"
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 2L2 12v18h10v-10h8v10h10V12L16 2z" />
            </svg>
            <span className="text-2xl font-semibold tracking-tight">haven</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/how-it-works"
              className="text-[#525252] hover:text-[#0a0a0a] transition-colors font-medium"
            >
              How It Works
            </Link>
            <Link
              href="/list-property"
              className="text-[#525252] hover:text-[#0a0a0a] transition-colors font-medium"
            >
              List Property
            </Link>

            {/* Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                onBlur={() => setTimeout(() => setIsAccountMenuOpen(false), 150)}
                className="flex items-center gap-2 p-2 rounded-full border-2 border-[#e5e5e5] hover:border-[#d4d4d4] hover:shadow-sm transition-all"
                aria-expanded={isAccountMenuOpen}
                aria-haspopup="true"
                aria-label="Account menu"
              >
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
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
                <div className="w-8 h-8 bg-[#1a4d3e] rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </button>

              {/* Dropdown Menu */}
              {isAccountMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-[#e5e5e5] py-2 z-50"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <Link
                    href="/login"
                    className="block px-4 py-3 text-[#0a0a0a] hover:bg-[#f5f5f5] transition-colors"
                    role="menuitem"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/signup"
                    className="block px-4 py-3 text-[#0a0a0a] hover:bg-[#f5f5f5] transition-colors font-medium"
                    role="menuitem"
                  >
                    Sign up
                  </Link>
                  <div className="border-t border-[#e5e5e5] my-2" role="separator" />
                  <Link
                    href="/how-it-works"
                    className="block px-4 py-3 text-[#525252] hover:bg-[#f5f5f5] transition-colors"
                    role="menuitem"
                  >
                    How It Works
                  </Link>
                  <Link
                    href="/help"
                    className="block px-4 py-3 text-[#525252] hover:bg-[#f5f5f5] transition-colors"
                    role="menuitem"
                  >
                    Help
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#f5f5f5] transition-colors"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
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
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#e5e5e5]">
            <div className="flex flex-col gap-2">
              <Link
                href="/login"
                className="px-4 py-3 text-[#0a0a0a] hover:bg-[#f5f5f5] rounded-lg transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="px-4 py-3 text-[#0a0a0a] hover:bg-[#f5f5f5] rounded-lg transition-colors font-medium"
              >
                Sign up
              </Link>
              <div className="border-t border-[#e5e5e5] my-2" />
              <Link
                href="/how-it-works"
                className="px-4 py-3 text-[#525252] hover:bg-[#f5f5f5] rounded-lg transition-colors"
              >
                How It Works
              </Link>
              <Link
                href="/list-property"
                className="px-4 py-3 text-[#525252] hover:bg-[#f5f5f5] rounded-lg transition-colors"
              >
                List Property
              </Link>
              <Link
                href="/help"
                className="px-4 py-3 text-[#525252] hover:bg-[#f5f5f5] rounded-lg transition-colors"
              >
                Help
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
