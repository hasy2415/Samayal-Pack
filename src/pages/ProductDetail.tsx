import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Clock3, Minus, Plus, Share2, ShieldCheck } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { products } from '../data/products'
import { formatRupees, store } from '../config/store'
import { useCart } from '../hooks/useCart'
import { ProductCard } from '../components/ProductCard'

export function ProductDetail() {
  const { id } = useParams()
  const product = products.find((entry) => entry.id === id)
  const [quantity, setQuantity] = useState(1)
  const [copied, setCopied] = useState(false)
  const [added, setAdded] = useState(false)
  const feedbackTimer = useRef<number | null>(null)
  const { add, items } = useCart()
  const navigate = useNavigate()
  useEffect(() => () => {
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
  }, [])
  if (!product) return <main className="container not-found"><h1>We couldn't find that kit.</h1><Link to="/shop" className="button button-dark">Back to the kits</Link></main>
  const recommendations = products
    .filter((item) => item.id !== product.id && (item.category === product.category || item.additionalCategories?.includes(product.category) || item.badge))
    .slice(0, 3)
  const addToCart = (goToCheckout = false) => {
    if (goToCheckout) {
      if (!items.some((item) => item.productId === product.id)) add(product.id, quantity)
      navigate('/checkout')
      return
    }
    add(product.id, quantity)
    setAdded(true)
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
    feedbackTimer.current = window.setTimeout(() => setAdded(false), 1500)
  }
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: product.name, text: product.description, url })
      else { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
    } catch { setCopied(false) }
  }
  return <main className="container detail-page">
    <Link className="back-link" to="/shop"><ArrowLeft size={16} /> Back to all kits</Link>
    <div className="detail-grid">
      <div className="detail-image"><img src={product.image} alt={product.imageAlt} /><span className="ingredient-ribbon">YOUR RECIPE KIT</span></div>
      <div className="detail-info"><span className="eyebrow">{product.category}</span><div className="detail-title-row"><h1>{product.name}</h1><button className="share-btn" onClick={share} aria-label="Share product"><Share2 size={18} />{copied && <span>Link copied</span>}</button></div>
        <p className="detail-description">{product.description}</p><div className="detail-price">{formatRupees(product.price)} <span>· serves {product.serves}</span></div>
        <div className="product-facts"><span><Clock3 size={16} /> {product.cookingTime}</span><span><Check size={16} /> {product.difficulty}</span><span><ShieldCheck size={16} /> Cook at home</span></div>
        <div className="kit-explainer"><b>What arrives in your box?</b><p>Measured ingredients and a simple recipe card. This is not a prepared meal — you’ll cook it fresh in your own kitchen.</p></div>
        {(product.meat || product.category === 'Prawn Biryani') && <div className="meat-warning"><b>For safe handling</b><p>Keep raw meat or prawns refrigerated immediately after delivery. Keep them separately sealed, avoid cross-contamination, and follow the supplied use-by and cooking instructions.</p></div>}
        <div className="detail-actions"><div className="quantity-picker" aria-label="Quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={16} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={16} /></button></div><button className="button button-dark" onClick={() => addToCart()} disabled={added}>{added ? <><Check size={16} /> Added to cart</> : <>Add to cart · {formatRupees(product.price * quantity)}</>}</button></div>
        <button className="button button-orange buy-now" onClick={() => addToCart(true)}>Buy now <ArrowRight size={17} /></button>
        <p className="cart-behavior-note">Buy now goes to checkout without adding this kit again if it’s already in your basket.</p>
        <p className="availability">{formatRupees(store.deliveryCharge)} delivery; free over {formatRupees(store.freeDeliveryThreshold)}. Serving {store.deliveryLocations.slice(0, 3).join(', ')} and nearby. <Link to="/contact">Check your area</Link></p>
        <p className="allergen-line"><b>Storage:</b> {product.storage}<br /><b>Allergen information:</b> {product.allergens}</p>
      </div>
    </div>
    <div className="recipe-section"><div className="recipe-heading"><span className="eyebrow">A LITTLE GUIDANCE FOR YOUR KITCHEN</span><h2>Let’s make <em>{product.name.replace(' Kit', '')}.</em></h2><p>Ingredients, instructions and a few tips — everything you need to get started.</p></div>
      <div className="recipe-grid"><div className="recipe-card"><h3>In your kit</h3><ul className="ingredient-list">{product.ingredients.map((ingredient) => <li key={ingredient}><span className="ingredient-check"><Check size={13} /></span>{ingredient}</li>)}</ul><p className="ingredient-note">Please check ingredient labels for the most up-to-date allergen information.</p></div>
        <div className="recipe-card"><h3>Cooking method <span className="recipe-time"><Clock3 size={14} /> {product.cookingTime}</span></h3><ol className="method-list">{product.steps.map((step) => <li key={step}>{step}</li>)}</ol><h4>From our kitchen notes</h4><ul className="tips-list">{product.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul></div></div>
      {store.youtubeVideoUrl && <a className="text-link recipe-video" href={store.youtubeVideoUrl} target="_blank" rel="noreferrer">Watch the cooking demo <ArrowRight size={16} /></a>}
      {!store.youtubeVideoUrl && <p className="video-placeholder">Cooking demonstrations coming soon.</p>}
    </div>
    <section className="related-section">
      <div className="section-heading"><div><span className="eyebrow">A LITTLE MORE FOR YOUR MENU</span><h2>You might also <em>love</em></h2><p>Pair a favourite, or save another dish for later.</p></div><Link className="text-link" to="/shop">Shop all kits <ArrowRight size={16} /></Link></div>
      <div className="product-grid">{recommendations.map((item) => <ProductCard key={item.id} product={item} />)}</div>
    </section>
  </main>
}
