import { useMemo, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { store } from '../config/store'
import type { CartLine } from '../context/cart-context'
import { createOrderMessage, whatsappUrl, type OrderDetails } from '../utils/whatsapp'

const today = new Date()
const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

export function CheckoutForm({ items, subtotal, delivery }: { items: CartLine[]; subtotal: number; delivery: number }) {
  const [submitted, setSubmitted] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const phoneRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState<OrderDetails>({
    name: '', phone: '', address: '', area: store.deliveryLocations[0], pincode: '', date: '', slot: store.deliverySlots[0], instructions: '', payment: 'UPI',
  })
  const orderMessage = useMemo(() => createOrderMessage(items, form, delivery, subtotal), [items, form, delivery, subtotal])
  const orderUrl = useMemo(() => whatsappUrl(orderMessage), [orderMessage])
  const update = (key: keyof OrderDetails, value: string) => setForm((current) => ({ ...current, [key]: value }))
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!items.length) return
    const digits = form.phone.replace(/\D/g, '')
    const validPhone = digits.length === 10 || (digits.length === 12 && digits.startsWith('91'))
    if (!validPhone) {
      phoneRef.current?.setCustomValidity('Enter a valid 10-digit Indian mobile number.')
      phoneRef.current?.reportValidity()
      phoneRef.current?.setCustomValidity('')
      return
    }
    const tab = window.open(orderUrl, '_blank')
    if (tab) tab.opener = null
    setBlocked(!tab)
    setSubmitted(true)
  }
  return <form className="checkout-form" onSubmit={handleSubmit}>
    <section className="form-section"><div className="form-heading"><span>01</span><div><h2>Who’s cooking?</h2><p>We’ll use these details to coordinate your delivery.</p></div></div><div className="form-grid">
      <label className="field full"><span>Full name <b>*</b></span><input autoComplete="name" required maxLength={80} value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" /></label>
      <label className="field full"><span>Mobile number <b>*</b></span><input ref={phoneRef} type="tel" autoComplete="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+91 98765 43210" /><small>We’ll send your order details to this number on WhatsApp.</small></label>
      <label className="field full"><span>Full address <b>*</b></span><textarea autoComplete="street-address" rows={3} required maxLength={250} value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="Door / flat number, street, landmark" /></label>
      <label className="field"><span>Area <b>*</b></span><select required value={form.area} onChange={(e) => update('area', e.target.value)}>{store.deliveryLocations.map((area) => <option key={area}>{area}</option>)}<option value="Nearby area (confirm availability)">Nearby area (confirm availability)</option></select></label>
      <label className="field"><span>Pincode <b>*</b></span><input inputMode="numeric" pattern="[0-9]{6}" autoComplete="postal-code" required maxLength={6} value={form.pincode} onChange={(e) => update('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="6-digit pincode" /></label>
    </div></section>
    <section className="form-section"><div className="form-heading"><span>02</span><div><h2>When should it arrive?</h2><p>We’ll confirm your requested slot on WhatsApp.</p></div></div><div className="form-grid">
      <label className="field"><span>Preferred delivery date <b>*</b></span><input type="date" min={localToday} required value={form.date} onChange={(e) => update('date', e.target.value)} /></label>
      <label className="field"><span>Preferred delivery slot <b>*</b></span><select required value={form.slot} onChange={(e) => update('slot', e.target.value)}>{store.deliverySlots.map((slot) => <option key={slot}>{slot}</option>)}</select></label>
      <label className="field full"><span>Special instructions</span><textarea rows={2} maxLength={300} value={form.instructions} onChange={(e) => update('instructions', e.target.value)} placeholder="Anything we should know? (optional)" /></label>
    </div></section>
    <section className="form-section"><div className="form-heading"><span>03</span><div><h2>Payment preference</h2><p>Payment details will be confirmed by our team.</p></div></div><div className="payment-options">
      <label className={form.payment === 'UPI' ? 'payment-option selected' : 'payment-option'}><input type="radio" name="payment" value="UPI" checked={form.payment === 'UPI'} onChange={(e) => update('payment', e.target.value)} /><span><b>UPI</b><small>Pay after we acknowledge your order</small></span></label>
      {store.cashOnDeliveryEnabled && <label className={form.payment === 'Cash on Delivery' ? 'payment-option selected' : 'payment-option'}><input type="radio" name="payment" value="Cash on Delivery" checked={form.payment === 'Cash on Delivery'} onChange={(e) => update('payment', e.target.value)} /><span><b>Cash on Delivery</b><small>Availability confirmed by our team</small></span></label>}
    </div></section>
    <button className="button button-orange place-order" type="submit">Place order on WhatsApp <ArrowRight size={17} /></button>
    {submitted && <div className="order-status" role="status"><CheckCircle2 size={19} /><div><b>{blocked ? 'WhatsApp did not open automatically.' : 'Your WhatsApp message is ready.'}</b><p>{blocked ? 'Use the button below to continue.' : 'This is a request, not a confirmed order. We’ll confirm availability and your order in chat.'}</p>{blocked && <a className="text-link" href={orderUrl} target="_blank" rel="noreferrer">Open WhatsApp <ArrowRight size={15} /></a>}</div></div>}
    <p className="checkout-consent">By continuing, you agree to share these details with SAMAYAL BOX to coordinate your order. Please refrigerate raw meat as soon as it arrives.</p>
  </form>
}
