import { MessageCircle } from 'lucide-react'
import { store } from '../config/store'

export function WhatsAppButton() {
  return <a className="whatsapp-float" href={`https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(`Hello ${store.businessName}, I would like to order a biryani ingredient kit.`)}`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle size={21} /><span>WhatsApp</span></a>
}
