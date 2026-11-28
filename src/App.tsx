import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CartProvider } from './context/CartContext'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'
import { Home } from './pages/Home'
import { Shop } from './pages/Shop'
import { ProductDetail } from './pages/ProductDetail'
import { Cart } from './pages/Cart'
import { Checkout } from './pages/Checkout'
import { Contact, Policies } from './pages/Info'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  return <main className="container not-found"><span className="eyebrow">THIS PAGE TOOK A WRONG TURN</span><h1>Nothing cooking <em>here.</em></h1><p>Let’s find you a lovely kit instead.</p><Link className="button button-dark" to="/shop">Explore kits <ArrowRight size={17} /></Link></main>
}

function AppLayout() {
  return <>
    <ScrollToTop />
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/policies" element={<Policies />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
    <WhatsAppButton />
  </>
}

export default function App() {
  return <BrowserRouter><CartProvider><AppLayout /></CartProvider></BrowserRouter>
}
