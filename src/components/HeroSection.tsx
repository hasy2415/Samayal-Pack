import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatRupees, store } from '../config/store'

export function HeroSection() {
  return <section className="hero">
    <img className="hero-photo" src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=2000&q=88" alt="A festive bowl of biryani with fresh herbs" />
    <div className="hero-shade" />
    <div className="container hero-content">
      <div className="hero-copy">
        <span className="hero-kicker"><span /> YOUR FAVOURITE FOOD. EVERYTHING IN ONE BOX.</span>
        <h1>Your favourite home-cooked dishes. <em>Without the ingredient hunt.</em></h1>
        <p>Measured ingredients, aromatic spices and simple recipes—delivered for you to cook fresh at home.</p>
        <div className="hero-actions"><Link className="button button-orange" to="/shop">Shop cooking kits <ArrowRight size={17} /></Link><a className="button button-ghost" href={`https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(`Hello ${store.businessName}, I’d like help choosing a cooking kit.`)}`} target="_blank" rel="noreferrer">Order on WhatsApp</a></div>
        <p className="hero-delivery-note">{formatRupees(store.deliveryCharge)} delivery · Free over {formatRupees(store.freeDeliveryThreshold)} · Serving Kovur and nearby areas</p>
        <div className="hero-footnote"><span><Check size={14} /> Ingredient kits, not ready-made food</span><span><Check size={14} /> Made for home cooking</span></div>
      </div>
      <div className="hero-stamp"><span>YOUR KITCHEN</span><strong>gets<br />a little<br /><i>lovelier</i></strong><span>ONE BOX AT A TIME</span></div>
    </div>
    <a className="hero-scroll" href="#featured"><ArrowDown size={16} /> SCROLL TO EXPLORE</a>
  </section>
}
