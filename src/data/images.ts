/**
 * Every photograph on the site, in one place.
 *
 * All photos are from Unsplash and were chosen from results filtered to the
 * free Unsplash License (no Unsplash+ images). The Unsplash License allows
 * commercial use without attribution. Source page for any photo:
 *   https://unsplash.com/photos/<slug>  (search the id on unsplash.com)
 *
 * `id` is the Unsplash CDN id. `npm run images:download` saves each photo
 * as responsive WebP files in /public/images so the site can be served
 * without the CDN (set VITE_IMAGE_SOURCE=local).
 *
 * To swap in the restaurant's own photography: drop WebP files named
 * `<key>-<width>.webp` into /public/images and set VITE_IMAGE_SOURCE=local.
 */
export interface Photo {
  key: string
  id: string
  alt: string
  /** CSS object-position, used to keep the subject in frame on any crop */
  focus?: string
}

const photo = (key: string, id: string, alt: string, focus?: string): Photo => ({ key, id, alt, focus })

export const photos = {
  // Hero, story, atmosphere
  hero: photo('hero', 'photo-1663530761401-15eefb544889', 'A chef pours a glossy sauce over a plated dish in a darkened dining room', '50% 55%'),
  storyRoom: photo('story-room', 'photo-1709548145082-04d0cde481d4', 'A dimly lit dining room with set tables and warm pendant lights'),
  storyChef: photo('story-chef', 'photo-1758957097741-fea28cb227b4', 'A chef working behind a pass under warm kitchen lights'),
  storyCandle: photo('story-candle', 'photo-1642501500606-b56852b10732', 'A glass of wine beside a lit candle on a wooden table'),

  // Chef's specials
  specialsChef: photo('specials-chef', 'photo-1775513153018-0c7ac7899751', 'A chef carefully plating a dish with fine tweezers'),
  specialLamb: photo('special-lamb', 'photo-1676471932681-45fa972d848a', 'Sauce being poured over a plated main course'),
  specialTuna: photo('special-tuna', 'photo-1777897352830-3355142a33d2', 'A chef presents a plated dish of raw tuna'),
  specialCitrus: photo('special-citrus', 'photo-1759277513194-fee965299c48', 'A plated dessert of fruit sorbet with caramel sauce'),

  // Experience gallery
  galleryRoom: photo('gallery-room', 'photo-1650490632010-e18cbb694dd1', 'A round dining table with chairs in a softly lit restaurant'),
  galleryCandlelit: photo('gallery-candlelit', 'photo-1778694277039-5cbf0b9a1fcf', 'Guests enjoying a candlelit dinner in a dim restaurant'),
  galleryCandle: photo('gallery-candle', 'photo-1666600638841-4fe4a01ae260', 'A single candle glowing on a restaurant table at night'),
  galleryToast: photo('gallery-toast', 'photo-1611765083444-a3ce30f1c885', 'Two people clinking glasses of red wine over dinner'),
  galleryFlame: photo('gallery-flame', 'photo-1723967052599-93403a001bb1', 'Flames rising from a pan on the kitchen stove'),
  galleryBooths: photo('gallery-booths', 'photo-1776763255189-3c8237aec808', 'A cosy restaurant interior with tables and upholstered seating'),
  galleryGlasses: photo('gallery-glasses', 'photo-1756925974940-fbf149fa0fd2', 'Candles and wine glasses on a table in low light'),
  galleryPlate: photo('gallery-plate', 'photo-1414235077428-338989a2e8c0', 'A finely plated dish on white porcelain'),

  // Reservations
  reserveTable: photo('reserve-table', 'photo-1712630514718-3830cc6c0d0a', 'A wooden table laid with a single white plate'),

  // Signatures
  sigDuck: photo('sig-duck', 'photo-1705917893168-e03c7da62577', 'A spoon finishing a plated duck dish with sauce'),
  sigSeabass: photo('sig-seabass', 'photo-1660652377925-d615178531db', 'Seared fish on a deep blue plate with greens'),
  sigArancini: photo('sig-arancini', 'photo-1621494268492-d01b98eba7e4', 'A golden fried croquette on a dark plate with garnish'),
  sigBarley: photo('sig-barley', 'photo-1643879397174-4f10ac503566', 'A spoon of sauce poured over a grain dish with vegetables'),
  sigDome: photo('sig-dome', 'photo-1776763019215-099ec886ab92', 'A chocolate dessert topped with berries and fruit'),

  // Menu: starters
  mBurrata: photo('m-burrata', 'photo-1577969181928-69c4e557c99a', 'A plate of soft cheese with tomato and herbs'),
  mTunaCrudo: photo('m-tuna-crudo', 'photo-1794867871299-6ff782372edb', 'Thinly sliced raw tuna with green herb oil'),
  mCaprese: photo('m-caprese', 'photo-1786918518069-5794f204a520', 'A stack of tomato and soft cheese with pesto'),
  mSalmonCarpaccio: photo('m-salmon-carpaccio', 'photo-1779738193214-fb11a306033a', 'Salmon carpaccio with mango, onion and fresh herbs'),
  mTartare: photo('m-tartare', 'photo-1774806267304-669e210bc062', 'Tuna tartare bites arranged on a dark platter'),

  // Menu: mains
  mSalmon: photo('m-salmon', 'photo-1467003909585-2f8a72700288', 'Salmon fillet with fresh salsa'),
  mFish: photo('m-fish', 'photo-1676471926534-d5c9771909fa', 'A white plate of fish and vegetables'),
  mChicken: photo('m-chicken', 'photo-1689672235271-727de51355e6', 'A plated main course beside a glass of wine'),
  mPrawn: photo('m-prawn', 'photo-1593854989775-ae5e4d9e49e9', 'Cooked seafood on a black round plate'),
  mTenderloin: photo('m-tenderloin', 'photo-1689672234865-aac481f62587', 'Seared meat on a white plate with greens'),
  mRisotto: photo('m-risotto', 'photo-1797326903807-871373183cc6', 'Risotto topped with purple potato crisps and carrot'),
  mPenne: photo('m-penne', 'photo-1786036216761-9854bdc5b5d1', 'Penne with sauce, greens, pecans and grated cheese'),
  mGarden: photo('m-garden', 'photo-1769816042376-e7b16f728013', 'Fresh vegetables served on a white plate'),
  mAubergine: photo('m-aubergine', 'photo-1783682333545-955e28852c2e', 'A dish with dark glaze, sesame seeds and microgreens'),
  mPeas: photo('m-peas', 'photo-1700483540153-212f6b292447', 'A bowl of fresh peas, greens and soft cheese'),

  // Menu: desserts
  mFondant: photo('m-fondant', 'photo-1641424795072-a108a63c4b1c', 'A chocolate dessert with fresh berries on a white plate'),
  mCaramel: photo('m-caramel', 'photo-1792862242002-40af9499b301', 'A set custard with a caramel shard in a white bowl'),
  mPistachio: photo('m-pistachio', 'photo-1759277513342-f23e8a422d67', 'A green pistachio dessert with small white flowers'),
  mChocolateLayer: photo('m-chocolate-layer', 'photo-1797019005996-016d124e804b', 'A layered chocolate dessert with a sugar leaf'),
  mParfait: photo('m-parfait', 'photo-1784571249185-2f9e46acef30', 'A dessert of ice cream, nuts and an orange crisp'),

  // Menu: beverages
  mOldFashioned: photo('m-old-fashioned', 'photo-1621873495884-845a939892d1', 'A dark cocktail in a rocks glass on a wooden bar'),
  mSour: photo('m-sour', 'photo-1547193582-94aa2f9c19ff', 'A frothy cocktail in a coupe topped with dried petals'),
  mHighball: photo('m-highball', 'photo-1615553186013-06b13fe822e1', 'A smoked whisky highball with a sprig of rosemary'),
  mCooler: photo('m-cooler', 'photo-1648231839401-e46e880bce14', 'A deep red drink in a small glass'),
  mNegroni: photo('m-negroni', 'photo-1620818309871-6255570324d5', 'A ruby cocktail in a stemmed glass'),
  mWine: photo('m-wine', 'photo-1693409166438-fc92119a0060', 'Two glasses of wine on a table'),
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos
export const allPhotos: Photo[] = Object.values(photos)
