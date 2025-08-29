"use client";
export default function Footer() {

  return (
    <footer
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="mt-12 border-t border-gray-200 pt-8 pb-4 text-center text-sm text-gray-600"
        >
          <p>© {new Date().getFullYear()} MediScript. All rights reserved.</p>
          <p className="mt-2">
            MediScript is HIPAA-compliant and designed for healthcare privacy.
          </p>
        </div>
      </div>
    </footer>
  );
}
