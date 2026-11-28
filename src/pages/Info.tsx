import { ArrowLeft, ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { store } from '../config/store'

export function Contact() {
  return <main className="container info-page"><Link to="/" className="back-link"><ArrowLeft size={16} /> Home</Link><span className="eyebrow">WE’RE RIGHT HERE IN CHENNAI</span><h1>Let’s <em>talk.</em></h1><p className="info-lead">Questions about a kit, an ingredient or whether we deliver to your doorstep? We’re happy to help.</p><div className="contact-grid"><a className="contact-card" href={`https://wa.me/${store.whatsappNumber}`} target="_blank" rel="noreferrer"><span><Phone /></span><small>THE QUICKEST WAY</small><b>Chat on WhatsApp</b><p>{store.phone}</p><ArrowRight className="contact-arrow" /></a><a className="contact-card" href={`mailto:${store.email}`}><span><Mail /></span><small>DROP US A NOTE</small><b>Email us</b><p>{store.email}</p><ArrowRight className="contact-arrow" /></a><div className="contact-card"><span><MapPin /></span><small>OUR NEIGHBOURHOOD</small><b>Chennai, Tamil Nadu</b><p>{store.address}</p></div></div><div className="delivery-areas"><h2>Where we deliver</h2><p>Currently serving {store.deliveryLocations.join(', ')} and nearby locations. We’re growing carefully — message us with your area and pincode to check.</p></div></main>
}

export function Policies() {
  return <main className="container info-page policy-page"><Link to="/" className="back-link"><ArrowLeft size={16} /> Home</Link><span className="eyebrow">CLEAR, CAREFUL & CONSIDERATE</span><h1>Good to <em>know.</em></h1><p className="info-lead">A few details about our ingredients, delivery and how we look after your information.</p>
    <div className="policy-list">
      <section><h2>What’s inside your box?</h2><p>SAMAYAL BOX sells cooking ingredient kits, not prepared or cooked food. Every kit includes the listed ingredients in measured quantities with instructions to prepare the dish at home. Actual ingredients may vary by availability; we’ll let you know before confirming any substitution.</p></section>
      <section><h2>Food handling & storage</h2><p>Follow the storage instructions shown on each product. Refrigerate raw meat immediately after delivery and cook promptly. Keep raw meat separate from ready-to-eat foods and wash hands, surfaces and utensils after handling. Always cook meat thoroughly. Check all ingredient packaging for allergen information before use.</p></section>
      <section><h2>Delivery</h2><p>We currently take orders for {store.deliveryLocations.join(', ')} and nearby Chennai locations. Delivery availability and preferred time slots are subject to confirmation by our team. Delivery is {store.deliveryCharge === 0 ? 'free' : `${formatPolicyRupees(store.deliveryCharge)} under ${formatPolicyRupees(store.freeDeliveryThreshold)}`} and free above {formatPolicyRupees(store.freeDeliveryThreshold)}. Please share a complete address and pincode.</p></section>
      <section><h2>Order confirmation & cancellations</h2><p>Sending an order request through WhatsApp does not confirm your order. We’ll acknowledge your request and confirm availability, delivery slot and payment details in the chat. To cancel or change a request, message us as soon as possible. Once an order is acknowledged or packed, cancellation may not be possible; we’ll handle requests case by case.</p></section>
      <section><h2>Privacy</h2><p>We use the contact and address details you provide only to respond to your enquiry and coordinate your order. Your order details are shared with WhatsApp when you choose to send your order message. This MVP stores cart contents in your browser’s local storage; it does not send cart data to a server. We do not sell your personal information.</p></section>
      <section><h2>Food standards</h2><p>We are not making claims about certifications or regulatory approvals on this website. Please contact us if you need more information about a particular ingredient or product.</p></section>
    </div><Link className="text-link" to="/contact">Still have questions? Get in touch <ArrowRight size={16} /></Link>
  </main>
}

function formatPolicyRupees(amount: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
}
