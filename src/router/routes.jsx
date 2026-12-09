import { lazy } from 'react'
import Home from '../pages/Home'

// Lazy route components with a preload hook (called on nav hover/focus so pages open instantly).
const page = (loader) => { const C = lazy(loader); C.preload = loader; return C }

// Single source of truth for navigation + routing.
// `labelKey` is a translation key; `nav` controls header/footer visibility.
export const routes = [
  { path: '/', labelKey: 'nav.home', nav: true, component: Object.assign(Home, { preload: () => Promise.resolve() }) },
  { path: '/services', labelKey: 'nav.services', nav: true, component: page(() => import('../pages/Services')) },
  { path: '/work', labelKey: 'nav.work', nav: true, component: page(() => import('../pages/Work')) },
  { path: '/blog', labelKey: 'nav.blog', nav: true, component: page(() => import('../pages/Blog')) },
  { path: '/about', labelKey: 'nav.about', nav: true, component: page(() => import('../pages/About')) },
  { path: '/contact', labelKey: 'nav.contact', nav: true, component: page(() => import('../pages/Contact')) },
  { path: '/request-service', labelKey: 'nav.requestService', nav: false, component: page(() => import('../pages/RequestService')) },
  { path: '/privacy-policy', labelKey: 'footer.privacy', nav: false, component: page(() => import('../pages/PrivacyPolicy')) },
  { path: '/design-system', labelKey: 'footer.designSystem', nav: false, component: page(() => import('../pages/DesignSystem')) },
]
export const NotFound = page(() => import('../pages/NotFound'))
export const BlogPost = page(() => import('../pages/BlogPost'))
export const ServiceDetail = page(() => import('../pages/ServiceDetail'))
export const navRoutes = routes.filter((r) => r.nav)

export function preloadForPath(path) {
  const exact = routes.find((r) => r.path === path)
  if (exact) return exact.component.preload()
  if (path.startsWith('/services/')) return ServiceDetail.preload()
  if (path.startsWith('/blog/')) return BlogPost.preload()
}
