'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { properties } from '@/data/properties';

type BookingStep = 1 | 2 | 3;

export default function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const dateParam = searchParams.get('date') || '';
  const lengthParam = parseInt(searchParams.get('length') || '30', 10);

  const property = properties.find((p) => p.id === id);

  const [step, setStep] = useState<BookingStep>(1);
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [guestInfo, setGuestInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    reason: 'work',
  });
  const [paymentOption, setPaymentOption] = useState<'full' | 'split'>('split');
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvc: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#0a0a0a] mb-4">Property not found</h1>
          <Link href="/search" className="text-[#1a4d3e] font-medium hover:underline">
            Back to search
          </Link>
        </div>
      </div>
    );
  }

  const nightlyTotal = property.pricePerNight * lengthParam;
  const total = nightlyTotal + property.serviceFee;
  const splitPayment = Math.round(total / 2);

  const getMoveOutDate = () => {
    const date = new Date(dateParam);
    date.setDate(date.getDate() + lengthParam);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getCancellationDate = () => {
    const date = new Date(dateParam);
    date.setDate(date.getDate() - 7);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-[#047857] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-semibold text-[#0a0a0a] mb-4">Booking confirmed!</h1>
          <p className="text-[#525252] mb-6">
            Your stay at {property.name} is confirmed. We&apos;ve sent a confirmation email to{' '}
            {guestInfo.email} with all the details.
          </p>
          <div className="bg-[#fafafa] rounded-xl p-4 mb-6 text-left">
            <div className="flex gap-4">
              <div className="relative w-24 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={property.images[0]}
                  alt={property.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-[#0a0a0a]">{property.name}</h3>
                <p className="text-sm text-[#737373]">
                  {property.neighborhood}, {property.city}
                </p>
                <p className="text-sm text-[#525252] mt-1">
                  {new Date(dateParam).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}{' '}
                  – {getMoveOutDate()}
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full h-12 bg-[#1a4d3e] text-white font-semibold rounded-xl hover:bg-[#143d31] transition-colors flex items-center justify-center"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Header */}
      <div className="bg-white border-b border-[#e5e5e5]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              href={`/property/${property.id}`}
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
              <span>Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#737373]">Step {step} of 3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-[#e5e5e5]">
        <div className="max-w-[900px] mx-auto">
          <div className="flex">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-1 ${s <= step ? 'bg-[#1a4d3e]' : 'bg-[#e5e5e5]'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-3">
            {/* Step 1: Review Details */}
            {step === 1 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h1 className="text-2xl font-semibold text-[#0a0a0a] mb-6">Review your stay</h1>

                {/* Property Summary */}
                <div className="flex gap-4 p-4 bg-[#fafafa] rounded-xl mb-6">
                  <div className="relative w-24 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={property.images[0]}
                      alt={property.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0a0a0a]">{property.name}</h3>
                    <p className="text-sm text-[#737373]">
                      {property.neighborhood}, {property.city}
                    </p>
                    <p className="text-sm text-[#525252] mt-1">
                      {new Date(dateParam).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}{' '}
                      – {getMoveOutDate()} ({lengthParam} nights)
                    </p>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="border-t border-[#e5e5e5] pt-6 mb-6">
                  <h2 className="font-semibold text-[#0a0a0a] mb-4">Price breakdown</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-[#525252]">
                        ${property.pricePerNight}/night × {lengthParam} nights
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
                      <span className="font-semibold text-[#0a0a0a]">
                        ${total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Agreement */}
                <div className="border-t border-[#e5e5e5] pt-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedToRules}
                      onChange={(e) => setAgreedToRules(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-2 border-[#e5e5e5] text-[#1a4d3e] focus:ring-[#1a4d3e]"
                    />
                    <span className="text-[#525252]">
                      I agree to the{' '}
                      <button type="button" className="text-[#1a4d3e] underline">
                        house rules
                      </button>{' '}
                      and{' '}
                      <button type="button" className="text-[#1a4d3e] underline">
                        cancellation policy
                      </button>
                    </span>
                  </label>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!agreedToRules}
                  className="w-full h-14 mt-6 bg-[#1a4d3e] text-white font-semibold rounded-xl hover:bg-[#143d31] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to guest info
                </button>
              </div>
            )}

            {/* Step 2: Guest Information */}
            {step === 2 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h1 className="text-2xl font-semibold text-[#0a0a0a] mb-6">Guest information</h1>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-[#525252] mb-2"
                    >
                      Full legal name (as on ID)
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      value={guestInfo.fullName}
                      onChange={(e) =>
                        setGuestInfo({ ...guestInfo, fullName: e.target.value })
                      }
                      className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e]"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#525252] mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={guestInfo.email}
                      onChange={(e) =>
                        setGuestInfo({ ...guestInfo, email: e.target.value })
                      }
                      className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e]"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[#525252] mb-2"
                    >
                      Phone number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={guestInfo.phone}
                      onChange={(e) =>
                        setGuestInfo({ ...guestInfo, phone: e.target.value })
                      }
                      className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e]"
                      placeholder="(555) 555-5555"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reason"
                      className="block text-sm font-medium text-[#525252] mb-2"
                    >
                      Reason for stay (optional)
                    </label>
                    <select
                      id="reason"
                      value={guestInfo.reason}
                      onChange={(e) =>
                        setGuestInfo({ ...guestInfo, reason: e.target.value })
                      }
                      className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e] bg-white appearance-none cursor-pointer"
                    >
                      <option value="work">Work relocation</option>
                      <option value="remote">Remote work</option>
                      <option value="travel">Extended travel</option>
                      <option value="medical">Medical stay</option>
                      <option value="other">Other</option>
                    </select>
                    <p className="text-sm text-[#737373] mt-2">
                      Helps us improve your experience
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 h-14 border-2 border-[#e5e5e5] text-[#0a0a0a] font-semibold rounded-xl hover:bg-[#f5f5f5] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!guestInfo.fullName || !guestInfo.email || !guestInfo.phone}
                    className="flex-1 h-14 bg-[#1a4d3e] text-white font-semibold rounded-xl hover:bg-[#143d31] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue to payment
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h1 className="text-2xl font-semibold text-[#0a0a0a] mb-6">Payment</h1>

                {/* Payment Options */}
                <div className="space-y-3 mb-6">
                  <h2 className="font-medium text-[#0a0a0a]">Pay now</h2>
                  <label className="flex items-center gap-3 p-4 border-2 border-[#e5e5e5] rounded-xl cursor-pointer hover:border-[#d4d4d4] transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentOption === 'full'}
                      onChange={() => setPaymentOption('full')}
                      className="w-5 h-5 text-[#1a4d3e] focus:ring-[#1a4d3e]"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-[#0a0a0a]">Full amount</p>
                      <p className="text-sm text-[#737373]">
                        Pay ${total.toLocaleString()} now
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border-2 border-[#e5e5e5] rounded-xl cursor-pointer hover:border-[#d4d4d4] transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentOption === 'split'}
                      onChange={() => setPaymentOption('split')}
                      className="w-5 h-5 text-[#1a4d3e] focus:ring-[#1a4d3e]"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-[#0a0a0a]">Split payment</p>
                      <p className="text-sm text-[#737373]">
                        Pay ${splitPayment.toLocaleString()} now, remaining due later
                      </p>
                    </div>
                  </label>
                </div>

                {/* Card Details */}
                <div className="border-t border-[#e5e5e5] pt-6">
                  <h2 className="font-medium text-[#0a0a0a] mb-4">Card details</h2>
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="cardNumber"
                        className="block text-sm font-medium text-[#525252] mb-2"
                      >
                        Card number
                      </label>
                      <input
                        type="text"
                        id="cardNumber"
                        value={cardInfo.number}
                        onChange={(e) =>
                          setCardInfo({ ...cardInfo, number: e.target.value })
                        }
                        className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e]"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="expiry"
                          className="block text-sm font-medium text-[#525252] mb-2"
                        >
                          Expiry (MM/YY)
                        </label>
                        <input
                          type="text"
                          id="expiry"
                          value={cardInfo.expiry}
                          onChange={(e) =>
                            setCardInfo({ ...cardInfo, expiry: e.target.value })
                          }
                          className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e]"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cvc"
                          className="block text-sm font-medium text-[#525252] mb-2"
                        >
                          CVC
                        </label>
                        <input
                          type="text"
                          id="cvc"
                          value={cardInfo.cvc}
                          onChange={(e) =>
                            setCardInfo({ ...cardInfo, cvc: e.target.value })
                          }
                          className="w-full h-12 px-4 border-2 border-[#e5e5e5] rounded-xl focus:outline-none focus:border-[#1a4d3e]"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Security Note */}
                <div className="flex items-center gap-2 mt-4 text-sm text-[#737373]">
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
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  <span>256-bit encryption · PCI compliant</span>
                </div>

                {/* Terms */}
                <p className="text-sm text-[#737373] mt-6">
                  By confirming, you agree to our{' '}
                  <Link href="/terms" className="text-[#1a4d3e] underline">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-[#1a4d3e] underline">
                    Privacy Policy
                  </Link>
                  .
                </p>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 h-14 border-2 border-[#e5e5e5] text-[#0a0a0a] font-semibold rounded-xl hover:bg-[#f5f5f5] transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={!cardInfo.number || !cardInfo.expiry || !cardInfo.cvc || isProcessing}
                    className="flex-1 h-14 bg-[#1a4d3e] text-white font-semibold rounded-xl hover:bg-[#143d31] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <svg
                          className="animate-spin w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Processing...
                      </>
                    ) : (
                      <>
                        Confirm and pay $
                        {paymentOption === 'full'
                          ? total.toLocaleString()
                          : splitPayment.toLocaleString()}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-2">
            <div className="sticky top-[140px] bg-white rounded-2xl p-6 shadow-sm">
              {/* Property Card */}
              <div className="flex gap-4 pb-6 border-b border-[#e5e5e5]">
                <div className="relative w-24 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={property.images[0]}
                    alt={property.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0a0a0a]">{property.name}</h3>
                  <p className="text-sm text-[#737373]">
                    {property.neighborhood}, {property.city}
                  </p>
                  <p className="text-sm text-[#525252] mt-1">{property.type}</p>
                </div>
              </div>

              {/* Stay Details */}
              <div className="py-6 border-b border-[#e5e5e5]">
                <h3 className="font-medium text-[#0a0a0a] mb-2">Your stay</h3>
                <p className="text-[#525252]">
                  {new Date(dateParam).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}{' '}
                  – {getMoveOutDate()}
                </p>
                <p className="text-[#737373] text-sm">{lengthParam} nights</p>
              </div>

              {/* Price */}
              <div className="pt-6">
                <div className="flex justify-between mb-2">
                  <span className="text-[#525252]">Total</span>
                  <span className="font-semibold text-[#0a0a0a]">
                    ${total.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#047857]">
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
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Free cancellation until {getCancellationDate()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
