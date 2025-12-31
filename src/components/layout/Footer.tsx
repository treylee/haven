import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#fafafa] border-t border-[#e5e5e5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#1a4d3e] mb-4"
              aria-label="Haven, home"
            >
              <svg
                className="w-7 h-7"
                viewBox="0 0 32 32"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16 2L2 12v18h10v-10h8v10h10V12L16 2z" />
              </svg>
              <span className="text-xl font-semibold tracking-tight">haven</span>
            </Link>
            <p className="text-[#525252] text-sm leading-relaxed">
              Fully furnished stays for professionals.
              <br />
              No surprises. No hassle.
            </p>
          </div>

          {/* Stay Column */}
          <div>
            <h3 className="font-semibold text-[#0a0a0a] mb-4">Stay</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/search"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  Browse properties
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  How it works
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/quality-standard"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  Haven Standard
                </Link>
              </li>
            </ul>
          </div>

          {/* Partners Column */}
          <div>
            <h3 className="font-semibold text-[#0a0a0a] mb-4">Partners</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/list-property"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  List your property
                </Link>
              </li>
              <li>
                <Link
                  href="/property-managers"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  Property managers
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  Corporate housing
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-[#0a0a0a] mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/help"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  Help center
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#525252] hover:text-[#0a0a0a] transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#e5e5e5]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#737373] text-sm">
              &copy; {new Date().getFullYear()} Haven. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-[#737373] hover:text-[#0a0a0a] transition-colors text-sm"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-[#737373] hover:text-[#0a0a0a] transition-colors text-sm"
              >
                Terms
              </Link>
              <Link
                href="/accessibility"
                className="text-[#737373] hover:text-[#0a0a0a] transition-colors text-sm"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
