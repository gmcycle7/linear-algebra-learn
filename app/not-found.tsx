import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-mono text-sm tracking-wider text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg">
        找不到這個頁面
        <span className="block text-base font-normal text-fg-muted">
          Page not found
        </span>
      </h1>
      <p className="mt-3 text-fg-muted">
        這個頁面不存在 — that page doesn&apos;t exist.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/zh/chapters/"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90"
        >
          回到課程地圖
        </Link>
        <Link
          href="/en/chapters/"
          className="rounded-md border border-border bg-bg-elev px-4 py-2 text-sm font-medium text-fg hover:bg-bg-soft"
        >
          Course map
        </Link>
      </div>
    </div>
  );
}
