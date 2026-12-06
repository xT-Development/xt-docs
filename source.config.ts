// fumadocs-mdx build config: the xT code highlighting theme for every MDX code block.
import { defineConfig } from 'fumadocs-mdx/config'

// One ink on warm black (brand kit identity/tokens.json): paper text, muted comments, cyan
// keywords and calls, cyan-200 strings and constants. Shiki needs literal hex, not CSS vars.
const xtCode = {
  name: 'xt-ink',
  type: 'dark' as const,
  colors: { 'editor.background': '#1E1816', 'editor.foreground': '#EFE7DA' },
  tokenColors: [
    { settings: { foreground: '#EFE7DA' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#A0968B' } },
    {
      scope: ['keyword', 'storage', 'support.function', 'entity.name.function', 'variable.function'],
      settings: { foreground: '#4BD9B7' }
    },
    { scope: ['string', 'constant', 'support.constant'], settings: { foreground: '#73EECE' } }
  ]
}

export default defineConfig({
  mdxOptions: {
    // Same theme twice: the site is dark only, and Fumadocs expects a light/dark pair.
    rehypeCodeOptions: { themes: { light: xtCode, dark: xtCode } }
  }
})
