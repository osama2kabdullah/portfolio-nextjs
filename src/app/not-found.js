import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-max mx-auto text-center">
        <p className="text-sm font-bold text-accent uppercase tracking-widest">
          404 Error
        </p>
        <h1 className="mt-4 text-5xl font-extrabold text-foreground tracking-tight sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mt-6 text-lg text-muted max-w-lg mx-auto">
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-medium rounded-none hover:bg-accent-hover transition-all shadow-lg shadow-accent/20 hover:shadow-xl text-sm"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
