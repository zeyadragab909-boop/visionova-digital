import extra from './en.home.js'
import serviceCopy from './en.services.js'
import blogCopy from './en.blog.js'
import pageCopy from './en.pages.js'
import seoCopy from './en.seo.js'

export default {
  ...extra,
  ...serviceCopy,
  ...blogCopy,
  ...pageCopy,
  ...seoCopy,
  meta: { siteName: 'Visionova Digital' },
  nav: { primary: 'Primary', mobile: 'Mobile',
    home: 'Home', services: 'Services', work: 'Work', about: 'About', contact: 'Contact', blog: 'Blog', requestService: 'Request a service',
    menu: 'Open menu', close: 'Close menu', skip: 'Skip to content', backToTop: 'Back to top',
  },
  cta: { startProject: 'Start a project', backHome: 'Back to home', viewSystem: 'View design system' },
  language: { switch: 'Switch language' },
  loading: 'Loading',
  footer: {
    tagline: 'A digital marketing agency engineering growth for ambitious brands.',
    explore: 'Explore', contact: 'Contact', studio: 'Studio',
    rights: '© {{year}} Visionova Digital. All rights reserved.',
    designSystem: 'Design system', privacy: 'Privacy Policy',
    services: 'Services', getInTouch: 'Get in touch', follow: 'Follow us', languages: 'English / العربية',
  },
  stub: {
    badge: 'Foundation ready',
    title: 'This page is built in an upcoming phase',
    text: 'Routing, layout, translations and design tokens for this page are already in place.',
  },
  pages: {
    home: {
      title: 'Turn Your Ideas Into Digital Success',
      subtitle: 'Strategy, creative and technology working as one team to grow your brand.',
    },
    services: { title: 'Services', subtitle: 'Everything your brand needs to be found, remembered and chosen.' },
    work: { title: 'Work', subtitle: 'Selected campaigns and the results behind them.' },
    about: { title: 'About', subtitle: 'The team, the method and the thinking behind Visionova Digital.' },
    contact: { title: 'Contact', subtitle: 'Tell us where you want your brand to be in a year.' },
    notFound: { title: 'Page not found', subtitle: 'The page you are looking for does not exist or has moved.' },
    designSystem: {
      title: 'Design system',
      subtitle: 'Tokens and components that every page of the site is built from.',
      colors: 'Colors', typography: 'Typography', buttons: 'Buttons', cards: 'Cards and badges',
      displayFace: 'Display', bodyFace: 'Body', sampleCard: 'Interactive card',
      sampleCardText: 'Cards lift and glow on hover to show they can be opened.',
      badge: 'Now booking Q1',
    },
  },
}
