import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { formatRupees, store } from '../config/store'
import { useCart } from '../hooks/useCart'

export function Cart() {
  const { items, subtotal, setQuantity, remove } = useCart()
  const delivery = subtotal === 0 || subtotal >= store.freeDeliveryThreshold ? 0 : store.deliveryCharge
  const remaining = Math.max(0, store.freeDeliveryThreshold - subtotal)
  return <main className="container cart-page">
    <div className="cart-heading"><div><span className="eyebrow">YOUR BOX, YOUR WAY</span><h1>Your <em>basket.</em></h1></div><Link to="/shop" className="back-link"><ArrowLeft size={16} /> Keep browsing</Link></div>
    {!items.length ? <div className="empty-cart"><span className="empty-cart-icon"><ShoppingBag size={30} /></span><h2>Your basket is waiting for something lovely.</h2><p>Pick a dish and we’ll gather everything you need to cook it at home.</p><Link className="button button-dark" to="/shop">Explore cooking kits <ArrowRight size={17} /></Link></div> :
      <div className="cart-layout"><div className="cart-lines">{items.map((line) => {
        const product = products.find((entry) => entry.id === line.productId)
        if (!product) return null
        return <article className="cart-line" key={line.productId}><Link to={`/product/${product.id}`} className="cart-thumb"><img src={product.image} alt={product.imageAlt} /></Link><div className="cart-line-info"><span className="eyebrow">{product.category}</span><Link to={`/product/${product.id}`} className="cart-product-name">{product.name}</Link><span className="cart-serve">Serves {product.serves}</span><div className="cart-mobile-price">{formatRupees(product.price * line.quantity)}</div></div><div className="quantity-picker cart-quantity"><button onClick={() => setQuantity(line.productId, line.quantity - 1)} aria-label={`Decrease ${product.name} quantity`}><Minus size={14} /></button><span>{line.quantity}</span><button onClick={() => setQuantity(line.productId, line.quantity + 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={14} /></button></div><b className="line-total">{formatRupees(product.price * line.quantity)}</b><button className="remove-line" aria-label={`Remove ${product.name}`} onClick={() => remove(line.productId)}><Trash2 size={17} /></button></article>
      })}<Link to="/shop" className="back-link cart-continue"><ArrowLeft size={16} /> Add another kit</Link></div>
        <aside className="order-summary"><h2>Order summary</h2><p className="free-delivery-message">{remaining === 0 ? 'You’ve unlocked free delivery!' : `Add ${formatRupees(remaining)} more for free delivery.`}</p><div className="free-progress"><span style={{ width: `${Math.min(100, subtotal / store.freeDeliveryThreshold * 100)}%` }} /></div><div className="summary-row"><span>Subtotal</span><span>{formatRupees(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'FREE' : formatRupees(delivery)}</span></div><div className="summary-total"><span>Total</span><b>{formatRupees(subtotal + delivery)}</b></div><p className="summary-disclaimer">Final delivery availability is confirmed by our team on WhatsApp.</p><Link className="button button-orange checkout-button" to="/checkout">Continue to checkout <ArrowRight size={17} /></Link><div className="ingredient-reminder">These are ingredient kits. You’ll prepare and cook at home.</div></aside>
      </div>}
  </main>
}
