import { photos, type Photo } from './images'

/** Editorial copy for the page. Edit freely. */

export const hero = {
  eyebrow: 'By reservation only · Evenings from 6 pm',
  headline: ['Good Food.', 'Better Evenings.'],
  body: 'Where memorable flavours meet the warmth of good company. Make every evening worth remembering.',
}

export const story = {
  eyebrow: 'Our Story',
  headline: 'More Than Just A Meal.',
  lead:
    'We built Evening Eats around a simple belief: the best part of the day deserves more than a quick dinner. It deserves a table that is yours for the night.',
  paragraphs: [
    'Our kitchen cooks with the seasons and with the regions we grew up eating in. Coastal spice, Malabar pepper and slow Kashmiri braises sit next to techniques learned in kitchens far from home. Nothing is fusion for the sake of it. Every plate has to earn its place.',
    'The room is lit low and the music is kept soft, so conversation can do the rest. Service is warm, unhurried and never in the way. Stay for one course or for five. Nobody will rush you.',
  ],
  pillars: [
    { title: 'Forty seats', text: 'A small room on purpose, so every table has the kitchen’s full attention.' },
    { title: 'One seating', text: 'Your table is yours for the night. We never turn it.' },
    { title: 'Seasonal', text: 'Menus written around what the markets bring in that week.' },
  ],
}

export interface Special {
  name: string
  note: string
  description: string
  price: number
  diet: 'veg' | 'vegan' | 'egg' | 'non-veg'
  image: Photo
}

export const specials = {
  eyebrow: "Chef's Specials",
  season: 'Winter 2026',
  headline: 'Cooked for the season, gone when it ends.',
  intro:
    'A short list of plates written around the best of the winter markets. They change often and run out every night, so ask your server what is left.',
  items: [
    {
      name: 'Winter Lamb, Pomegranate Jus',
      note: 'Main · Serves one',
      description: 'Slow-roasted lamb rack, smoked pumpkin, and a pomegranate and black cardamom jus finished at the table.',
      price: 1650,
      diet: 'non-veg',
      image: photos.specialLamb,
    },
    {
      name: 'Yellowfin, Kokum & Citrus',
      note: 'Starter · Limited',
      description: 'Line-caught tuna, cured lightly in kokum, with winter citrus segments and a cold chilli broth.',
      price: 895,
      diet: 'non-veg',
      image: photos.specialTuna,
    },
    {
      name: 'Nagpur Orange Sorbet',
      note: 'Dessert · Seasonal',
      description: 'Sharp orange sorbet, burnt honey caramel and a crumble of roasted cashew.',
      price: 495,
      diet: 'veg',
      image: photos.specialCitrus,
    },
  ] satisfies Special[],
}

export interface GalleryItem {
  image: Photo
  caption: string
  /** Grid placement on large screens */
  span: 'tall' | 'wide' | 'square' | 'large'
}

export const gallery: GalleryItem[] = [
  { image: photos.galleryCandlelit, caption: 'The dining room after dark', span: 'large' },
  { image: photos.galleryToast, caption: 'Evenings worth raising a glass to', span: 'tall' },
  { image: photos.galleryPlate, caption: 'Plated at the pass', span: 'square' },
  { image: photos.galleryFlame, caption: 'The open kitchen', span: 'square' },
  { image: photos.galleryCandle, caption: 'Every table, candlelit', span: 'wide' },
  { image: photos.galleryRoom, caption: 'Tables for two, or twelve', span: 'tall' },
  { image: photos.galleryGlasses, caption: 'Low light, long conversations', span: 'tall' },
  { image: photos.galleryBooths, caption: 'The lounge', span: 'wide' },
]

export interface Testimonial {
  quote: string
  name: string
  context: string
}

/**
 * SAMPLE CONTENT. These are illustrative testimonials written for the demo
 * and are labelled as such on the page. Replace them with genuine reviews
 * (with the guests' permission) before launch.
 */
export const testimonials: Testimonial[] = [
  {
    quote: 'We came for an anniversary and stayed until they dimmed the lights. The seabass was the best thing I ate all year.',
    name: 'Sample Guest',
    context: 'Anniversary dinner',
  },
  {
    quote: 'Nobody hurried us between courses. It felt like dinner at a friend’s house, if that friend could really cook.',
    name: 'Sample Guest',
    context: 'Friday, table for four',
  },
  {
    quote: 'The smoked barley converted my meat-loving father. The pepper duck converted me. We have already booked again.',
    name: 'Sample Guest',
    context: 'Family celebration',
  },
  {
    quote: 'Quiet enough to actually talk, and the cocktails are properly made. Ask for the saffron sour.',
    name: 'Sample Guest',
    context: 'After-work drinks',
  },
]
