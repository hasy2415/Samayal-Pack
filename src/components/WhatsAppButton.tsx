import { MessageCircle } from 'lucide-react'
import { store } from '../config/store'

export function WhatsAppButton() {
  return <a className="whatsapp-float" href={`https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(`Hello ${store.businessName}, I have a question about your cooking kits.`)}`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle size={21} /><span>Chat with us</span></a>
}
