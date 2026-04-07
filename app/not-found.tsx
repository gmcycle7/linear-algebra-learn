import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-sm tracking-wider text-accent">404</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
        Chapter not found
      </h1>
      <p className="mt-3 text-fg-muted">
        That page doesn't exist (yet). Some later chapters are planned but
        haven't been written.
      </p>
      <Link
        href="/chapters"
        className="mt-6 rounded-lg bg-accent px-4 py-2 font-semibold text-white hover:bg-accent/90"
      >
        Back to the course map
      </Link>
    </div>
  );
}
