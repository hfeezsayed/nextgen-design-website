import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#F7F9F7] flex items-center justify-center px-5 py-26">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-[#0E2F26]/[0.04] shadow-[0_18px_55px_rgba(14,47,38,0.18),0_4px_14px_rgba(14,47,38,0.06)] p-6 sm:p-14 text-center">
        {/* Success Icon */}
        <div className="mx-auto mb-8 w-18 h-18 rounded-full bg-[#E5F3EC] flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10 text-[#0E6B4D]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Heading */}
        <p className="text-sm tracking-[0.25em] uppercase text-gray-500 mb-4">
          NextGen Design
        </p>

        <h1 className="text-3xl sm:text-4xl font-semibold text-[#0E2F26] mb-5">
          Thank You for Contacting Us!
        </h1>

        <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
          Your enquiry has been received successfully. Our team will connect
          with you shortly to discuss your interior design requirements.
        </p>

        <div className="border-t border-gray-100 pt-8">
          <p className="text-gray-500 text-sm mb-6">
            We look forward to helping you create your dream space.
          </p>

          {/* Home Button */}
          <Link
            href="/"
            className="inline-block w-full sm:w-auto bg-[#0E2F26] text-white px-10 py-4 rounded-full font-medium hover:bg-[#174638] transition"
          >
            Back to Home
          </Link>

          {/* WhatsApp */}
          <div className="mt-6">
            <a
              href="https://wa.me/919867877061"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#16845D] font-medium hover:underline"
            >
              Have a question? Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
