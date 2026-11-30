// src/lib/wishes/orders.js
//
// Wishes orders go to the same Dandelion Orders sheet as the apps (one place for all sales).
// The Orders Apps Script decides every price from these ids, so the prices below are for
// display only. Keep them in step with CATALOGUE in the Orders Code.gs (the w- entries).

export const ORDER_ENDPOINT =
  process.env.NEXT_PUBLIC_ORDER_ENDPOINT ||
  'https://script.google.com/macros/s/AKfycbwpt4kWYZWGXdocgba7citoNpC_AEt7ImG2izh-LacgIAAA3wDhtL8PXLX-pw_WGXWx9Q/exec'

// group: items in the same group replace each other (pay in full, deposit or balance).
export const WISHES_ITEMS = [
  { id: 'w-interactive', group: 'interactive', name: 'Interactive Suite', option: 'Pay in full', price: 2650, desc: 'Custom domain, countdown, MemoryBloom, song requests, Add to Calendar and an animated WhatsApp invite.' },
  { id: 'w-interactive-dep', group: 'interactive', name: 'Interactive Suite', option: '50% deposit', price: 1325, desc: 'Secures your date. The other half is paid before your invitation goes live.' },
  { id: 'w-interactive-bal', group: 'interactive', name: 'Interactive Suite', option: 'Balance', price: 1325, desc: 'Already paid your deposit? Pay the other half here.' },
  { id: 'w-bespoke-dep', name: 'Bespoke Suite', option: '50% deposit', price: 2250, desc: 'Fully custom design from R4,500. The deposit secures your date and the final price is confirmed with you.' },
  { id: 'w-memorybloom', name: 'MemoryBloom', price: 350, desc: 'A live guest photo gallery with a QR code, online for 30 days.' },
  { id: 'w-weddingbloom', name: 'The Wedding Bloom', price: 750, desc: 'Your full wedding planner in your own Google Sheet: budget, guests, suppliers, seating and the day-of timeline.' },
  { id: 'w-rsvpbloom', name: 'RSVPBloom', price: 400, desc: 'Guest list and RSVP tracking in your own Google Sheet.' },
  { id: 'w-domain', name: 'Custom .co.za domain', option: '1 year', price: 250, desc: 'Your own web address for your invitation.' },
  { id: 'w-hosting', name: 'Extended hosting', option: '6 months', price: 200, desc: 'Keep your invitation online for six more months.' },
  { id: 'w-pdfsuite', name: 'Matching printable PDF suite', price: 450, desc: 'Print-ready stationery that matches your invitation.' },
  { id: 'w-seating', name: 'Welcome and seating boards', price: 550, desc: 'A welcome sign and seating board (A1 or A2) to match.' },
]

export const WISHES_GROUPS = [
  { title: 'Invitations', ids: ['w-interactive', 'w-interactive-dep', 'w-interactive-bal', 'w-bespoke-dep'] },
  { title: 'Planning and photos', ids: ['w-memorybloom', 'w-weddingbloom', 'w-rsvpbloom'] },
  { title: 'Extras', ids: ['w-domain', 'w-hosting', 'w-pdfsuite', 'w-seating'] },
]

// Old links like /wishes/pay?product=interactive&mode=deposit keep working.
const OLD_IDS = {
  interactive: 'w-interactive', bespoke: 'w-bespoke-dep', memorybloom: 'w-memorybloom', weddingbloom: 'w-weddingbloom',
  rsvpbloom: 'w-rsvpbloom', domain: 'w-domain', hosting: 'w-hosting', pdfsuite: 'w-pdfsuite', seating: 'w-seating',
}
export function preselect(productParam, modeParam) {
  const out = []
  String(productParam || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean).forEach((p) => {
    let id = WISHES_ITEMS.some((x) => x.id === p) ? p : OLD_IDS[p]
    if (id === 'w-interactive' && modeParam === 'deposit') id = 'w-interactive-dep'
    if (id === 'w-interactive' && modeParam === 'balance') id = 'w-interactive-bal'
    if (id && !out.includes(id)) out.push(id)
  })
  // Only one item per group.
  const seenGroup = {}
  return out.filter((id) => {
    const g = WISHES_ITEMS.find((x) => x.id === id)?.group
    if (!g) return true
    if (seenGroup[g]) return false
    seenGroup[g] = true
    return true
  })
}

export const randFmt = (n) => 'R' + Number(n).toLocaleString('en-ZA').replace(/\s/g, ',')
export const itemLabel = (it) => (it.option ? `${it.name}, ${it.option.toLowerCase()}` : it.name)
