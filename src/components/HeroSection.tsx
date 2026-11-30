import { ArrowRight, ChefHat, PackageCheck, Scale } from 'lucide-react'

export function HeroSection() {
  return <section className="hero">
    <img className="hero-photo" src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=2000&q=88" alt="A visual serving suggestion of biryani made at home" />
    <div className="hero-shade" />
    <div className="container hero-content">
      <div className="hero-copy">
        <span className="hero-kicker"><span /> RAW BIRYANI INGREDIENT KITS</span>
        <h1>Your Favourite Biryani. <em>Everything in One Box.</em></h1>
        <p>Fresh raw ingredients, perfectly measured spices and easy cooking instructions. Everything you need to make delicious biryani at home.</p>
        <div className="hero-actions"><a className="button button-orange" href="#featured">Explore Biryani Kits <ArrowRight size={17} /></a><a className="button button-ghost" href="#how-it-works">How It Works</a></div>
        <div className="hero-highlights">
          <span><Scale size={17} /> Fresh ingredients</span>
          <span><PackageCheck size={17} /> Measured spices</span>
          <span><ChefHat size={17} /> Easy cooking</span>
        </div>
        <p className="hero-trust">Not cooked biryani. A complete ingredient kit for your kitchen.</p>
      </div>
      <div className="hero-stamp"><span>3 KIT</span><strong>Complete<br /><i>Biryani</i><br />Kits</strong><span>COOK AT HOME</span></div>
    </div>
  </section>
}
