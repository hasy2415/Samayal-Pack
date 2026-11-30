import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { CartDrawer } from './CartDrawer'
import { store } from '../config/store'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { count } = useCart()
  const close = () => setOpen(false)
  return (
    <>
      <div className="announcement">Raw biryani ingredient kits <span>·</span> {store.deliveryLocations.slice(0, 2).join(' & ')} and nearby Chennai areas</div>
      <header className="site-header">
        <div className="nav-wrap container">
          <button className="icon-btn mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <Link className="brand" to="/" onClick={close} aria-label="Samayal Box home">
            <img className="brand-logo" src="/assets/samayal-box-logo.png" alt="" />
          </Link>
          <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
            <NavLink to="/" onClick={close}>Home</NavLink>
            <a href="/#featured" onClick={close}>Our Kits</a>
            <a href="/#how-it-works" onClick={close}>How It Works</a>
          </nav>
          <a className="nav-order" href="/#featured">Order Now</a>
          <button type="button" className="cart-link" aria-label={`Open basket, ${count} items`} aria-expanded={cartOpen} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={19} /><span className="cart-label">Cart</span>
            {count > 0 && <span className="cart-count" aria-live="polite">{count}</span>}
          </button>
        </div>
      </header>
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
