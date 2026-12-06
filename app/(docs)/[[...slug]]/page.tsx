// Docs page route: renders one MDX page with its title, body and site footer.
import { createRelativeLink } from 'fumadocs-ui/mdx'
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page'
import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import lockup from '../../../public/brand/lockup-primary.svg'
import { getMDXComponents } from '../../../components/mdx'
import { SiteFooter } from '../../../components/site-footer'
import { source } from '../../../lib/source'

type Props = { params: Promise<{ slug?: string[] }> }

export default async function Page(props: Props) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const MDX = page.data.body

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      // The page footer renders its children after the previous/next pager.
      footer={{
        children: (
          <div className="border-t pt-6">
            <SiteFooter />
          </div>
        )
      }}
    >
      {/* The lockup as hero art on the welcome page only (brand governance §3, site page).
          Clear space is the lowercase x (~58px at 160 wide), measured from the nav, the
          sidebar and the screen edge: centred below lg, left-aligned (nudged 8px) from lg. */}
      {page.slugs.length === 0 && (
        <Image
          src={lockup}
          alt="xT Development"
          width={160}
          priority
          className="mx-auto mt-10 mb-16 block lg:mr-0 lg:ml-2 lg:mt-7"
        />
      )}
      {/* .display (public/brand.css) sets League Gothic in uppercase; the utilities beat Fumadocs' semibold. */}
      <DocsTitle className="display text-5xl font-normal leading-[0.9]">
        {/* "xT" keeps its casing inside uppercase display type. */}
        {page.data.title.split(/(xT)/).map((part, i) =>
          part === 'xT' ? <span key={i} className="keep">xT</span> : part
        )}
      </DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  )
}

export function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  return {
    title: page.data.title,
    description: page.data.description
  }
}
