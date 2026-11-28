import { ArrowUpRight, Camera, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { store } from '../config/store'
import { imageCredits } from '../data/products'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/" aria-label="Samayal Box home">
            <img className="brand-logo brand-logo-footer" src="/assets/samayal-box-logo.png" alt="" />
          </Link>
          <p>Your favourite food. Everything in one box.<br />Ingredient kits made for the joy of cooking at home.</p>
          <div className="footer-social">
            <a href={store.instagramUrl} target="_blank" rel="noreferrer" aria-label="Visit SAMAYAL BOX on Instagram"><Camera size={16} /><span>Instagram</span></a>
            <a href={`https://wa.me/${store.whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="Order or ask on WhatsApp"><MessageCircle size={16} /><span>WhatsApp us</span></a>
          </div>
        </div>
        <div><h3>Explore</h3><Link to="/shop">All cooking kits</Link><a href="/#how-it-works">How it works</a><a href="/#faq">FAQs</a></div>
        <div><h3>Good to know</h3><Link to="/policies">Delivery & storage</Link><Link to="/policies">Cancellations & privacy</Link><Link to="/contact">Contact us</Link></div>
        <div><h3>Say hello</h3><a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a><a href={`mailto:${store.email}`}>{store.email}</a><p>{store.address}</p></div>
      </div>
      <div className="container footer-bottom"><span>© {currentYear} SAMAYAL BOX. Made with care in Chennai.</span><span>We deliver ingredient kits, not prepared food. <ArrowUpRight size={14} /></span></div>
      <div className="container image-credits"><span>Image credits:</span> {imageCredits.map((credit, index) => <span key={credit.title}>{index > 0 && ' · '}<a href={credit.source} target="_blank" rel="noreferrer">{credit.title}</a> by {credit.author} ({credit.license}, <a href={credit.licenseUrl} target="_blank" rel="noreferrer">license</a>)</span>)}</div>
    </footer>
  )
}
