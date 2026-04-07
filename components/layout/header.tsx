import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-bg/80 backdrop-blur supports-[backdrop-filter]:bg-bg/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span
            aria-hidden
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent text-white text-sm font-bold shadow-sm"
          >
            L
          </span>
          <span className="text-fg">
            Linear Algebra <span className="text-fg-muted font-normal">· Learn</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/chapters"
            className="rounded-md px-3 py-1.5 text-fg-muted hover:text-fg hover:bg-bg-soft transition-colors"
          >
            Chapters
          </Link>
          <Link
            href="/about"
            className="rounded-md px-3 py-1.5 text-fg-muted hover:text-fg hover:bg-bg-soft transition-colors"
          >
            About
          </Link>
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
