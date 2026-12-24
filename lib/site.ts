/** The live site's main address. Used for link previews (LinkedIn, Slack, etc.). */
export const siteUrl = 'https://yingyulin.com'

/** Shown in link previews when a page doesn't set its own description. */
export const siteDescription =
  'Portfolio of Yingyu Lin, a software developer and MSCS student at Northeastern University in Vancouver.'

export const navItems = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/beyond-code', label: 'Beyond Code' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
] as const

/** True when `pathname` is `href` or a page nested under it (e.g. /projects/foo). */
export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}
