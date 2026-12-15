import type { Profile } from '@/types/content'

export const profile: Profile = {
  name: 'Nadim El Chammaii',
  title: 'Full-Stack Software Developer',
  heroHeadline: 'I build web apps and AI features, and ship them to',
  heroHeadlineAccent: 'production.',
  heroSubtext:
    'Software & web app developer. Every project below has a live demo you can try.',
  availabilityBadge: 'Available for freelance work',
  aboutParagraphs: [
    'I\'m a full-stack software developer with hands-on experience across the backend, the frontend and the database, building applications that connect a database, a backend API, and a real user interface into one working product.',
    'I\'m currently a Software Developer at Soft Masters, and I hold a BSc in Computer Science from the Lebanese International University. I care about seeing projects through to production, not just writing code. That\'s part of why I built and deployed TrackMyWallet, a personal finance tracker, end-to-end myself.',
    'I also take on freelance projects, including web apps, AI features, and custom software.',
  ],
  email: 'nadimelchammaii@gmail.com',
  githubUrl: 'https://github.com/nadimelchammaii-hash',
  githubHandle: 'nadimelchammaii-hash',
  linkedinUrl: 'https://www.linkedin.com/in/nadimelchammaii/',
  cvUrl: '/cv.pdf',
}

export const UPWORK_URL = 'https://www.upwork.com/freelancers/~01c1a4163effd63221?mp_source=share'

// WhatsApp number in international format, digits only (country code first, no "+" or spaces).
export const WHATSAPP_NUMBER = '96178989231'
export const WHATSAPP_GREETING = 'Hi Nadim, I saw your portfolio and I\'d like to talk about a project.'

/** wa.me link that opens a WhatsApp chat with the given pre-filled message. */
export function whatsappUrl (text: string = WHATSAPP_GREETING): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
