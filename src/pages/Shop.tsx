import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { categories, products, type Category } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { formatRupees, store } from '../config/store'

export function Shop() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const requestedCategory = params.get('category')
  const selected = categories.some((category) => category.name === requestedCategory)
    ? requestedCategory as Category
    : 'All kits'
  const visible = useMemo(() => products.filter((product) =>
    (selected === 'All kits' || product.category === selected || product.additionalCategories?.includes(selected as Category)) &&
    `${product.name} ${product.description}`.toLowerCase().includes(search.toLowerCase()),
  ), [selected, search])
  const choose = (category: string) => setParams(category === 'All kits' ? {} : { category })
  return <main className="page-main">
    <div className="page-hero shop-hero"><div className="container"><span className="eyebrow">YOUR NEXT HOME-COOKED FAVOURITE</span><h1>Shop cooking <em>kits.</em></h1><p>Measured ingredients and simple instructions. You bring the kitchen magic.</p><p className="shop-delivery-note">{formatRupees(store.deliveryCharge)} delivery · Free over {formatRupees(store.freeDeliveryThreshold)} · Kovur and nearby areas</p></div></div>
    <section className="container shop-content">
      <div className="shop-tools"><div className="category-pills"><button className={selected === 'All kits' ? 'active' : ''} onClick={() => choose('All kits')}>All kits</button>{categories.map((category) => <button key={category.name} className={selected === category.name ? 'active' : ''} onClick={() => choose(category.name)}>{category.name}</button>)}</div><label className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a favourite..." aria-label="Search cooking kits" /><SlidersHorizontal size={16} /></label></div>
      <div className="catalogue-caption"><span>{visible.length} {visible.length === 1 ? 'kit' : 'kits'} to love</span><span>Ingredients supplied. Cooking happens at home.</span></div>
      {visible.length ? <div className="product-grid">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>No kits found just yet</h2><p>Try a different search or category.</p><button className="button button-dark" onClick={() => { setSearch(''); choose('All kits') }}>Show all kits</button></div>}
      <div className="safety-inline">All kits are ingredients to cook at home — not prepared meals. Refrigerate raw meat promptly after delivery.</div>
    </section>
  </main>
}
