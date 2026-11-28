import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { products } from '../data/products'
import { CartContext, type CartLine, type CartContextValue } from './cart-context'

const STORAGE_KEY = 'samayal-box-cart'

function readCart(): CartLine[] {
  let raw: string | null
  try {
    raw = localStorage.getItem(STORAGE_KEY)
  } catch (error) {
    console.error('Unable to read the saved cart from local storage.', error)
    return []
  }
  if (!raw) return []

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch (error) {
    console.error('The saved cart is not valid JSON.', error)
    return []
  }
  if (!Array.isArray(parsed)) {
    console.error('The saved cart has an invalid format.')
    return []
  }
  return parsed.filter((line): line is CartLine =>
    typeof line?.productId === 'string' &&
    products.some((product) => product.id === line.productId) &&
    Number.isInteger(line?.quantity) && line.quantity > 0,
  )
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(readCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.error('Unable to save the cart to local storage.', error)
    }
  }, [items])

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((sum, line) => {
      const product = products.find((entry) => entry.id === line.productId)
      return sum + (product?.price ?? 0) * line.quantity
    }, 0)
    return {
      items,
      count: items.reduce((sum, line) => sum + line.quantity, 0),
      subtotal,
      add: (productId, quantity = 1) => setItems((current) => {
        const existing = current.find((line) => line.productId === productId)
        return existing
          ? current.map((line) => line.productId === productId ? { ...line, quantity: line.quantity + quantity } : line)
          : [...current, { productId, quantity }]
      }),
      setQuantity: (productId, quantity) => setItems((current) =>
        quantity < 1 ? current.filter((line) => line.productId !== productId)
          : current.map((line) => line.productId === productId ? { ...line, quantity } : line)),
      remove: (productId) => setItems((current) => current.filter((line) => line.productId !== productId)),
      clear: () => setItems([]),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
