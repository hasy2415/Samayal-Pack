export type Category =
  | 'Biryani Kits'
  | 'Vegetarian Rice Kits'
  | 'Chicken & Non-Veg Kits'
  | 'Curry Kits'
  | 'Family Combo Kits'

export type Product = {
  id: string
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
  sambar: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Rice-sambar-salad.jpg',
  tomato: 'https://images.pexels.com/photos/31109627/pexels-photo-31109627.jpeg?auto=compress&cs=tinysrgb&w=1000',
  chicken: 'https://images.pexels.com/photos/7353380/pexels-photo-7353380.jpeg?auto=compress&cs=tinysrgb&w=1000',
  pepper: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Spicy_Pepper_Chicken_Curry.jpg',
}

export const imageCredits = [
  {
    title: 'Rice-sambar-salad',
    author: 'Essh2981',
    source: 'https://commons.wikimedia.org/wiki/File:Rice-sambar-salad.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    title: 'Spicy Pepper Chicken Curry',
    author: 'Monali Mishra',
    source: 'https://commons.wikimedia.org/wiki/File:Spicy_Pepper_Chicken_Curry.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
]

export const products: Product[] = [
  {
    id: 'chicken-biryani-kit', name: 'Chicken Biryani Kit', category: 'Biryani Kits', price: 349,
    serves: '2–3 people', image: photos.biryani, imageAlt: 'A fragrant bowl of chicken biryani with herbs',
    description: 'A much-loved Chennai-style biryani, made easy at home with everything measured for you.',
    ingredients: ['Chicken 500g', 'Basmati or seeraga samba rice 500g', 'Onion', 'Tomato', 'Mint', 'Coriander', 'Ginger garlic paste', 'Biryani masala', 'Whole spices'],
    cookingTime: '50 mins', difficulty: 'Medium', storage: 'Refrigerate all ingredients on arrival. Use chicken the same day for best quality.',
    allergens: 'May contain traces of mustard and dairy. Check individual ingredient packaging.',
    meat: true, badge: 'Bestseller',
    steps: ['Rinse and soak the rice for 20 minutes. Keep the spice sachets ready.', 'Sauté sliced onion in oil until golden, then stir in ginger garlic paste and tomato.', 'Add chicken and biryani masala. Cook until the chicken is sealed and coated.', 'Add measured water, mint and coriander. Bring to a boil, then add drained rice.', 'Cover and cook on low until the rice is fluffy and chicken is fully cooked through. Rest for 5 minutes before serving.'],
    tips: ['For seeraga samba, reduce soaking time to 10 minutes.', 'Let the biryani rest covered before serving for the best aroma.'],
  },
  {
    id: 'mutton-biryani-kit', name: 'Mutton Biryani Kit', category: 'Biryani Kits', price: 599,
    serves: '2–3 people', image: photos.mutton, imageAlt: 'Traditional mutton biryani garnished with herbs',
    description: 'A slow-cooked, celebratory mutton biryani with the right spices already portioned.',
    ingredients: ['Mutton 500g', 'Rice 500g', 'Onion', 'Tomato', 'Mint', 'Coriander', 'Ginger garlic paste', 'Biryani spices'],
    cookingTime: '75 mins', difficulty: 'Medium', storage: 'Refrigerate all ingredients on arrival. Use mutton the same day for best quality.',
    allergens: 'May contain traces of mustard and dairy. Check individual ingredient packaging.',
    meat: true,
    steps: ['Rinse rice and soak for 20 minutes.', 'Brown onion in a heavy pot. Add ginger garlic paste, tomato and the spice sachet.', 'Add mutton and cook with a splash of water until tender. Pressure-cooking may be used to reduce time.', 'Add mint, coriander, measured water and drained rice.', 'Cover and cook on low until rice is done and mutton is fully cooked. Rest before serving.'],
    tips: ['Mutton tenderness varies; allow extra time if needed.', 'Keep the pot sealed while the rice steams.'],
  },
  {
    id: 'sambar-rice-kit', name: 'Sambar Rice Kit', category: 'Vegetarian Rice Kits', price: 179,
    serves: '2–3 people', image: photos.sambar, imageAlt: 'South Indian rice served with sambar and vegetable sides',
    description: 'A homestyle one-pot favourite with dal, seasonal vegetables and a balanced sambar blend.',
    ingredients: ['Rice', 'Toor dal', 'Seasonal vegetables', 'Tamarind', 'Sambar powder', 'Mustard', 'Curry leaves'],
    cookingTime: '40 mins', difficulty: 'Easy', storage: 'Store vegetables chilled and dry ingredients in a cool, dry place.',
    allergens: 'Contains mustard. Check individual ingredient packaging.',
    meat: false, badge: 'Vegetarian',
    steps: ['Rinse rice and toor dal together. Soak tamarind in warm water.', 'Pressure-cook rice and dal with measured water until soft.', 'Simmer vegetables with tamarind water and sambar powder until tender.', 'Combine the cooked rice and dal with the vegetable mixture.', 'Temper mustard and curry leaves in oil and stir through.'],
    tips: ['Adjust water for your preferred consistency.', 'A squeeze of lemon just before serving brightens the flavours.'],
  },
  {
    id: 'tomato-rice-kit', name: 'Tomato Rice Kit', category: 'Vegetarian Rice Kits', price: 149,
    serves: '2–3 people', image: photos.tomato, imageAlt: 'A bowl of South Indian tomato rice garnished with fresh cilantro',
    description: 'Tangy, gently spiced tomato rice with pre-measured ingredients for a quick lunch.',
    ingredients: ['Rice', 'Tomatoes', 'Onion', 'Curry leaves', 'Measured spices'],
    cookingTime: '30 mins', difficulty: 'Easy', storage: 'Store vegetables chilled and dry ingredients in a cool, dry place.',
    allergens: 'May contain traces of mustard. Check individual ingredient packaging.',
    meat: false,
    steps: ['Rinse rice and cook until fluffy. Spread to cool slightly.', 'Sauté onion and curry leaves in oil until softened.', 'Add chopped tomatoes and the measured spice sachet. Cook until saucy.', 'Fold in cooked rice and mix gently until evenly coated.', 'Taste, adjust salt to your preference and serve warm.'],
    tips: ['Use slightly cooled rice to keep the grains separate.', 'Pair with curd or a simple salad.'],
  },
  {
    id: 'chicken-65-kit', name: 'Chicken 65 Kit', category: 'Chicken & Non-Veg Kits', price: 249,
    serves: '2–3 people', image: photos.chicken, imageAlt: 'A vibrant bowl of spicy red Indian chicken pieces with fresh herbs and lime',
    description: 'A crisp, punchy snack-time classic with a ready-to-mix coating and seasoning.',
    ingredients: ['Chicken 500g', 'Chicken 65 masala', 'Ginger garlic paste', 'Corn flour', 'Seasoning'],
    cookingTime: '35 mins', difficulty: 'Easy', storage: 'Refrigerate all ingredients on arrival. Use chicken the same day for best quality.',
    allergens: 'Contains corn. May contain traces of gluten and soy. Check individual ingredient packaging.',
    meat: true, badge: 'Crowd favourite',
    steps: ['Pat chicken dry and cut into even-sized pieces.', 'Mix the chicken with ginger garlic paste, masala, corn flour and seasoning.', 'Rest for 15 minutes so the flavours coat the chicken.', 'Shallow-fry or air-fry in batches until golden and fully cooked through.', 'Drain briefly and serve hot with lemon wedges.'],
    tips: ['Cook in small batches to keep the coating crisp.', 'Ensure chicken is fully cooked before serving.'],
  },
  {
    id: 'pepper-chicken-kit', name: 'Pepper Chicken Kit', category: 'Chicken & Non-Veg Kits', additionalCategories: ['Curry Kits'], price: 299,
    serves: '2–3 people', image: photos.pepper, imageAlt: 'South Indian pepper chicken curry garnished with herbs',
    description: 'A bold, peppery South Indian chicken side with aromatics and spices measured out.',
    ingredients: ['Chicken', 'Black pepper masala', 'Onion', 'Curry leaves', 'Ginger garlic paste'],
    cookingTime: '40 mins', difficulty: 'Easy', storage: 'Refrigerate all ingredients on arrival. Use chicken the same day for best quality.',
    allergens: 'May contain traces of mustard. Check individual ingredient packaging.',
    meat: true,
    steps: ['Heat oil and sauté onion and curry leaves until golden.', 'Add ginger garlic paste and cook until fragrant.', 'Add chicken and the black pepper masala. Toss to coat.', 'Cover and cook until chicken is fully cooked, adding a splash of water if needed.', 'Uncover and cook until the masala clings to the chicken.'],
    tips: ['Adjust the pepper blend to taste.', 'Finish with fresh curry leaves for extra aroma.'],
  },
]

export const categories: { name: Category; image: string; caption: string }[] = [
  { name: 'Biryani Kits', image: photos.biryani, caption: 'A feast, made simple' },
  { name: 'Vegetarian Rice Kits', image: photos.sambar, caption: 'Comfort in every spoon' },
  { name: 'Chicken & Non-Veg Kits', image: photos.chicken, caption: 'Big flavour, no guesswork' },
  { name: 'Curry Kits', image: photos.pepper, caption: 'Bring home the good stuff' },
  { name: 'Family Combo Kits', image: photos.tomato, caption: 'More to share together' },
]
