/**
 * Business details, in one place.
 *
 * Everything marked PLACEHOLDER must be replaced with the restaurant's real
 * details before launch. Nothing here describes a real address, phone
 * number or business.
 */

export interface OpeningHours {
  /** 0 = Sunday ... 6 = Saturday */
  day: number
  label: string
  /** 24h "HH:MM", or null when closed. Close may pass midnight, e.g. "00:30" */
  open: string | null
  close: string | null
}

export const site = {
  /**
   * Portfolio / concept mode. While enabled, the site shows a slim "concept
   * project" bar with an explainer, labels itself as fictional in the footer
   * and page title, and asks search engines not to index it. Set
   * enabled: false when this becomes a real restaurant's site.
   */
  demo: {
    enabled: true,
    author: 'Shashank',
    /** Optional link for the author's name, e.g. a portfolio or LinkedIn URL */
    authorUrl: '',
  },

  name: 'Evening Eats',
  tagline: 'Good Food. Better Evenings.',
  description:
    'Evening Eats is a contemporary dining room for long dinners, seasonal plates and slow conversation. Reserve your table for the evening.',
  url: 'https://evening-eats-demo.netlify.app', // live domain, used for SEO and social tags
  timezone: 'Asia/Kolkata',

  contact: {
    addressLines: ['100 Demo Street', 'Indiranagar'], // PLACEHOLDER (fictional)
    city: 'Bengaluru', // PLACEHOLDER
    country: 'IN',
    phoneDisplay: '+91 00000 00000', // PLACEHOLDER
    phoneHref: 'tel:+910000000000', // PLACEHOLDER
    email: 'hello@example.com', // PLACEHOLDER
    reservationsEmail: 'reservations@example.com', // PLACEHOLDER
  },


  hours: [
    { day: 1, label: 'Monday', open: null, close: null },
    { day: 2, label: 'Tuesday', open: '18:00', close: '23:30' },
    { day: 3, label: 'Wednesday', open: '18:00', close: '23:30' },
    { day: 4, label: 'Thursday', open: '18:00', close: '23:30' },
    { day: 5, label: 'Friday', open: '18:00', close: '00:30' },
    { day: 6, label: 'Saturday', open: '12:30', close: '00:30' },
    { day: 0, label: 'Sunday', open: '12:30', close: '23:00' },
  ] satisfies OpeningHours[],

  /** Reservation rules used by the booking form */
  booking: {
    maxDaysAhead: 60,
    minGuests: 1,
    maxGuests: 10,
    largeGroupNote: 'For 11 or more guests, or private dining, please write to us.',
    /** Seating slots offered, 24h. Filtered by the day's opening hours. */
    slots: ['12:30', '13:00', '13:30', '14:00', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
    /** Last seating must be at least this many minutes before closing */
    lastSeatingBeforeCloseMin: 90,
  },

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' }, // PLACEHOLDER: profile URL
    { label: 'Facebook', href: 'https://www.facebook.com/' }, // PLACEHOLDER
    { label: 'Zomato', href: 'https://www.zomato.com/' }, // PLACEHOLDER
  ],
} as const

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'experience', label: 'Experience' },
  { id: 'reservations', label: 'Reservations' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof nav)[number]['id']
