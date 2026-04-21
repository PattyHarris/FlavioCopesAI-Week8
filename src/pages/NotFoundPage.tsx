import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <h1 className="text-5xl font-headline italic text-on-surface">Page not found</h1>
      <p className="mt-4 text-on-surface-variant">The route exists in the project brief, but not at this URL.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-primary px-6 py-4 text-sm font-semibold text-on-primary">
        Go home
      </Link>
    </main>
  );
}
