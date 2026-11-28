import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { formatRupees } from '../config/store'
import { useCart } from '../hooks/useCart'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const feedbackTimer = useRef<number | null>(null)
  useEffect(() => () => {
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
  }, [])
  const handleAdd = () => {
    add(product.id)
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
          <button className={`add-button${added ? ' is-added' : ''}`} onClick={handleAdd} disabled={added} aria-label={added ? `${product.name} added to cart` : `Add ${product.name} to cart`}>
            {added ? <Check size={17} /> : <Plus size={17} />}<span>{added ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
