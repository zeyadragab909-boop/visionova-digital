// About, Contact, Request Service, shared form copy and Privacy Policy (English)
export default {
  forms: {
    errors: { required: 'Please fill in this field.', email: 'Enter a valid email address.', phone: 'Enter a valid phone number, for example +00 000 000 0000.', short: 'Please add a little more detail.', pastDate: 'Choose today or a future date.', choose: 'Please choose an option.' },
    error: 'Something went wrong while sending. Please try again.',
    result: {
      sent: { title: 'Thank you!', text: 'We received your message and will get back to you soon.' },
      mailto: { title: 'Your email is ready', text: 'Your email app should open with the message filled in. If nothing opens, copy it and send it to {{email}}.' },
      demo: { title: 'Nothing was sent yet', text: 'This website is not connected to a submission service yet, so your message was not delivered. Copy it and send it to us once our contact details are published.' },
      open: 'Open email app', copy: 'Copy message', copied: 'Copied',
    },
  },
  about: {
    title: 'About',
    hero: { badge: 'About Visionova Digital', title: 'An integrated digital marketing agency.', text: 'Visionova Digital brings strategy, creative and technology together, so brands can grow with one team and one plan.', primary: 'Start a Project', secondary: 'Our Services', pillars: ['Strategy', 'Creative', 'Technology'], measured: 'Measured growth' },
    intro: { badge: 'Who we are', title: 'One agency for the whole digital journey.', text: 'Visionova Digital is a digital marketing and creative solutions agency. We combine social media, SEO, web development, advertising, AI video, video editing and graphic design into one integrated offer, so your brand does not have to coordinate separate vendors.', text2: 'Our work is guided by one idea: every creative decision should have a purpose, and every result should be measurable.' },
    story: {
      badge: 'Our story', title: 'The thinking behind Visionova Digital', quote: 'Great marketing is planned as a system, not assembled from parts.',
      chapters: [
        { t: 'The idea', d: 'Visionova Digital is built around a simple belief: brands grow faster when strategy, creative and technology are planned together instead of being bought separately.' },
        { t: 'The approach', d: 'We design our services to work as one system. Content informs search, search informs advertising, and design and video give every channel a consistent voice.' },
        { t: 'What we are building', d: 'We are building an agency that stays close to its clients\' goals, reports honestly and keeps learning from new tools, including AI.' },
      ],
    },
    vm: { vision: 'Our vision', visionText: 'To be the digital partner ambitious brands trust to turn ideas into measurable growth.', mission: 'Our mission', missionText: 'To give every client one integrated team for strategy, creative and technology, with clear goals, honest reporting and work we are proud of.' },
    values: {
      badge: 'Core values', title: 'What guides our work',
      items: [
        { t: 'Purposeful creativity', d: 'Ideas should be original and serve a clear goal.' }, { t: 'Clarity', d: 'Plain language, clear plans and no jargon.' },
        { t: 'Integrity', d: 'Honest advice and honest reporting, even when the answer is uncomfortable.' }, { t: 'Quality', d: 'Details matter, from a headline to a line of code.' },
        { t: 'Collaboration', d: 'We work as part of your team, not at arm\'s length.' }, { t: 'Curiosity', d: 'We keep learning new tools, formats and methods.' },
      ],
    },
    expertise: { badge: 'Our expertise', title: 'Seven disciplines, one team', text: 'Each discipline is strong on its own and stronger together. Select one to learn more.' },
    philosophy: {
      badge: 'Working philosophy', title: 'How we think about the work',
      items: [
        { t: 'Strategy before tactics.', d: 'We start with goals and audiences, then choose the channels.' }, { t: 'Creative that can be measured.', d: 'Every idea is tied to a metric we can track.' },
        { t: 'Technology as a multiplier.', d: 'Modern tools and AI help us deliver faster and scale further.' }, { t: 'Partnership over projects.', d: 'We aim for long-term relationships, not one-off deliveries.' },
      ],
    },
    future: {
      badge: 'Looking ahead', title: 'Growing with our clients', text: 'Our plans focus on widening what we can offer and being closer to the brands we serve.',
      items: [
        { t: 'Mansoura office', d: 'We are preparing to open an office in Mansoura. Details will be announced here.', tag: 'Coming soon' },
        { t: 'Expanding services', d: 'We will keep adding capabilities as our clients\' needs evolve.' },
        { t: 'AI-powered production', d: 'We will keep exploring AI tools for faster, more creative production.' },
        { t: 'Bilingual reach', d: 'English and Arabic are built into everything we do.' },
      ],
    },
    cta: { title: 'Let\'s build something remarkable together', text: 'Tell us about your brand and your goals, and we will suggest where to start.', primary: 'Request a service', secondary: 'Contact us' },
  },
  contact: {
    title: 'Contact',
    hero: { badge: 'Contact', title: 'Let\'s talk about your next project.', text: 'Send us a message or request a service. We will reply with ideas and a clear next step.', message: 'Send a message', request: 'Request a service' },
    info: { badge: 'Get in touch', title: 'How to reach us', email: 'Email', phone: 'Phone', office: 'Office', languages: 'Languages', languagesValue: 'English and Arabic', follow: 'Follow us', placeholderLink: 'Placeholder link. Replace it with the real profile URL.' },
    form: { badge: 'Send a message', title: 'Write to us', text: 'Share a few details and we will get back to you.', name: 'Full name', email: 'Email address', topic: 'Topic', message: 'Your message', send: 'Send message', sending: 'Sending...', again: 'Send another message', topics: { general: 'General inquiry', quote: 'Project or quote', partnership: 'Partnership', support: 'Existing project' } },
    office: { badge: 'Coming soon', tag: 'Announcement', title: 'Our Mansoura office is on the way', text: 'We are preparing to open an office in Mansoura. The address and opening details will be announced here as soon as they are confirmed.', city: 'Mansoura' },
    faq: {
      badge: 'FAQ', title: 'Questions before you write',
      items: [
        { q: 'How do I start a project?', a: 'Use the Request a Service form. Tell us what you need, your budget range and when you want to start, and we will follow up.' },
        { q: 'Which languages do you work in?', a: 'English and Arabic. This website, our content and our services support both.' },
        { q: 'Can I combine several services?', a: 'Yes. Our services are designed to work together, and most brands benefit from combining two or more.' },
        { q: 'Where is Visionova Digital based?', a: 'We are preparing to open an office in Mansoura. Details will be announced on this page.' },
        { q: 'What should I include in my message?', a: 'Your goals, your audience, any deadline and links to your website or social pages. The more context, the better our reply.' },
      ],
    },
  },
  request: {
    badge: 'Request a service', title: 'Start your project', subtitle: 'Tell us what you need in three quick steps. It takes about two minutes.',
    steps: ['About you', 'Your project', 'Details'], stepOf: 'Step {{n}} of {{total}}', next: 'Continue', back: 'Back', submit: 'Submit request', submitting: 'Sending...', again: 'Edit or send another request',
    heading: ['Tell us about you', 'What do you need?', 'Describe your project'],
    fields: { name: 'Full name', email: 'Email address', phone: 'Phone number', company: 'Company or brand name', service: 'Required service', budget: 'Estimated budget', start: 'Expected starting date', startDate: 'Starting date', description: 'Project description' },
    hints: { phone: 'Include the country code.', service: 'Pick the closest match. You can mention others in your description.', budget: 'A rough range is fine. It helps us suggest the right scope.', description: 'Goals, audience, timeline, links, anything that helps us understand the project.' },
    advice: 'Not sure, I need advice',
    budget: { unsure: 'Not sure yet', lt500: 'Under 500 {{c}}', r1: '500 - 2,000 {{c}}', r2: '2,000 - 5,000 {{c}}', r3: '5,000+ {{c}}' },
    startOptions: { asap: 'As soon as possible', month: 'Within a month', quarter: 'In 1 to 3 months', flexible: 'Flexible', date: 'Choose a date' },
    summary: { title: 'Your request', empty: 'Not selected yet' },
    aside: { title: 'What happens next', steps: ['We review your request.', 'We reply with questions or ideas.', 'We agree on scope and get started.'] },
    mailSubject: 'Service request: {{service}}', summaryTitle: 'New service request',
  },
  privacy: {
    title: 'Privacy Policy', badge: 'Legal', subtitle: 'How information is handled on this website.', updated: 'Last updated: [[Date]]', onThisPage: 'On this page',
    draft: { title: 'Template: review before publishing', text: 'This page is a structured template. Items highlighted like [[this]] are placeholders that the company must complete and confirm, and the final text should be reviewed by qualified legal counsel before publication.' },
    sections: [
      { id: 'collection', t: 'Information we collect', b: [['p', '[[Company legal name]] ("we", "us") may collect information that you choose to provide through this website, such as the details you enter in the contact form and the service request form: your name, email address, phone number, company or brand name, project details, budget range and preferred starting date.'], ['p', 'Information collected automatically: [[Describe any analytics or log data that is collected, or state that none is collected]].']] },
      { id: 'use', t: 'How we use information', b: [['p', 'Information you provide is intended to be used to:'], ['ul', ['Respond to your messages and service requests.', 'Prepare proposals and communicate about projects you ask about.', '[[Add any other purposes, for example improving the website or marketing communications, only if they apply]].']]] },
      { id: 'protection', t: 'Data protection', b: [['p', 'We aim to protect the information you share. [[Describe the technical and organizational security measures that are actually in place]].'], ['p', 'No method of transmission over the internet or of electronic storage is completely secure.']] },
      { id: 'cookies', t: 'Cookies and local storage', b: [['p', 'This website stores your language preference in your browser\'s local storage so it can remember it between visits.'], ['p', '[[Describe any cookies used for analytics, advertising or other purposes, or state that none are used]]. You can clear or block stored data in your browser settings.']] },
      { id: 'third-parties', t: 'Third-party services', b: [['p', 'Operating this website may involve third-party services, for example hosting, form processing, analytics and social platforms. [[List each third-party service, its purpose and a link to its privacy policy]].'], ['p', 'Links to social platforms lead to websites we do not control, and their own privacy policies apply there.']] },
      { id: 'rights', t: 'Your rights', b: [['p', 'Depending on where you live, you may have rights over your personal information, such as access, correction, deletion, restriction or objection. [[Describe how these requests can be made, how they are handled, and which laws apply]].']] },
      { id: 'changes', t: 'Changes to this policy', b: [['p', '[[Describe how changes to this policy will be communicated and where the latest version is published]].']] },
      { id: 'contact', t: 'Contact information', b: [['p', 'For questions about this policy or your information, contact [[Privacy contact name]] at [[Privacy contact email]] or write to [[Postal address]].']] },
    ],
  },
}
