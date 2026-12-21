import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b1120] px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-sky-400">404 Error</p>
      <h1 className="mt-2 text-4xl font-bold text-white">Page Not Found</h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="pm-btn-primary mt-6 px-6 py-2.5 text-sm">
        Return Home
      </Link>
    </div>
  );
}