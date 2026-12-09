// Central site configuration. Everything marked EDIT is intentionally left empty or as a placeholder:
// no contact details have been invented. Fill them in before launch.
// Production URL. Set the SITE_URL environment variable when building (see README), e.g. https://www.example.com
// It feeds canonical URLs, Open Graph URLs, sitemap.xml and robots.txt. Empty = the current origin is used at runtime.
const BUILD_URL = typeof __SITE_URL__ !== 'undefined' ? __SITE_URL__ : ''

export const site = {
  name: 'Visionova Digital',
  fullName: 'Visionova Digital',
  url: BUILD_URL,
  themeColor: '#050706',
  twitterHandle: '', // EDIT: e.g. '@visionova' (leave empty to omit twitter:site)

  // EDIT: flip these to false once the real content is in place. While true, the matching pages are marked
  // noindex and left out of sitemap.xml so placeholder or demonstration content is not published to search engines.
  content: { blogIsSample: true, privacyIsDraft: true },

  // EDIT: real contact details. While empty, the website shows clearly marked placeholders.
  email: '',
  phone: '+201124545062',
  phoneDisplay: '+20 11 2454 5062',
  address: '',
  placeholders: { email: '[email@your-domain.com]', phone: '[+00 000 000 0000]', address: { en: '[Office address]', ar: '[عنوان المكتب]' } },

  // Currency label used for the budget ranges on the Request Service form.
  currency: 'USD',

  // EDIT: form submission. Set `endpoint` to a form service URL (e.g. Formspree, Basin, your own API)
  // that accepts a JSON POST. See src/lib/submissions.js for the full behaviour:
  //   endpoint set          -> data is POSTed to it
  //   no endpoint + email   -> opens the visitor's email app with the message pre-filled
  //   neither (current)     -> demo mode: nothing is sent and the visitor is told so honestly
  forms: { endpoint: '' },

  // Social channels. Only confirmed channels are listed; add more as they are created.
  socials: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/VisionovaDigital', placeholder: false },
    // Add more channels when they exist, e.g.:
    // { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/<account>', placeholder: false },
    // { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/<page>', placeholder: false },
    // { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@<channel>', placeholder: false },
  ],
}

export const contactValue = (key, lang = 'en') => {
  const ph = site.placeholders[key]
  return { value: site[key], text: site[key] || (typeof ph === 'object' ? ph[lang] || ph.en : ph), isPlaceholder: !site[key] }
}
