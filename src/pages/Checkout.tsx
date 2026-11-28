import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CheckoutForm } from '../components/CheckoutForm'
import { products } from '../data/products'
import { formatRupees, store } from '../config/store'
import { useCart } from '../hooks/useCart'

export function Checkout() {
  const { items, subtotal } = useCart()
  const delivery = subtotal === 0 || subtotal >= store.freeDeliveryThreshold ? 0 : store.deliveryCharge
  if (!items.length) return <main className="container empty-checkout"><h1>Your basket is empty.</h1><p>Add a cooking kit before checkout.</p><Link className="button button-dark" to="/shop">Explore kits</Link></main>
  return <main className="container checkout-page">
    <div className="cart-heading"><div><span className="eyebrow">ALMOST READY FOR YOUR KITCHEN</span><h1>Delivery <em>details.</em></h1></div><Link to="/cart" className="back-link"><ArrowLeft size={16} /> Back to basket</Link></div>
    <div className="checkout-layout">
      <CheckoutForm items={items} subtotal={subtotal} delivery={delivery} />
      <aside className="order-summary checkout-summary"><h2>Your order</h2>{items.map((line) => { const product = products.find((entry) => entry.id === line.productId); return product ? <div className="checkout-item" key={line.productId}><img src={product.image} alt="" /><span><b>{product.name}</b><small>Qty {line.quantity} · {formatRupees(product.price)} each</small></span><strong>{formatRupees(product.price * line.quantity)}</strong></div> : null })}<div className="summary-row"><span>Subtotal</span><span>{formatRupees(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'FREE' : formatRupees(delivery)}</span></div><div className="summary-total"><span>Total</span><b>{formatRupees(subtotal + delivery)}</b></div><div className="ingredient-reminder">All products are ingredient kits. You’ll cook them yourself at home.</div></aside>
    </div>
  </main>
}
