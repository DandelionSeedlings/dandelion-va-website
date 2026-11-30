'use client'

// src/app/wishes/memorybloom/page.jsx
//
// MemoryBloom, told through the first big live wedding: Theoné & Ra,
// 21 November 2026 at Hein se Plaas. Every number on this page comes from
// their album sheet (458 photos between 21 and 24 November 2026).
// Photos live in /public/images/wishes/memorybloom/theone-ra/ so the page
// never depends on Google Drive. The QR code on their sign is blurred on
// purpose: it opens the upload page of their real album.
import { useState } from 'react'
import WishesNav from '../../../components/wishes/WishesNav'
import WishesFooter from '../../../components/wishes/WishesFooter'
import Reveal from '../../../components/wishes/Reveal'

const ENQUIRY_API_URL = 'https://script.google.com/macros/s/AKfycby9eYADuyLFGddnIoK83R_9hEzIwQtm5S2ZRe0lnc-OybRjo_S5ou0jvGeYuV6vGGJ9mw/exec'
// Gallery page only. Never link their ?page=upload here.
const ALBUM_URL = 'https://script.google.com/macros/s/AKfycbx1f7hCNjdXdyRM1pQoXoS78LwEH6eX7nBT9vBqnJeOhIgasngYfHp3LzGsnRYkQoxT/exec?page=gallery'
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

const steps = [
  { title: 'Tell me about your day', desc: 'Your names, the date and your colours. Weddings, matric farewells, birthdays and work functions all work the same way.' },
  { title: 'I set up your album and sign', desc: 'Your own album with a live photo wall, and a print-ready QR sign styled to match, like the one Theoné and Ra had.' },
  { title: 'Guests scan and share', desc: 'They scan the code with their phone camera and pick photos. No app, no account, no group chats.' },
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
  { q: 'Can guests add more than one photo?', a: 'Yes, as many as they like, during the event and afterwards. Most of Theoné and Ra’s photos came in the day after the wedding.' },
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

        {/* Hero: the real wedding */}
        <section className="max-w-6xl mx-auto px-6 pt-28 pb-16 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
          <Reveal>
            <p className="text-sm text-[#8B7355] mb-4">MemoryBloom, the live guest photo album</p>
            <h1 className="text-5xl sm:text-6xl leading-[1.05] mb-6" style={{ ...SERIF, color: INK }}>
              458 photos from one wedding, all in one album
            </h1>
            <p className="text-lg leading-relaxed text-[#3A3A3A]/80 mb-8 max-w-xl">
              At my daughter Theoné&apos;s wedding to Ra, guests scanned one QR code and added their photos to a live album.
              No app, no group chats, and every photo in one place.
            </p>
            <div className="flex flex-wrap gap-3 mb-5">
              <a href={PAY_URL} className={btnPrimary}>Order MemoryBloom, R350</a>
              <a href={ALBUM_URL} target="_blank" rel="noopener noreferrer" className={btnQuiet}>See their album</a>
            </div>
            <p className="text-sm text-[#3A3A3A]/60">Launch special, usually R750. One payment, no subscription.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative">
              <Photo src={`${IMG}/log.jpg`} alt="Theoné and Ra on a fallen tree at Hein se Plaas" className="aspect-[4/3] lg:aspect-[5/6]" pos="50% 60%" />
              <p className="absolute left-4 bottom-4 text-xs text-white bg-black/45 rounded-md px-2.5 py-1.5">Theoné and Ra, 21 November 2026, Hein se Plaas</p>
            </div>
          </Reveal>
        </section>

        {/* How it went: their sign and the numbers */}
        <section id="demo" className="bg-[#F3ECE3] py-20 px-6">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
            <Reveal>
              <h2 className="text-4xl mb-4" style={{ ...SERIF, color: INK }}>One sign did the work</h2>
              <p className="leading-relaxed text-[#3A3A3A]/80 mb-6">
                This is the sign the guests saw. Scan the code, choose your favourite photos, watch them appear on the live wall.
                That was all anyone needed to know.
              </p>
              <div className="max-w-[280px]">
                <Photo src={`${IMG}/qr-sign.jpg`} alt="Theoné and Ra's MemoryBloom sign: share your photos with us" className="aspect-[707/1000] shadow-sm" />
                <p className="text-xs text-[#3A3A3A]/50 mt-2">The code is blurred here so their album stays theirs.</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <DayChart />
            </Reveal>
          </div>
        </section>

        {/* A few of the 458 */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <h2 className="text-4xl" style={{ ...SERIF, color: INK }}>A few of the 458</h2>
              <a href={ALBUM_URL} target="_blank" rel="noopener noreferrer" className="text-sm underline text-[#7C8B68]">Open the whole album</a>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Photo src={`${IMG}/signing.jpg`} alt="Signing at the head table under the arch" className="col-span-2 aspect-[3/2]" />
              <Photo src={`${IMG}/cake.jpg`} alt="The naked cake with cupcakes" className="row-span-2 aspect-[1/2] md:aspect-auto" />
              <Photo src={`${IMG}/cookie.jpg`} alt="A heart cookie on a hessian napkin" className="row-span-2 aspect-[1/2] md:aspect-auto" />
              <Photo src={`${IMG}/desserts.jpg`} alt="The dessert table with roses" className="aspect-square" pos="50% 30%" />
              <Photo src={`${IMG}/table.jpg`} alt="The chapel table with candles" className="aspect-square" pos="50% 60%" />
            </div>
          </div>
        </section>

        {/* The ring bearer */}
        <section className="bg-white border-y border-[#E5DED2] py-20 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1fr] gap-10 items-center">
            <div className="grid grid-cols-2 gap-3 order-2 md:order-1">
              <Photo src={`${IMG}/ring-bearer.jpg`} alt="The ring bearer in his tuxedo vest" className="row-span-2" pos="50% 40%" />
              <Photo src={`${IMG}/ring-bearer-bride.jpg`} alt="The ring bearer looking up at Theoné" className="aspect-[3/4]" pos="50% 65%" />
              <Photo src={`${IMG}/ring-bearer-sit.jpg`} alt="Theoné sitting on the lawn with the ring bearer" className="aspect-[4/3]" />
            </div>
            <Reveal className="order-1 md:order-2">
              <h2 className="text-4xl mb-4" style={{ ...SERIF, color: INK }}>The ring bearer had four legs</h2>
              <p className="leading-relaxed text-[#3A3A3A]/80 mb-4">
                Their dog carried the rings, and he was the biggest moment of the day. Without an album, the photos of him
                would have stayed on lots of different phones.
              </p>
              <p className="leading-relaxed text-[#3A3A3A]/80">
                Now they sit in one album, next to the cake, the signing and the dance floor.
              </p>
            </Reveal>
          </div>
        </section>

        {/* How it works for your event */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <Reveal><h2 className="text-4xl mb-10" style={{ ...SERIF, color: INK }}>How it works for your event</h2></Reveal>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-[#2E2A26]/15 pt-4">
                  <span className="text-sm tabular-nums" style={{ color: BLUSH }}>{i + 1}</span>
                  <p className="text-lg mt-1 mb-2 text-[#2E2A26]">{s.title}</p>
                  <p className="text-sm leading-relaxed text-[#3A3A3A]/70">{s.desc}</p>
                </li>
              ))}
            </ol>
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
