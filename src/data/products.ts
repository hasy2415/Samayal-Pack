export type Category = 'Chicken Biryani' | 'Mutton Biryani' | 'Prawn Biryani'

export type Product = {
  id: string
  slug: string
  name: string
  category: Category
  additionalCategories?: Category[]
  price: number
  serves: string
  image: string
  imageAlt: string
  description: string
  ingredients: string[]
  cookingTime: string
  difficulty: 'Easy' | 'Medium'
  storage: string
  allergens: string
  meat: boolean
  steps: string[]
  tips: string[]
  badge?: string
}

const photos = {
  biryani: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=85',
  mutton: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1000&q=85',
  prawn: '/assets/prawn-biryani.jpg',
}

export const imageCredits = [
  {
    title: 'Prawn Biryani, Hyderabad',
    author: 'Abhinaba Basu',
    source: 'https://commons.wikimedia.org/wiki/File:Prawn_Biryani,_Hyderabad.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
]

export const products: Product[] = [
  {
    id: 'chicken-biryani-kit', slug: 'chicken-biryani-kit', name: 'Chicken Biryani Kit', category: 'Chicken Biryani', price: 349,
    serves: '2–3 people', image: photos.biryani, imageAlt: 'A fragrant bowl of chicken biryani with herbs',
    description: 'Everything measured for a fragrant homemade chicken biryani.',
    ingredients: ['Chicken 500g', 'Basmati or seeraga samba rice 500g', 'Onion', 'Tomato', 'Mint', 'Coriander', 'Ginger garlic paste', 'Biryani masala', 'Whole spices'],
    cookingTime: '50 mins', difficulty: 'Medium', storage: 'Refrigerate all ingredients on arrival. Use chicken the same day for best quality.',
    allergens: 'May contain traces of mustard and dairy. Check individual ingredient packaging.',
    meat: true, badge: 'Bestseller',
    steps: ['Rinse and soak the rice for 20 minutes. Keep the spice sachets ready.', 'Sauté sliced onion in oil until golden, then stir in ginger garlic paste and tomato.', 'Add chicken and biryani masala. Cook until the chicken is sealed and coated.', 'Add measured water, mint and coriander. Bring to a boil, then add drained rice.', 'Cover and cook on low until the rice is fluffy and chicken is fully cooked through. Rest for 5 minutes before serving.'],
    tips: ['For seeraga samba, reduce soaking time to 10 minutes.', 'Let the biryani rest covered before serving for the best aroma.'],
  },
  {
    id: 'mutton-biryani-kit', slug: 'mutton-biryani-kit', name: 'Mutton Biryani Kit', category: 'Mutton Biryani', price: 599,
    serves: '2–3 people', image: photos.mutton, imageAlt: 'Traditional mutton biryani garnished with herbs',
    description: 'A complete raw ingredient kit for rich, celebratory mutton biryani.',
    ingredients: ['Mutton 500g', 'Rice 500g', 'Onion', 'Tomato', 'Mint', 'Coriander', 'Ginger garlic paste', 'Biryani spices'],
    cookingTime: '75 mins', difficulty: 'Medium', storage: 'Refrigerate all ingredients on arrival. Use mutton the same day for best quality.',
    allergens: 'May contain traces of mustard and dairy. Check individual ingredient packaging.',
    meat: true,
    steps: ['Rinse rice and soak for 20 minutes.', 'Brown onion in a heavy pot. Add ginger garlic paste, tomato and the spice sachet.', 'Add mutton and cook with a splash of water until tender. Pressure-cooking may be used to reduce time.', 'Add mint, coriander, measured water and drained rice.', 'Cover and cook on low until rice is done and mutton is fully cooked. Rest before serving.'],
    tips: ['Mutton tenderness varies; allow extra time if needed.', 'Keep the pot sealed while the rice steams.'],
  },
  {
    id: 'prawn-biryani-kit', slug: 'prawn-biryani-kit', name: 'Prawn Biryani Kit', category: 'Prawn Biryani', price: 449,
    serves: '2–3 people', image: photos.prawn, imageAlt: 'Prawn biryani served as a cooked presentation of the kit',
    description: 'Cleaned raw prawns and measured ingredients for a fresh seafood biryani.',
    ingredients: ['Cleaned raw prawns 300–400g', 'Biryani rice 500g', 'Onion', 'Tomato', 'Mint', 'Coriander', 'Ginger garlic paste', 'Measured spices', 'Whole spices'],
    cookingTime: '40 mins', difficulty: 'Easy', storage: 'Refrigerate seafood and other chilled ingredients immediately after delivery. Follow the supplied use-by and cooking instructions.',
    allergens: 'Contains crustacean shellfish. May contain other allergens; check individual ingredient packaging.',
    meat: false, badge: 'Seafood favourite',
    steps: ['Rinse and soak the rice. Keep all measured sachets ready.', 'Sauté onion and ginger garlic paste, then add tomato and spices.', 'Stir in the cleaned raw prawns briefly and remove them if the recipe calls for a gentle later addition.', 'Add measured water and bring to a boil with mint and coriander.', 'Add drained rice, cover and cook gently until rice is done and prawns are fully cooked. Rest briefly before serving.'],
    tips: ['Prawns cook quickly; avoid prolonged high heat.', 'Follow the supplied instructions for your exact spice and rice quantities.'],
  },
]

export const categories: { name: Category; image: string; caption: string }[] = [
  { name: 'Chicken Biryani', image: photos.biryani, caption: 'The classic family favourite' },
  { name: 'Mutton Biryani', image: photos.mutton, caption: 'Rich and celebratory' },
  { name: 'Prawn Biryani', image: photos.prawn, caption: 'Fresh seafood, easy to cook' },
]
