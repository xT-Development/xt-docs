// Shared Fumadocs layout options: the branded nav title, top links and GitHub link.
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'
import Image from 'next/image'
import { DiscordIcon } from '../components/icons'
import mark from '../public/brand/mark-primary.svg'

export function baseOptions(): BaseLayoutProps {
  return {
    githubUrl: 'https://github.com/xT-Development',
    themeSwitch: { enabled: false },
    nav: {
      url: '/',
      title: (
        <>
          <Image src={mark} alt="" height={28} priority />
          <b>xT Development</b>
        </>
      )
    },
    links: [
      { text: 'Welcome', url: '/', active: 'url' },
      {
        type: 'icon',
        label: 'Discord',
        text: 'Discord',
        url: 'https://discord.xthrasherrr.dev',
        external: true,
        icon: <DiscordIcon />
      }
    ]
  }
}
