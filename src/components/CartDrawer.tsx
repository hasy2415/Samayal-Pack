import { useEffect } from 'react'
import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { formatRupees, store } from '../config/store'
import { useCart } from '../hooks/useCart'

export function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, subtotal, setQuantity } = useCart()
  const delivery = subtotal === 0 || subtotal >= store.freeDeliveryThreshold ? 0 : store.deliveryCharge

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null
  return <div className="drawer-layer">
    <button className="drawer-backdrop" onClick={onClose} aria-label="Close basket preview" />
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div className="drawer-heading"><h2 id="drawer-title">Your basket <span>({items.reduce((count, item) => count + item.quantity, 0)})</span></h2><button className="icon-btn" onClick={onClose} aria-label="Close basket"><X size={21} /></button></div>
      {!items.length ? <div className="drawer-empty"><ShoppingBag size={28} /><p>Your basket is ready for a little something.</p><Link className="button button-dark" to="/shop" onClick={onClose}>Explore cooking kits</Link></div> :
        <>
          <div className="drawer-lines">{items.map((line) => {
            const product = products.find((entry) => entry.id === line.productId)
            return product ? <div className="drawer-line" key={line.productId}><img src={product.image} alt="" /><div className="drawer-line-info"><b>{product.name}</b><span>{formatRupees(product.price)}</span><div className="quantity-picker cart-quantity"><button onClick={() => setQuantity(line.productId, line.quantity - 1)} aria-label={`Decrease ${product.name} quantity`}><Minus size={13} /></button><span>{line.quantity}</span><button onClick={() => setQuantity(line.productId, line.quantity + 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={13} /></button></div></div><strong>{formatRupees(product.price * line.quantity)}</strong></div> : null
          })}</div>
          <div className="drawer-summary"><div className="summary-row"><span>Subtotal</span><b>{formatRupees(subtotal)}</b></div><div className="summary-row"><span>Delivery</span><b>{delivery === 0 ? 'FREE' : formatRupees(delivery)}</b></div><div className="summary-total"><span>Total</span><b>{formatRupees(subtotal + delivery)}</b></div><p>Ingredient kits to cook at home. Delivery is confirmed on WhatsApp.</p><Link className="button button-orange drawer-checkout" to="/cart" onClick={onClose}>View basket & checkout <ArrowRight size={16} /></Link></div>
        </>}
    </aside>
  </div>
}
