import { Compass, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full h-dvh flex items-center justify-center bg-white">
      <div className="relative z-10 w-full max-w-md bg-neutral-50/50 backdrop-blur-sm p-8 sm:p-10 rounded-2xl flex flex-col items-center text-center gap-4 shadow-xl shadow-teal-900/5">
        <div className="rounded-2xl border border-blue-500/30 bg-neutral-50 p-4 shadow-md shadow-blue-500/10">
          <Compass className="w-8 h-8 text-blue-500" />
        </div>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-blue-500/10 text-blue-500">
          404 Error
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
          Page not found
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed max-w-sm">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. The
          route may have been moved, deleted, or the URL might be mistyped.
        </p>

        <div className="pt-2 w-full sm:w-auto">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-blue-500 text-white hover:bg-blue-400 duration-300 ease-in-out active:scale-[0.99] transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
