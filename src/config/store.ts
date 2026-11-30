export const store = {
  businessName: 'SAMAYAL BOX',
  whatsappNumber: '919962607941',
  phone: '+91 99626 07941',
  email: 'mrsyedali44@gmail.com',
  address: 'Kovur, Chennai, Tamil Nadu, India',
  deliveryCharge: 40,
  freeDeliveryThreshold: 799,
  deliveryLocations: ['Nesapakkam', 'K.K. Nagar', 'Kovur', 'Gerugambakkam', 'Mangadu', 'Kundrathur', 'Porur'],
  deliverySlots: ['10:00 AM – 1:00 PM', '1:00 PM – 4:00 PM', '5:00 PM – 8:00 PM'],
  instagramUrl: 'https://www.instagram.com/',
  firstOrderOffer: 'Get ₹50 off your first order above ₹499',
  firstOrderOfferCode: 'FIRST50',
  weekendSpecialTitle: 'Make a little more time for a meal together.',
  weekendSpecialDescription: 'Pick a biryani kit and a favourite side. We’ll bring the measured ingredients and simple steps; the weekend cooking is yours.',
  cashOnDeliveryEnabled: false,
  youtubeVideoUrl: '',
}

export const formatRupees = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
