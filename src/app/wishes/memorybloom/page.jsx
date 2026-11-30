'use client'

// src/app/wishes/memorybloom/page.jsx
//
// MemoryBloom sales page. The product leads; Theoné & Ra's wedding
// (21 November 2026, Hein se Plaas) is the proof section further down.
// Every number comes from their album sheet (458 photos, 21 to 24 November 2026).
// Photos live in /public/images/wishes/memorybloom/theone-ra/ so the page
// never depends on Google Drive. The QR code on their sign is blurred on
// purpose: it opens the upload page of their real album.
import { useState } from 'react'
import WishesNav from '../../../components/wishes/WishesNav'
import WishesFooter from '../../../components/wishes/WishesFooter'
import Reveal from '../../../components/wishes/Reveal'

const ENQUIRY_API_URL = 'https://script.google.com/macros/s/AKfycby9eYADuyLFGddnIoK83R_9hEzIwQtm5S2ZRe0lnc-OybRjo_S5ou0jvGeYuV6vGGJ9mw/exec'
const PAY_URL = '/wishes/pay?product=memorybloom'
const WA_URL = 'https://wa.me/27728393087?text=' + encodeURIComponent('Hi Simoné, I have a question about MemoryBloom.')
const IMG = '/images/wishes/memorybloom/theone-ra'

const SERIF = { fontFamily: "'Cormorant Garamond', serif" }
const INK = '#2E2A26'
const SAGE = '#7C8B68'
const BLUSH = '#D9AA95'
const btnPrimary = 'inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg text-white text-[15px] font-medium bg-[#7C8B68] hover:bg-[#6B7A58] transition-colors'
const btnQuiet = 'inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg text-[15px] border border-[#2E2A26]/15 text-[#2E2A26] hover:border-[#7C8B68] transition-colors'

// From the Theoné & Ra album sheet. Uploads per day after the wedding started.
const byDay = [
  { day: 'Saturday', date: '21 Nov', note: 'the wedding', count: 16 },
  { day: 'Sunday', date: '22 Nov', note: 'the day after', count: 389 },
  { day: 'Monday', date: '23 Nov', note: '', count: 39 },
  { day: 'Tuesday', date: '24 Nov', note: '', count: 14 },
]
const TOTAL = byDay.reduce((s, d) => s + d.count, 0)
const MAX = Math.max(...byDay.map((d) => d.count))

const guestSteps = [
  { title: 'Scan the code', desc: 'The sign sits on the tables or at the entrance. Their phone camera opens the album, no app to download.' },
  { title: 'Pick their favourites', desc: 'Guests choose photos from their camera roll, as many as they like, on the night or days later.' },
  { title: 'Watch them appear', desc: 'New photos show up on the live wall, so everyone can see the day through each other\u2019s eyes.' },
  { title: 'You keep every one', desc: 'All the photos sit in one folder you can download in one go.' },
]

const steps = [
  { title: 'Tell me about your day', desc: 'Your names, the date and your colours. Weddings, matric farewells, birthdays and work functions all work the same way.' },
  { title: 'I set up your album and sign', desc: 'Your own album with a live photo wall, and a print-ready QR sign styled to match your colours.' },
  { title: 'You print the sign', desc: 'Put it on the tables or at the entrance. That is all the setup your guests need.' },
  { title: 'Keep every photo', desc: 'Approve photos before they show on the wall if you like, and download the lot from your album folder afterwards.' },
]

const included = [
  'Your own album with a live photo wall',
  'A QR code and a printable sign that matches your day',
  'No limit on how many photos guests add',
  'Approve photos before they show, if you want to',
  'Photos are made smaller on the phone first, so uploads work on busy venue signal',
  'Every photo in one folder you can download in one go',
  'Online for 30 days after your event',
]

const faqs = [
  { q: 'Do guests need an app or an account?', a: 'No. They scan the QR code with their phone camera and the album opens in their browser.' },
  { q: 'Can guests add more than one photo?', a: 'Yes, as many as they like, during the event and afterwards. At Theoné’s wedding most photos came in the day after.' },
  { q: 'What if the venue has bad signal?', a: 'Photos are made smaller on the guest’s phone before they upload, so they go through quickly even when everyone is on the same tower.' },
  { q: 'Can I choose which photos show on the wall?', a: 'Yes. Your private admin page has an approve-first setting, so nothing shows until you say so. You can also leave it open.' },
  { q: 'How do I get all the photos afterwards?', a: 'Every photo is saved in one Google Drive folder. Your admin page has a link to it, and Drive downloads the whole folder in one go.' },
  { q: 'How long is the album online?', a: '30 days after your event, so guests have time to add their photos and you have time to download them.' },
  { q: 'Is it only for weddings?', a: 'No. It works the same for matric farewells, birthdays, baby showers and work functions.' },
]

const eventTypes = ['Wedding', 'Matric farewell', 'Birthday', 'Work function', 'Other']
const field = 'w-full px-3.5 py-3 rounded-lg border border-[#E5DED2] bg-white text-[16px] text-[#3A3A3A] focus:outline-none focus:border-[#7C8B68] focus:ring-2 focus:ring-[#7C8B68]/20'
const label = 'block text-sm text-[#5C4A3A] mb-1.5'

function Photo({ src, alt, className = '', pos = 'center' }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-[#EFE8DD] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: pos }} />
    </div>
  )
}

function PhonePreview() {
  const wall = ['signing', 'cake', 'ring-bearer', 'cookie', 'desserts', 'ring-bearer-sit', 'table', 'log', 'ring-bearer-bride']
  return (
    <div className="relative mx-auto w-full max-w-[420px] h-[560px]">
      <div className="absolute right-0 top-0 w-[290px] rounded-[40px] border-[10px] border-[#2E2A26] bg-[#FAF6F0] overflow-hidden shadow-[0_20px_40px_-20px_rgba(46,42,38,0.35)]">
        <div className="px-4 pt-5 pb-3 text-center border-b border-[#E5DED2]">
          <p className="text-xl leading-tight" style={{ ...SERIF, color: INK }}>Live wall</p>
          <p className="text-[11px] text-[#3A3A3A]/55 mt-0.5 tabular-nums">458 photos</p>
        </div>
        <div className="grid grid-cols-3 gap-1 p-1">
          {wall.map((n) => (
            <div key={n} className="aspect-square overflow-hidden bg-[#EFE8DD]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/${n}.jpg`} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div className="p-3">
          <span className="flex items-center justify-center h-11 rounded-lg text-white text-sm" style={{ background: SAGE }}>Add your photos</span>
        </div>
      </div>
      <div className="absolute left-0 bottom-0 w-[150px] rotate-[-4deg]">
        <Photo src={`${IMG}/qr-sign.jpg`} alt="" className="aspect-[707/1000] shadow-[0_12px_24px_-12px_rgba(46,42,38,0.4)] border border-[#E5DED2]" />
      </div>
    </div>
  )
}

function DayChart() {
  return (
    <figure className="bg-white rounded-2xl border border-[#E5DED2] p-6 sm:p-8">
      <figcaption className="flex items-baseline justify-between gap-4 mb-6">
        <span className="text-2xl" style={{ ...SERIF, color: INK }}>Photos added, day by day</span>
        <span className="text-sm text-[#3A3A3A]/55 tabular-nums">{TOTAL} in total</span>
      </figcaption>
      <ul className="space-y-4">
        {byDay.map((d) => {
          const peak = d.count === MAX
          return (
            <li key={d.day} className="grid grid-cols-[96px_1fr_48px] sm:grid-cols-[132px_1fr_56px] items-center gap-3">
              <span className="text-sm leading-tight">
                <span className="block text-[#2E2A26]">{d.day}</span>
                <span className="block text-xs text-[#3A3A3A]/55">{d.date}{d.note ? `, ${d.note}` : ''}</span>
              </span>
              <span className="h-3 rounded-full bg-[#F3ECE3] overflow-hidden" aria-hidden="true">
                <span className="block h-full rounded-full" style={{ width: `${Math.max(2, (d.count / MAX) * 100)}%`, background: peak ? SAGE : '#CFC6B8' }} />
              </span>
              <span className={`text-right tabular-nums ${peak ? 'text-[#2E2A26]' : 'text-[#3A3A3A]/65'}`}>{d.count}</span>
            </li>
          )
        })}
      </ul>
      <p className="text-sm text-[#3A3A3A]/65 mt-6 pt-5 border-t border-[#E5DED2]">
        On the night everyone was busy celebrating. The next evening, 225 photos came in between 8 and 9 pm alone.
      </p>
    </figure>
  )
}

export default function MemoryBloomPage() {
  const [openFaq, setOpenFaq] = useState(null)
  const [form, setForm] = useState({ eventName: '', eventType: eventTypes[0], email: '', phone: '', eventDate: '', accentColor: '', notes: '' })
  const [status, setStatus] = useState('idle')
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const payload = { ...form, enquiryType: 'photo-album-standalone', package: 'MemoryBloom: Launch Special (R350)' }
    try {
      await fetch(ENQUIRY_API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })
      setStatus('success')
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <div className="bg-[#FAF6F0] text-[#3A3A3A]">
      <WishesNav />
      <main id="main">

        {/* Hero: the product */}
        <section className="max-w-6xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <p className="text-sm text-[#8B7355] mb-4">MemoryBloom by Dandelion Wishes</p>
            <h1 className="text-5xl sm:text-6xl leading-[1.05] mb-6" style={{ ...SERIF, color: INK }}>
              Every guest&apos;s photos, in one album
            </h1>
            <p className="text-lg leading-relaxed text-[#3A3A3A]/80 mb-8 max-w-xl">
              Guests scan one QR code at your event and add photos straight from their phones. No app, no account and no
              chasing people on WhatsApp afterwards. Every photo shows up on a live wall and lands in one folder for you.
            </p>
            <div className="flex flex-wrap gap-3 mb-5">
              <a href={PAY_URL} className={btnPrimary}>Order MemoryBloom, R350</a>
              <a href="#how" className={btnQuiet}>See how it works</a>
            </div>
            <p className="text-sm text-[#3A3A3A]/60">Launch special, usually R750. One payment, no subscription.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <PhonePreview />
          </Reveal>
        </section>

        {/* How it works */}
        <section id="how" className="bg-[#F3ECE3] py-20 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
            <div>
              <Reveal><h2 className="text-4xl mb-10" style={{ ...SERIF, color: INK }}>How it works for your guests</h2></Reveal>
              <ol className="space-y-7">
                {guestSteps.map((st, i) => (
                  <li key={st.title} className="grid grid-cols-[32px_1fr] gap-4">
                    <span className="text-2xl tabular-nums leading-none pt-0.5" style={{ ...SERIF, color: BLUSH }}>{i + 1}</span>
                    <span>
                      <span className="block text-lg text-[#2E2A26] mb-1">{st.title}</span>
                      <span className="block text-sm leading-relaxed text-[#3A3A3A]/70">{st.desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <Reveal delay={0.08}>
              <div className="max-w-[300px] mx-auto lg:ml-auto">
                <Photo src={`${IMG}/qr-sign.jpg`} alt="A MemoryBloom table sign: share your photos with us" className="aspect-[707/1000] shadow-sm" />
                <p className="text-sm text-[#3A3A3A]/65 mt-3">You get a printable sign like this one, styled to match your day. The code here is blurred.</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* What I do for you */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <Reveal><h2 className="text-4xl mb-10" style={{ ...SERIF, color: INK }}>What I set up for you</h2></Reveal>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {steps.map((st, i) => (
                <li key={st.title} className="border-t border-[#2E2A26]/15 pt-4">
                  <span className="text-sm tabular-nums" style={{ color: BLUSH }}>{i + 1}</span>
                  <p className="text-lg mt-1 mb-2 text-[#2E2A26]">{st.title}</p>
                  <p className="text-sm leading-relaxed text-[#3A3A3A]/70">{st.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Proof: a real wedding */}
        <section id="demo" className="bg-white border-y border-[#E5DED2] py-20 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <Reveal>
                <h2 className="text-4xl mb-4" style={{ ...SERIF, color: INK }}>Tried at a real wedding</h2>
                <p className="leading-relaxed text-[#3A3A3A]/80 mb-8">
                  The first big MemoryBloom wedding was my daughter Theoné&apos;s, at Hein se Plaas on 21 November 2026.
                  This is how the photos came in.
                </p>
              </Reveal>
              <Reveal delay={0.05}><DayChart /></Reveal>
            </div>
            <Reveal delay={0.08}>
              <div className="grid grid-cols-3 gap-3">
                <Photo src={`${IMG}/signing.jpg`} alt="Signing at the head table" className="col-span-2 aspect-[3/2]" />
                <Photo src={`${IMG}/ring-bearer.jpg`} alt="The ring bearer in his tuxedo vest" className="row-span-2" pos="50% 40%" />
                <Photo src={`${IMG}/cake.jpg`} alt="The cake with cupcakes" className="aspect-square" pos="50% 35%" />
                <Photo src={`${IMG}/cookie.jpg`} alt="A heart cookie on a hessian napkin" className="aspect-square" pos="50% 55%" />
              </div>
              <p className="text-sm text-[#3A3A3A]/65 mt-3">A few of the 458. The ring bearer, their dog, made it into plenty of them.</p>
            </Reveal>
          </div>
        </section>

        {/* Price */}
        <section className="bg-[#F3ECE3] py-20 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_380px] gap-10 items-start">
            <Reveal>
              <h2 className="text-4xl mb-6" style={{ ...SERIF, color: INK }}>What you get</h2>
              <ul className="space-y-3">
                {included.map((t) => (
                  <li key={t} className="flex gap-3 text-[#3A3A3A]/85">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={SAGE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="bg-white rounded-2xl border border-[#E5DED2] p-7">
                <p className="text-sm text-[#3A3A3A]/60 mb-1">MemoryBloom, once-off</p>
                <p className="flex items-baseline gap-3 mb-1">
                  <span className="text-5xl tabular-nums" style={{ ...SERIF, color: INK }}>R350</span>
                  <span className="text-[#3A3A3A]/45 line-through tabular-nums">R750</span>
                </p>
                <p className="text-sm text-[#3A3A3A]/65 mb-6">Launch special for any event. Also R350 when you add it to an invitation package.</p>
                <a href={PAY_URL} className={btnPrimary + ' w-full'}>Order and pay</a>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="block text-center text-sm underline text-[#7C8B68] mt-4">Ask me a question first</a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Questions */}
        <section className="py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <Reveal><h2 className="text-4xl mb-8" style={{ ...SERIF, color: INK }}>Questions</h2></Reveal>
            <div className="divide-y divide-[#E5DED2] border-y border-[#E5DED2]">
              {faqs.map((f, i) => (
                <div key={f.q}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}
                    className="w-full flex justify-between items-center gap-4 py-4 text-left text-[#2E2A26]">
                    <span>{f.q}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={`shrink-0 transition-transform ${openFaq === i ? 'rotate-45' : ''}`} aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                  </button>
                  {openFaq === i && <p className="pb-4 text-sm leading-relaxed text-[#3A3A3A]/75">{f.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Not ready to pay: tell me about the event */}
        <section id="order" className="bg-[#F3ECE3] py-20 px-6">
          <div className="max-w-xl mx-auto">
            {status === 'success' ? (
              <div className="bg-white rounded-2xl border border-[#E5DED2] p-8 text-center" role="status">
                <h2 className="text-4xl mb-3" style={{ ...SERIF, color: INK }}>Thank you</h2>
                <p className="text-sm text-[#3A3A3A]/75 mb-6">I will be in touch within 24 hours to set up your album and sign. Ready to pay now? It saves a step.</p>
                <a href={PAY_URL} className={btnPrimary}>Order and pay</a>
              </div>
            ) : (
              <>
                <Reveal>
                  <h2 className="text-4xl mb-2" style={{ ...SERIF, color: INK }}>Not ready to pay yet?</h2>
                  <p className="text-[#3A3A3A]/75 mb-8">Tell me about your event and I will get back to you within 24 hours.</p>
                </Reveal>
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E5DED2] p-6 sm:p-8 space-y-5">
                  <div>
                    <label className={label} htmlFor="mb-name">Names or event</label>
                    <input id="mb-name" required value={form.eventName} onChange={update('eventName')} className={field} placeholder="Emma & James, or Grey High matric farewell" maxLength={120} />
                  </div>
                  <fieldset>
                    <legend className={label}>Type of event</legend>
                    <div className="flex flex-wrap gap-2">
                      {eventTypes.map((t) => (
                        <button type="button" key={t} onClick={() => setForm((f) => ({ ...f, eventType: t }))} aria-pressed={form.eventType === t}
                          className={`px-4 min-h-[40px] rounded-lg text-sm border transition-colors ${form.eventType === t ? 'border-[#7C8B68] bg-[#7C8B68]/10 text-[#2E2A26]' : 'border-[#E5DED2] text-[#3A3A3A]/75 hover:border-[#7C8B68]/60'}`}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className={label} htmlFor="mb-email">Email</label><input id="mb-email" required type="email" value={form.email} onChange={update('email')} className={field} maxLength={120} /></div>
                    <div><label className={label} htmlFor="mb-phone">WhatsApp number</label><input id="mb-phone" type="tel" value={form.phone} onChange={update('phone')} className={field} maxLength={40} /></div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className={label} htmlFor="mb-date">Date</label><input id="mb-date" value={form.eventDate} onChange={update('eventDate')} className={field} placeholder="28 March 2027" maxLength={60} /></div>
                    <div><label className={label} htmlFor="mb-colour">Colours</label><input id="mb-colour" value={form.accentColor} onChange={update('accentColor')} className={field} placeholder="Blush and sage" maxLength={80} /></div>
                  </div>
                  <div>
                    <label className={label} htmlFor="mb-notes">Anything else (optional)</label>
                    <textarea id="mb-notes" value={form.notes} onChange={update('notes')} rows={3} className={field} maxLength={1000} />
                  </div>
                  <button type="submit" disabled={status === 'sending'} className={btnPrimary + ' w-full disabled:opacity-60'}>
                    {status === 'sending' ? 'Sending...' : 'Send'}
                  </button>
                  {status === 'error' && (
                    <p className="text-sm text-[#B04A4A]">That did not go through. Please <a href={WA_URL} className="underline">WhatsApp me</a> instead.</p>
                  )}
                </form>
              </>
            )}
          </div>
        </section>
      </main>
      <WishesFooter />
    </div>
  )
}
