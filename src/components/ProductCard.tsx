import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import type { Product } from '../data/products'
import { formatRupees } from '../config/store'
import { useCart } from '../hooks/useCart'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const feedbackTimer = useRef<number | null>(null)
  useEffect(() => () => {
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
  }, [])
  const handleAdd = () => {
    setAdded(true)
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
    feedbackTimer.current = window.setTimeout(() => setAdded(false), 1500)
  }
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="image-arrow"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="product-card-info">
        <div className="product-card-top"><span className="eyebrow">{product.category}</span><span className="serves">{product.serves}</span></div>
        <Link to={`/product/${product.id}`} className="product-title">{product.name}</Link>
        <p className="product-description">{product.description}</p>
        <div className="product-card-bottom">
          <span className="price">{formatRupees(product.price)}</span>
          <div className="card-actions">
            <div className="quantity-picker card-quantity" aria-label={`Quantity for ${product.name}`}>
              <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label={`Decrease ${product.name} quantity`}><span aria-hidden="true">−</span></button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity(quantity + 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={13} /></button>
            </div>
            <button className={`add-button${added ? ' is-added' : ''}`} onClick={() => { add(product.id, quantity); handleAdd(); }} disabled={added} aria-label={added ? `${product.name} added to cart` : `Add ${product.name} to cart`}>
              <span>{added ? 'Added to cart' : 'Add to cart'}</span>
            </button>
          </div>
        </div>
        <button className="card-buy-now" type="button" onClick={() => { add(product.id, quantity); navigate('/checkout') }}>Buy Now</button>
      </div>
    </article>
  )
}
