import { ArrowRight, Check, Clock3, CookingPot, Leaf, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories, products } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { store } from '../config/store'
import { HeroSection } from '../components/HeroSection'
import { CategoryCard } from '../components/CategoryCard'

const testimonials = [
  { quote: 'Demo testimonial — replace with a verified customer story before publishing.', name: 'Sample customer', meta: 'Demo content' },
  { quote: 'Demo testimonial — replace with a verified customer story before publishing.', name: 'Sample customer', meta: 'Demo content' },
  { quote: 'Demo testimonial — replace with a verified customer story before publishing.', name: 'Sample customer', meta: 'Demo content' },
]

export function Home() {
  return (
    <main>
      <HeroSection />

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><Leaf /><span><b>Fresh ingredients</b><small>Picked for your recipe</small></span></div>
          <div><PackageCheck /><span><b>Pre-measured portions</b><small>Less prep, less waste</small></span></div>
          <div><CookingPot /><span><b>Easy instructions</b><small>Cook with confidence</small></span></div>
          <div><ShieldCheck /><span><b>Home delivery</b><small>Across select Chennai areas</small></span></div>
        </div>
      </section>

      <section className="section container" id="featured">
        <div className="section-heading"><div><span className="eyebrow">A GOOD PLACE TO START</span><h2>Our most-loved <em>cooking kits</em></h2><p>All the ingredients you need. Nothing you don’t.</p></div><Link className="text-link" to="/shop">Shop all kits <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{products.filter((product) => ['chicken-biryani-kit', 'sambar-rice-kit', 'chicken-65-kit'].includes(product.id)).map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="category-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">WHAT ARE YOU CRAVING?</span><h2>Pick your kind of <em>comfort</em></h2></div><Link className="text-link" to="/shop">View all categories <ArrowRight size={16} /></Link></div>
          <div className="category-grid">{categories.map((category) => <CategoryCard key={category.name} category={category} />)}</div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="container how-layout">
          <div className="how-intro"><span className="eyebrow">A LITTLE PREP. A LOT OF JOY.</span><h2>From our box<br />to your <em>table.</em></h2><p>We take the guesswork out of meal prep, so you can enjoy the good bit: cooking and sharing a meal.</p><Link className="button button-dark" to="/shop">Find your next dish <ArrowRight size={17} /></Link></div>
          <div className="steps">
            <div className="step"><span className="step-num">01</span><div><h3>Choose a dish</h3><p>Pick a favourite from our growing menu of home-style recipes.</p></div><span className="step-icon"><Sparkles /></span></div>
            <div className="step"><span className="step-num">02</span><div><h3>We pack your kit</h3><p>Ingredients and measured spices, ready for your kitchen.</p></div><span className="step-icon"><PackageCheck /></span></div>
            <div className="step"><span className="step-num">03</span><div><h3>Cook, serve, enjoy</h3><p>Follow the simple steps and make it your own at home.</p></div><span className="step-icon"><CookingPot /></span></div>
          </div>
        </div>
      </section>

      <section className="promise-section" id="our-promise">
        <div className="promise-image"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85" alt="Fresh vegetables and herbs ready for home cooking" loading="lazy" /><span className="image-note">MADE FOR YOUR KITCHEN</span></div>
        <div className="promise-copy"><span className="eyebrow">THE SAMAYAL BOX WAY</span><h2>Good food starts with <em>good ingredients.</em></h2><p>We bring together ingredients in the right amounts, so you can spend less time planning and more time making a meal your own.</p><ul><li><Check /> Clear ingredient lists, right on every kit</li><li><Check /> Simple steps for cooks of every level</li><li><Check /> Raw meat separately sealed for safe handling</li><li><Check /> You cook it fresh, just the way you like</li></ul><Link className="text-link" to="/policies">Read about our ingredients & handling <ArrowRight size={16} /></Link></div>
      </section>

      <section className="offer-band"><div className="container offer-inner">      <div><span className="eyebrow">A LITTLE SOMETHING FOR YOUR FIRST BOX</span><h2>{store.firstOrderOffer}</h2><p>Mention code <b>{store.firstOrderOfferCode}</b> on WhatsApp. Our team confirms eligibility; the offer is not included in the displayed total.</p></div><Link to="/shop" className="button button-cream">Build your first box <ArrowRight size={17} /></Link><span className="offer-spark">✳</span></div></section>

      <section className="container weekend-promo"><div className="weekend-copy"><span className="eyebrow">A WEEKEND TABLE TO LOOK FORWARD TO</span><h2>{store.weekendSpecialTitle}</h2><p>{store.weekendSpecialDescription}</p><Link className="text-link" to="/shop">Build your weekend menu <ArrowRight size={16} /></Link></div><div className="weekend-image"><img src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1000&q=85" alt="Mutton biryani, a celebratory home-cooked favourite" loading="lazy" /><span>MADE TO BE SHARED</span></div></section>

      <section className="section container">
        <div className="section-heading"><div><span className="eyebrow">FROM OUR TABLE (DEMO CONTENT)</span><h2>Kind words, <em>coming soon.</em></h2><p>These are clearly marked placeholders — real customer stories will appear here once verified.</p></div></div>
        <div className="testimonial-grid">{testimonials.map((item, index) => <article className="testimonial" key={index}><div className="demo-label">DEMO · NOT A CUSTOMER REVIEW</div><div className="quote-mark">“</div><p>{item.quote}</p><div className="testimonial-by"><span className="avatar">{item.name.slice(0, 1)}</span><span><b>{item.name}</b><small>{item.meta}</small></span></div></article>)}</div>
      </section>

      <section className="faq-section" id="faq"><div className="container faq-layout"><div><span className="eyebrow">THE IMPORTANT BITS</span><h2>Good questions.<br /><em>Honest answers.</em></h2><p>Need a hand? We’re just a message away.</p><a className="text-link" href={`https://wa.me/${store.whatsappNumber}`} target="_blank" rel="noreferrer">Ask us on WhatsApp <ArrowRight size={16} /></a></div><div className="faq-list">
        <details><summary>Is this a ready-to-eat meal? <span>+</span></summary><p>No. SAMAYAL BOX kits contain measured raw ingredients and cooking instructions. You prepare and cook the dish at home.</p></details>
        <details><summary>Where do you deliver? <span>+</span></summary><p>We currently serve {store.deliveryLocations.join(', ')} and nearby locations in Chennai. Message us with your pincode to check availability.</p></details>
        <details><summary>How should I store the ingredients? <span>+</span></summary><p>Refrigerate raw meat immediately after delivery. Keep produce chilled and dry pantry ingredients in a cool, dry place. See each kit for specific guidance.</p></details>
        <details><summary>How do I place an order? <span>+</span></summary><p>Add kits to your cart, share your delivery details and choose Place Order on WhatsApp. Your order is not confirmed until our team acknowledges it.</p></details>
      </div></div></section>
      <div className="delivery-note"><Clock3 size={16} /><span>Local delivery only, for now. Check your area at checkout.</span></div>
    </main>
  )
}
