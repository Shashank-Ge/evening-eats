import { photos, type Photo } from './images'

/**
 * The full menu. Edit dishes, prices and dietary marks here; every section
 * of the site reads from this file. Prices are in INR, before taxes.
 */

export type Course = 'starter' | 'main' | 'dessert' | 'beverage'
export type Diet = 'veg' | 'vegan' | 'egg' | 'non-veg'

export interface Dish {
  id: string
  name: string
  description: string
  price: number
  course: Course
  diet: Diet
  image: Photo
  /** Short extra notes shown as small labels */
  tags?: string[]
  signature?: boolean
  /** Beverages only */
  alcoholic?: boolean
}

export const dietLabel: Record<Diet, string> = {
  veg: 'Vegetarian',
  vegan: 'Vegan',
  egg: 'Contains egg',
  'non-veg': 'Non-vegetarian',
}

export const courseLabel: Record<Course, string> = {
  starter: 'Starter',
  main: 'Main course',
  dessert: 'Dessert',
  beverage: 'Beverage',
}

export const dishes: Dish[] = [
  // Starters
  {
    id: 'burrata', course: 'starter', diet: 'veg', price: 595, image: photos.mBurrata,
    name: 'Charred Tomato & Burrata',
    description: 'Fire-blistered heirloom tomatoes, hand-pulled burrata, curry leaf oil and toasted seeds.',
  },
  {
    id: 'tuna-crudo', course: 'starter', diet: 'non-veg', price: 745, image: photos.mTunaCrudo,
    name: 'Yellowfin Crudo',
    description: 'Sliced raw tuna, green chilli and coriander oil, pickled shallot and sea salt.',
  },
  {
    id: 'caprese', course: 'starter', diet: 'veg', price: 525, image: photos.mCaprese,
    name: 'Garden Caprese Stack',
    description: 'Layers of ripe tomato and fresh mozzarella with basil and cashew pesto.',
  },
  {
    id: 'salmon-carpaccio', course: 'starter', diet: 'non-veg', price: 795, image: photos.mSalmonCarpaccio,
    name: 'Salmon Carpaccio, Raw Mango',
    description: 'Cured salmon, raw mango, red onion and herbs dressed in kasundi mustard.',
  },
  {
    id: 'arancini', course: 'starter', diet: 'veg', price: 545, image: photos.sigArancini, signature: true,
    name: 'Truffle Mushroom Arancini',
    description: 'Crisp risotto spheres filled with wild mushroom and black truffle, on a pool of parmesan cream.',
  },
  {
    id: 'tartare', course: 'starter', diet: 'non-veg', price: 695, image: photos.mTartare,
    name: 'Tuna Tartare Bites',
    description: 'Hand-cut tuna on rice crisps with sesame, chilli jam and edible flowers.',
  },

  // Mains
  {
    id: 'duck', course: 'main', diet: 'non-veg', price: 1450, image: photos.sigDuck, signature: true,
    name: 'Tellicherry Pepper Duck',
    description: 'Dry-aged duck breast, beetroot three ways and a glossy black pepper jus.',
  },
  {
    id: 'seabass', course: 'main', diet: 'non-veg', price: 1295, image: photos.sigSeabass, signature: true,
    name: 'Coastal Seabass Moilee',
    description: 'Crisp-skinned seabass, coconut and turmeric moilee, curry leaf and tender greens.',
  },
  {
    id: 'barley', course: 'main', diet: 'vegan', price: 875, image: photos.sigBarley, signature: true,
    name: 'Smoked Barley & Wild Mushroom',
    description: 'Slow-cooked barley, foraged mushrooms and a roasted onion broth poured at the table.',
  },
  {
    id: 'salmon', course: 'main', diet: 'non-veg', price: 1195, image: photos.mSalmon,
    name: 'Pan-Roasted Salmon',
    description: 'Norwegian salmon, charred corn salsa, lime butter and a red wine reduction.',
  },
  {
    id: 'fish', course: 'main', diet: 'non-veg', price: 1095, image: photos.mFish,
    name: 'Banana Leaf Fish',
    description: 'Catch of the day steamed in banana leaf with green masala, served with tender vegetables.',
  },
  {
    id: 'chicken', course: 'main', diet: 'non-veg', price: 945, image: photos.mChicken,
    name: 'Chettinad Chicken Roulade',
    description: 'Free-range chicken rolled with Chettinad spice, pepper glaze and charred spring onion.',
  },
  {
    id: 'prawn', course: 'main', diet: 'non-veg', price: 1245, image: photos.mPrawn,
    name: 'Ghee Roast Tiger Prawns',
    description: 'Mangalorean ghee roast masala, crisp curry leaves and neer dosa on the side.',
  },
  {
    id: 'tenderloin', course: 'main', diet: 'non-veg', price: 1395, image: photos.mTenderloin,
    name: 'Kashmiri Lamb Loin',
    description: 'Lamb loin rubbed with Kashmiri chilli and fennel, smoked potato purée and greens.',
  },
  {
    id: 'risotto', course: 'main', diet: 'veg', price: 895, image: photos.mRisotto,
    name: 'Pumpkin & Sage Risotto',
    description: 'Carnaroli rice, roasted pumpkin, brown butter sage and purple potato crisps.',
  },
  {
    id: 'penne', course: 'main', diet: 'veg', price: 825, image: photos.mPenne,
    name: 'Roasted Tomato Penne',
    description: 'Bronze-cut penne, slow-roasted tomato, wilted greens, candied pecans and pecorino.',
  },
  {
    id: 'garden', course: 'main', diet: 'vegan', price: 795, image: photos.mGarden,
    name: 'The Market Garden',
    description: 'Seasonal vegetables roasted, raw and pickled, with a beetroot and sesame dressing.',
  },
  {
    id: 'aubergine', course: 'main', diet: 'vegan', price: 845, image: photos.mAubergine,
    name: 'Smoked Aubergine, Black Garlic',
    description: 'Coal-smoked aubergine, black garlic glaze, toasted sesame and microgreens.',
  },
  {
    id: 'peas', course: 'main', diet: 'veg', price: 775, image: photos.mPeas,
    name: 'Spring Peas & Malai Paneer',
    description: 'House-set paneer, sweet peas, broad beans, mint and a light green pea velouté.',
  },

  // Desserts
  {
    id: 'dome', course: 'dessert', diet: 'egg', price: 545, image: photos.sigDome, signature: true,
    name: 'Dark Chocolate Dome',
    description: '70% single-origin chocolate, filter coffee crémeux, seasonal berries.',
  },
  {
    id: 'fondant', course: 'dessert', diet: 'egg', price: 495, image: photos.mFondant,
    name: 'Chocolate Fondant',
    description: 'A molten centre, fresh berries and vanilla bean cream.',
  },
  {
    id: 'caramel', course: 'dessert', diet: 'egg', price: 425, image: photos.mCaramel,
    name: 'Burnt Jaggery Crème Caramel',
    description: 'Silky custard set with palm jaggery, with a brittle caramel shard.',
  },
  {
    id: 'pistachio', course: 'dessert', diet: 'veg', price: 475, image: photos.mPistachio,
    name: 'Pistachio & Rose',
    description: 'Pistachio sponge, rose cream and crystallised petals.',
  },
  {
    id: 'chocolate-layer', course: 'dessert', diet: 'egg', price: 525, image: photos.mChocolateLayer,
    name: 'Chocolate Opera, Salted Caramel',
    description: 'Thin layers of almond sponge, ganache and salted caramel with a sugar leaf.',
  },
  {
    id: 'parfait', course: 'dessert', diet: 'veg', price: 445, image: photos.mParfait,
    name: 'Orange & Cardamom Parfait',
    description: 'Frozen cardamom parfait, candied orange crisp and roasted nuts.',
  },

  // Beverages
  {
    id: 'old-fashioned', course: 'beverage', diet: 'vegan', price: 795, image: photos.mOldFashioned, alcoholic: true,
    name: 'Evening Old Fashioned',
    description: 'Bourbon, jaggery syrup, orange bitters and a twist of peel.',
  },
  {
    id: 'sour', course: 'beverage', diet: 'egg', price: 745, image: photos.mSour, alcoholic: true,
    name: 'Saffron Sour',
    description: 'Gin, saffron honey, lemon and a silky foam topped with dried petals.',
  },
  {
    id: 'highball', course: 'beverage', diet: 'vegan', price: 725, image: photos.mHighball, alcoholic: true,
    name: 'Rosemary Smoke Highball',
    description: 'Indian single malt, ginger soda and a sprig of torched rosemary.',
  },
  {
    id: 'negroni', course: 'beverage', diet: 'vegan', price: 845, image: photos.mNegroni, alcoholic: true,
    name: 'Kokum Negroni',
    description: 'Gin, bitter aperitivo, sweet vermouth and a whisper of kokum.',
  },
  {
    id: 'wine', course: 'beverage', diet: 'vegan', price: 650, image: photos.mWine, alcoholic: true,
    name: 'Wine by the Glass',
    description: 'A changing selection of reds and whites. Ask for tonight’s pours.',
  },
  {
    id: 'cooler', course: 'beverage', diet: 'vegan', price: 345, image: photos.mCooler, alcoholic: false,
    name: 'Hibiscus & Kokum Cooler',
    description: 'Cold-steeped hibiscus, kokum, lime and sparkling water. Alcohol free.',
  },
]

export type MenuFilter = 'starter' | 'main' | 'veg' | 'non-veg' | 'dessert' | 'beverage'

export const menuFilters: { id: MenuFilter; label: string }[] = [
  { id: 'starter', label: 'Starters' },
  { id: 'main', label: 'Main Course' },
  { id: 'veg', label: 'Vegetarian' },
  { id: 'non-veg', label: 'Non-Vegetarian' },
  { id: 'dessert', label: 'Desserts' },
  { id: 'beverage', label: 'Beverages' },
]

const isFood = (d: Dish) => d.course === 'starter' || d.course === 'main'

export function filterDishes(filter: MenuFilter): Dish[] {
  switch (filter) {
    case 'veg':
      return dishes.filter((d) => isFood(d) && (d.diet === 'veg' || d.diet === 'vegan'))
    case 'non-veg':
      return dishes.filter((d) => isFood(d) && d.diet === 'non-veg')
    default:
      return dishes.filter((d) => d.course === filter)
  }
}

const signatureOrder = ['duck', 'seabass', 'barley', 'arancini', 'dome']
export const signatureDishes = signatureOrder.map((id) => dishes.find((d) => d.id === id)!).filter((d) => d?.signature)

export const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`
