import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Category } from '../data/products'

export function CategoryCard({ category }: { category: { name: Category; image: string; caption: string } }) {
  return <Link className="category-card" to={`/shop?category=${encodeURIComponent(category.name)}`}>
    <img src={category.image} alt="" loading="lazy" />
    <span className="category-overlay" />
    <span className="category-copy"><small>{category.caption}</small><b>{category.name}</b></span>
    <span className="category-arrow"><ArrowRight size={18} /></span>
  </Link>
}
