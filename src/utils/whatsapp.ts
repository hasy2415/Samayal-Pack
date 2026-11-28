import { store, formatRupees } from '../config/store'
import { products } from '../data/products'
import type { CartLine } from '../context/cart-context'

export type OrderDetails = {
  name: string
  phone: string
  address: string
  area: string
  pincode: string
  date: string
  slot: string
  instructions: string
  payment: string
}

export function createOrderMessage(items: CartLine[], details: OrderDetails, delivery: number, subtotal: number) {
  const lines = items.flatMap((line) => {
    const product = products.find((entry) => entry.id === line.productId)
    return product ? [`• ${product.name} × ${line.quantity} — ${formatRupees(product.price)} each`] : []
  })
  return [
    `Hello ${store.businessName}, I’d like to place an ingredient kit order.`,
    '',
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Delivery address: ${details.address}, ${details.area}, ${details.pincode}`,
    '',
    'Order:',
    ...lines,
    '',
    `Subtotal: ${formatRupees(subtotal)}`,
    `Delivery: ${delivery === 0 ? 'FREE' : formatRupees(delivery)}`,
    `Total: ${formatRupees(subtotal + delivery)}`,
    `First-order offer: ${store.firstOrderOfferCode} (if eligible; discount not included in this total)`,
    `Preferred date: ${details.date}`,
    `Preferred time: ${details.slot}`,
    `Payment preference: ${details.payment}`,
    `Special instructions: ${details.instructions || 'None'}`,
    '',
    'I understand this order is for ingredient kits that I will cook at home. Please acknowledge availability and confirm my order.',
  ].join('\n')
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(message)}`
}
