import { ArrowRight, ChefHat, Check, Clock3, PackageCheck, Scale, Search, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { store } from '../config/store'
import { HeroSection } from '../components/HeroSection'

export function Home() {
  return (
    <main>
      <HeroSection />

      <section className="section container" id="featured">
        <div className="section-heading"><div><span className="eyebrow">CHOOSE YOUR BIRYANI</span><h2>Choose Your <em>Biryani</em></h2><p>Your kitchen. Your cooking. Our complete ingredient kit.</p></div></div>
        <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="container how-layout">
          <div className="how-intro"><span className="eyebrow">HOW IT WORKS</span><h2>One box.<br />One <em>delicious meal.</em></h2><p>From choosing your kit to serving biryani at home, every step is simple.</p><Link className="button button-cream" to="/shop">Choose a Kit <ArrowRight size={17} /></Link></div>
          <div className="steps">
            <div className="step"><span className="step-num">01</span><div><h3>Choose Your Kit</h3><p>Select chicken, mutton or prawn biryani.</p></div><span className="step-icon"><Search /></span></div>
            <div className="step"><span className="step-num">02</span><div><h3>We Prepare Your Box</h3><p>Your raw ingredients, measured rice and spices are packed together.</p></div><span className="step-icon"><PackageCheck /></span></div>
            <div className="step"><span className="step-num">03</span><div><h3>Cook and Enjoy</h3><p>Follow our simple instructions and prepare biryani at home.</p></div><span className="step-icon"><ChefHat /></span></div>
          </div>
        </div>
      </section>

      <section className="promise-section" id="our-promise">
        <div className="promise-image"><img src="/assets/prawn-biryani.jpg" alt="Colorful prawn biryani, shown as a serving suggestion" loading="lazy" /><span className="image-note">A SERVING SUGGESTION · COOK AT HOME</span></div>
        <div className="promise-copy"><span className="eyebrow">WHAT'S INSIDE YOUR BOX?</span><h2>Everything You Need. <em>Nothing Extra to Search For.</em></h2><p>Each kit brings the ingredients together in quantities measured for the selected biryani recipe.</p><ul><li><Check /> Fresh raw meat or cleaned raw prawns</li><li><Check /> Quality biryani rice</li><li><Check /> Measured spice mix and whole spices</li><li><Check /> Fresh herbs and cooking essentials</li><li><Check /> Simple step-by-step cooking instructions</li></ul><Link className="text-link" to="/policies">Read ingredient & handling guidance <ArrowRight size={16} /></Link></div>
      </section>

      <section className="benefits-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">WHY SAMAYAL BOX?</span><h2>More biryani. <em>Less searching.</em></h2></div></div>
          <div className="benefit-grid">
            <article><Search /><h3>No Ingredient Hunting.</h3><p>Everything needed for the recipe arrives together.</p></article>
            <article><Scale /><h3>Perfectly Measured Ingredients.</h3><p>Rice and spices are portioned for your selected kit.</p></article>
            <article><ChefHat /><h3>Easy-to-Follow Recipe.</h3><p>Simple steps help you cook with confidence.</p></article>
            <article><Share2 /><h3>Enjoy Homemade Biryani.</h3><p>Cook fresh, serve at home and share the meal.</p></article>
          </div>
        </div>
      </section>

      <section className="offer-band"><div className="container offer-inner"><div><span className="eyebrow">YOUR NEXT BIRYANI STARTS HERE</span><h2>Your Next Biryani Starts Here.</h2><p>Choose your favourite biryani kit and bring the complete cooking experience home.</p></div><a href="#featured" className="button button-cream">Order Your Kit Now <ArrowRight size={17} /></a></div></section>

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
