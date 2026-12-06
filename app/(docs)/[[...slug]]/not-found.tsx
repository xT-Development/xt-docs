// 404 for docs routes: shown inside the docs layout when no page matches the URL.
import { DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page'
import Link from 'next/link'

export default function NotFound() {
  return (
    <DocsPage>
      <DocsTitle className="display text-5xl font-normal leading-[0.9]">Page not found</DocsTitle>
      <DocsDescription>That page moved or never existed. Use the search at the top, or start again from the welcome page.</DocsDescription>
      {/* The view's one cyan button: flat ink, accent-strong on hover. */}
      <Link
        href="/"
        className="w-fit bg-fd-primary px-4 py-2 text-sm font-semibold text-fd-primary-foreground hover:bg-(--color-accent-strong)"
      >
        Back to the welcome page
      </Link>
    </DocsPage>
  )
}
