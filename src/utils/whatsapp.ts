import { store, formatRupees } from '../config/store'
import { products } from '../data/products'
import type { CartLine } from '../context/cart-context'

export type OrderDetails = {
  name: string
  phone: string
  address: string
  area: string
  date: string
  slot: string
  instructions: string
  payment: string
}

export function createOrderMessage(items: CartLine[], details: OrderDetails, delivery: number, subtotal: number) {
  const lines = items.flatMap((line) => {
    const product = products.find((entry) => entry.id === line.productId)
    return product ? [
      `Product name: ${product.name}`,
      `Quantity: ${line.quantity}`,
      `Unit price: ${formatRupees(product.price)}`,
      `Line total: ${formatRupees(product.price * line.quantity)}`,
    ] : []
  })
  return [
    'SAMAYAL BOX – NEW ORDER',
    '',
    `Customer name: ${details.name}`,
    `Mobile number: ${details.phone}`,
    `Delivery address: ${details.address}`,
    `Area: ${details.area}`,
    `Preferred delivery date: ${details.date}`,
    `Preferred time slot: ${details.slot}`,
    '',
    'ORDER DETAILS:',
    ...lines,
    '',
    `Subtotal: ${formatRupees(subtotal)}`,
    `Delivery charge: ${delivery === 0 ? 'FREE' : formatRupees(delivery)}`,
    `Grand total: ${formatRupees(subtotal + delivery)}`,
    `Payment preference: ${details.payment}`,
    `Special instructions: ${details.instructions || 'None'}`,
    '',
    'Please confirm availability and my order. Thank you!',
  ].join('\n')
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(message)}`
}
