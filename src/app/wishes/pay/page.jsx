'use client'

// src/app/wishes/pay/page.jsx
// The Wishes order form. Orders go to the Dandelion Orders sheet (the same one as the apps),
// with DW- order numbers. Link to it from any button:
//   /wishes/pay?product=memorybloom
//   /wishes/pay?product=interactive&mode=deposit
//   /wishes/pay                          (shows everything)
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import WishesNav from '../../../components/wishes/WishesNav'
import WishesFooter from '../../../components/wishes/WishesFooter'
import { ORDER_ENDPOINT, WISHES_ITEMS, WISHES_GROUPS, preselect, randFmt, itemLabel } from '../../../lib/wishes/orders'

const SERIF = { fontFamily: "'Cormorant Garamond', serif" }
const WA = '27728393087'
const MAX_POP = 5 * 1024 * 1024
const POP_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
const STEPS = ['Choose', 'Your details', 'Pay']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const field = 'w-full px-3.5 py-3 rounded-lg border border-[#E5DED2] bg-white text-[16px] text-[#3A3A3A] focus:outline-none focus:border-[#7C8B68] focus:ring-2 focus:ring-[#7C8B68]/20'
const label = 'block text-sm text-[#5C4A3A] mb-1.5'
const card = 'bg-white rounded-2xl border border-[#E5DED2] p-6 sm:p-8'
const btn = 'inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg text-white text-[15px] font-medium transition-colors disabled:opacity-60'

function Summary({ chosen, total }) {
  return (
    <aside className={`${card} lg:sticky lg:top-28`} aria-label="Order summary">
      <h2 className="text-2xl text-[#2E2A26] mb-4" style={SERIF}>Your order</h2>
      {chosen.length === 0 ? (
        <p className="text-sm text-[#3A3A3A]/60">Nothing chosen yet.</p>
      ) : (
        <ul className="divide-y divide-[#E5DED2]">
          {chosen.map((it) => (
            <li key={it.id} className="flex justify-between gap-4 py-2.5 text-sm">
              <span>{it.name}{it.option ? <span className="block text-xs text-[#3A3A3A]/55">{it.option}</span> : null}</span>
              <span className="tabular-nums text-[#2E2A26]">{randFmt(it.price)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex justify-between items-baseline mt-3 pt-3 border-t border-[#2E2A26]/20" aria-live="polite">
        <span className="text-sm text-[#2E2A26]">Total</span>
        <span className="text-3xl tabular-nums text-[#2E2A26]" style={SERIF}>{randFmt(total)}</span>
      </div>
      <p className="text-xs text-[#3A3A3A]/55 mt-3">One payment per item, no subscription. An invoice is emailed with your order.</p>
    </aside>
  )
}

function OrderForm() {
  const [step, setStep] = useState(1)
  const [picked, setPicked] = useState([])
  const [f, setF] = useState({ firstName: '', lastName: '', email: '', phone: '', couple: '', weddingDate: '', notes: '', website: '' })
  const [touched, setTouched] = useState({})
  const [method, setMethod] = useState('Card')
  const [pop, setPop] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)
  const requestId = useRef('')
  const opened = useRef(0)
  const topRef = useRef(null)
  const errRef = useRef(null)

  useEffect(() => {
    requestId.current = 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10)
    opened.current = Date.now()
    try {
      const q = new URLSearchParams(window.location.search)
      setPicked(preselect(q.get('product'), q.get('mode')))
    } catch (e) {}
    const back = (ev) => { if (ev.persisted) setBusy(false) }
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  }, [])

  const chosen = useMemo(() => WISHES_ITEMS.filter((it) => picked.includes(it.id)), [picked])
  const total = chosen.reduce((s, it) => s + it.price, 0)

  const errs = {
    firstName: f.firstName.trim() ? '' : 'Please enter your first name.',
    lastName: f.lastName.trim() ? '' : 'Please enter your last name.',
    email: EMAIL_RE.test(f.email.trim()) ? '' : 'Please enter a valid email address.',
  }
  const detailsOk = !errs.firstName && !errs.lastName && !errs.email

  function fail(msg) {
    setError(msg)
    setTimeout(() => { try { errRef.current && errRef.current.focus() } catch (e) {} }, 0)
  }
  function go(n) {
    setError('')
    setStep(n)
    setTimeout(() => { try { topRef.current && topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }) } catch (e) {} }, 0)
  }
  function toggle(it) {
    setError('')
    setPicked((cur) => {
      if (cur.includes(it.id)) return cur.filter((x) => x !== it.id)
      const keep = it.group ? cur.filter((x) => WISHES_ITEMS.find((y) => y.id === x)?.group !== it.group) : cur
      return [...keep, it.id]
    })
  }
  function next() {
    if (step === 1) return chosen.length ? go(2) : fail('Please choose at least one item.')
    if (step === 2) {
      setTouched({ firstName: true, lastName: true, email: true })
      return detailsOk ? go(3) : fail('Please fix the highlighted details.')
    }
  }
  function onFile(e) {
    const file = e.target.files && e.target.files[0]
    setError('')
    if (!file) return setPop(null)
    if (!POP_TYPES.includes(file.type)) { setPop(null); e.target.value = ''; return fail('The proof of payment must be a JPG, PNG, WebP or PDF file.') }
    if (file.size > MAX_POP) { setPop(null); e.target.value = ''; return fail('That file is bigger than 5 MB. Please use a smaller file.') }
    const r = new FileReader()
    r.onload = () => setPop({ name: file.name, data: String(r.result) })
    r.onerror = () => { setPop(null); fail('That file could not be read.') }
    r.readAsDataURL(file)
  }

  async function submit(e) {
    e.preventDefault()
    if (busy) return
    if (!chosen.length) { go(1); return fail('Please choose at least one item.') }
    if (!detailsOk) { go(2); setTouched({ firstName: true, lastName: true, email: true }); return fail('Please fix the highlighted details.') }
    setBusy(true)
    setError('')
    try {
      const res = await fetch(ORDER_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          requestId: requestId.current,
          productIds: chosen.map((it) => it.id),
          firstName: f.firstName, lastName: f.lastName, email: f.email, phone: f.phone,
          company: f.couple, weddingDate: f.weddingDate, notes: f.notes, website: f.website,
          elapsed: Date.now() - opened.current,
          paymentMethod: method,
          popFile: pop && method !== 'Card' ? pop.data : '', popFileName: pop ? pop.name : '',
        }),
      })
      const data = await res.json()
      if (data && data.success && data.paymentUrl) { window.location.assign(data.paymentUrl); return }
      if (data && data.success) {
        setDone({ orderId: data.orderId, total: typeof data.total === 'number' ? data.total : total, items: chosen, hadPop: !!pop })
        try { window.scrollTo(0, 0) } catch (x) {}
      } else {
        fail((data && data.error) || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      fail('We could not reach the order system. Check your connection and try again, or WhatsApp 072 839 3087.')
    }
    setBusy(false)
  }

  const err = (k) => (touched[k] && errs[k] ? <p className="text-sm text-[#B04A4A] mt-1.5" id={'e-' + k} role="alert">{errs[k]}</p> : null)
  const aria = (k) => ({ 'aria-invalid': touched[k] && errs[k] ? 'true' : undefined, 'aria-describedby': touched[k] && errs[k] ? 'e-' + k : undefined })
  const cls = (k) => field + (touched[k] && errs[k] ? ' border-[#B04A4A]' : '')
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  if (done) {
    const invoice = 'INV-W' + String(done.orderId).replace(/^D[CW]-/, '')
    const wa = `https://wa.me/${WA}?text=` + encodeURIComponent('Hi, here is my proof of payment for order ' + done.orderId)
    const hasInvite = done.items.some((it) => it.id.startsWith('w-interactive') || it.id === 'w-bespoke-dep')
    return (
      <div className="max-w-xl mx-auto" role="status">
        <div className={card}>
          <h1 className="text-4xl text-[#2E2A26] mb-2" style={SERIF}>Order received</h1>
          <p className="text-sm text-[#3A3A3A]/75 mb-6">We emailed your confirmation and invoice. Check your spam folder if it is not there in a few minutes.</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm mb-6">
            <dt className="text-[#3A3A3A]/60">Order number</dt><dd className="tabular-nums">{done.orderId}</dd>
            <dt className="text-[#3A3A3A]/60">Invoice</dt><dd className="tabular-nums">{invoice}</dd>
            <dt className="text-[#3A3A3A]/60">Total</dt><dd className="tabular-nums">{randFmt(done.total)}</dd>
          </dl>
          <ul className="text-sm list-disc pl-5 mb-6">{done.items.map((it) => <li key={it.id}>{itemLabel(it)}</li>)}</ul>
          {done.total > 0 && (
            <div className="rounded-xl bg-[#FAF6F0] border border-[#E5DED2] p-4 text-sm mb-4">
              <p className="text-[#2E2A26] mb-2">Pay by EFT</p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                <dt className="text-[#3A3A3A]/60">Bank</dt><dd>FNB</dd>
                <dt className="text-[#3A3A3A]/60">Account name</dt><dd>Simone Theron</dd>
                <dt className="text-[#3A3A3A]/60">Account no</dt><dd className="tabular-nums">631 4425 1509</dd>
                <dt className="text-[#3A3A3A]/60">Branch code</dt><dd className="tabular-nums">250655</dd>
                <dt className="text-[#3A3A3A]/60">Reference</dt><dd className="tabular-nums">{done.orderId}</dd>
              </dl>
            </div>
          )}
          {done.total > 0 && !done.hadPop && (
            <p className="text-sm mb-6">Already paid? <a className="underline text-[#7C8B68]" href={wa} target="_blank" rel="noopener noreferrer">Send your proof of payment on WhatsApp</a></p>
          )}
          {hasInvite && (
            <div className="border-t border-[#E5DED2] pt-5 mt-2">
              <p className="text-sm mb-3">Next, tell us about your wedding so we can start designing.</p>
              <a href="/wishes/details" className={btn + ' bg-[#7C8B68] hover:bg-[#6B7A58]'}>Add your wedding details</a>
            </div>
          )}
          {!hasInvite && <p className="text-sm text-[#3A3A3A]/75">We will be in touch within 24 hours to get you set up.</p>}
        </div>
      </div>
    )
  }

  return (
    <div ref={topRef}>
      <div className="max-w-2xl mb-8">
        <h1 className="text-4xl sm:text-5xl text-[#2E2A26] mb-3" style={SERIF}>Order and pay</h1>
        <p className="text-[#3A3A3A]/75">Choose what you need, tell us who you are, then pay by card, EFT or QR code. You get an order number and an invoice straight away.</p>
      </div>

      <ol className="flex gap-2 max-w-md mb-8" aria-label="Progress">
        {STEPS.map((n, i) => (
          <li key={n} aria-current={step === i + 1 ? 'step' : undefined}
            className={`flex-1 border-t-2 pt-2 text-sm ${step === i + 1 ? 'border-[#7C8B68] text-[#2E2A26]' : step > i + 1 ? 'border-[#7C8B68] text-[#7C8B68]' : 'border-[#E5DED2] text-[#3A3A3A]/50'}`}>
            {i + 1}. {n}
          </li>
        ))}
      </ol>

      <form onSubmit={submit} noValidate>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
          <div className={card}>
            {step === 1 && (
              <fieldset>
                <legend className="text-2xl text-[#2E2A26] mb-1" style={SERIF}>Choose</legend>
                <p className="text-sm text-[#3A3A3A]/65 mb-6">Pick one or more. Building an Essential Suite yourself? <a className="underline text-[#7C8B68]" href="/wishes/build">Use the builder</a>, you pay at the end.</p>
                {WISHES_GROUPS.map((g) => (
                  <div key={g.title} className="mb-6 last:mb-0">
                    <p className="text-sm text-[#8B7355] mb-2">{g.title}</p>
                    <div className="space-y-2">
                      {g.ids.map((id) => WISHES_ITEMS.find((x) => x.id === id)).map((it) => {
                        const on = picked.includes(it.id)
                        return (
                          <label key={it.id} className={`flex gap-3 items-start p-4 rounded-xl border cursor-pointer transition-colors ${on ? 'border-[#7C8B68] bg-[#7C8B68]/5' : 'border-[#E5DED2] hover:border-[#7C8B68]/60'}`}>
                            <input type="checkbox" className="mt-1 w-4 h-4 accent-[#7C8B68]" checked={on} onChange={() => toggle(it)} />
                            <span className="flex-1 min-w-0">
                              <span className="flex justify-between gap-3">
                                <span className="text-[#2E2A26]">{it.name}{it.option ? <span className="text-[#3A3A3A]/55">, {it.option.toLowerCase()}</span> : null}</span>
                                <span className="tabular-nums text-[#2E2A26] whitespace-nowrap">{randFmt(it.price)}</span>
                              </span>
                              <span className="block text-sm text-[#3A3A3A]/60 mt-0.5">{it.desc}</span>
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="text-2xl text-[#2E2A26] mb-1" style={SERIF}>Your details</legend>
                <p className="text-sm text-[#3A3A3A]/65 mb-6">We use these for your invoice and to get in touch.</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className={label} htmlFor="w-first">First name</label><input id="w-first" className={cls('firstName')} autoComplete="given-name" value={f.firstName} onChange={set('firstName')} onBlur={blur('firstName')} maxLength={80} {...aria('firstName')} />{err('firstName')}</div>
                  <div><label className={label} htmlFor="w-last">Last name</label><input id="w-last" className={cls('lastName')} autoComplete="family-name" value={f.lastName} onChange={set('lastName')} onBlur={blur('lastName')} maxLength={80} {...aria('lastName')} />{err('lastName')}</div>
                  <div><label className={label} htmlFor="w-email">Email</label><input id="w-email" className={cls('email')} type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set('email')} onBlur={blur('email')} maxLength={120} {...aria('email')} />{err('email')}</div>
                  <div><label className={label} htmlFor="w-phone">WhatsApp number</label><input id="w-phone" className={field} type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} maxLength={40} /></div>
                  <div><label className={label} htmlFor="w-couple">Couple names (on your invoice)</label><input id="w-couple" className={field} placeholder="Emma & James" value={f.couple} onChange={set('couple')} maxLength={120} /></div>
                  <div><label className={label} htmlFor="w-date">Wedding or event date</label><input id="w-date" className={field} placeholder="28 March 2027" value={f.weddingDate} onChange={set('weddingDate')} maxLength={60} /></div>
                  <div className="sm:col-span-2"><label className={label} htmlFor="w-notes">Anything we should know (optional)</label><textarea id="w-notes" className={field} rows={3} value={f.notes} onChange={set('notes')} maxLength={1000} /></div>
                </div>
                <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true"><label>Leave this empty<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label></div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset>
                <legend className="text-2xl text-[#2E2A26] mb-1" style={SERIF}>Pay</legend>
                <p className="text-sm text-[#3A3A3A]/65 mb-6">Choose how you would like to pay {randFmt(total)}.</p>
                <div className="space-y-2 mb-4" role="radiogroup" aria-label="Payment method">
                  {[
                    ['Card', 'Pay by card', 'Secure checkout with Paystack. We never see your card details.'],
                    ['Bank Transfer', 'Bank transfer (EFT)', 'Pay from your banking app. Use your order number as the reference.'],
                    ['QR Code', 'Scan a QR code', 'Scan with your banking app, no typing needed.'],
                  ].map(([v, t, d]) => (
                    <label key={v} className={`flex gap-3 items-start p-4 rounded-xl border cursor-pointer transition-colors ${method === v ? 'border-[#7C8B68] bg-[#7C8B68]/5' : 'border-[#E5DED2] hover:border-[#7C8B68]/60'}`}>
                      <input type="radio" name="method" className="mt-1 w-4 h-4 accent-[#7C8B68]" checked={method === v} onChange={() => setMethod(v)} />
                      <span><span className="block text-[#2E2A26]">{t}</span><span className="block text-sm text-[#3A3A3A]/60">{d}</span></span>
                    </label>
                  ))}
                </div>
                {method === 'Bank Transfer' && (
                  <div className="rounded-xl bg-[#FAF6F0] border border-[#E5DED2] p-4 text-sm mb-4">
                    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                      <dt className="text-[#3A3A3A]/60">Bank</dt><dd>FNB, Simone Theron</dd>
                      <dt className="text-[#3A3A3A]/60">Account no</dt><dd className="tabular-nums">631 4425 1509</dd>
                      <dt className="text-[#3A3A3A]/60">Branch code</dt><dd className="tabular-nums">250655</dd>
                      <dt className="text-[#3A3A3A]/60">Reference</dt><dd>Your order number, shown after you order</dd>
                    </dl>
                  </div>
                )}
                {method === 'QR Code' && (
                  <div className="rounded-xl bg-[#FAF6F0] border border-[#E5DED2] p-4 text-sm mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://i.imgur.com/EH9hNgg.jpeg" alt="Payment QR code" className="w-44 rounded-lg mb-2" />
                    <span className="text-[#3A3A3A]/60">Use your order number as the reference once you have it.</span>
                  </div>
                )}
                {method !== 'Card' && (
                  <label className={`block rounded-xl border border-dashed p-4 text-center text-sm cursor-pointer transition-colors ${pop ? 'border-[#7C8B68] bg-[#7C8B68]/5' : 'border-[#D9CFC0] hover:border-[#7C8B68]'}`}>
                    <input type="file" className="sr-only" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={onFile} />
                    <span className="block text-[#2E2A26]">{pop ? 'Proof attached' : 'Attach proof of payment (optional)'}</span>
                    <span className="block text-[#3A3A3A]/60">{pop ? pop.name : 'JPG, PNG or PDF, up to 5 MB. You can also send it later.'}</span>
                  </label>
                )}
                <div className="rounded-xl border border-[#E5DED2] p-4 text-sm mt-4">
                  <span className="text-[#3A3A3A]/60">Ordering as </span>{f.firstName} {f.lastName}, {f.email}
                  <button type="button" className="ml-2 underline text-[#7C8B68]" onClick={() => go(2)}>Edit</button>
                </div>
              </fieldset>
            )}

            {error && <div className="mt-5 rounded-lg border border-[#B04A4A]/30 bg-[#B04A4A]/5 text-[#B04A4A] text-sm p-3" role="alert" tabIndex={-1} ref={errRef}>{error}</div>}

            <div className="flex flex-wrap gap-3 justify-between mt-6">
              {step > 1 ? <button type="button" onClick={() => go(step - 1)} className="min-h-[48px] px-5 rounded-lg border border-[#E5DED2] text-[15px] text-[#3A3A3A] hover:border-[#7C8B68] transition-colors">Back</button> : <span />}
              {step < 3
                ? <button key="next" type="button" onClick={next} className={btn + ' flex-1 sm:flex-none bg-[#7C8B68] hover:bg-[#6B7A58]'}>{step === 1 ? 'Continue to your details' : 'Continue to payment'}</button>
                : <button key="submit" type="submit" disabled={busy} className={btn + ' flex-1 sm:flex-none bg-[#7C8B68] hover:bg-[#6B7A58]'}>{busy ? (method === 'Card' ? 'Taking you to Paystack...' : 'Placing your order...') : (method === 'Card' ? `Pay ${randFmt(total)} by card` : 'Place order')}</button>}
            </div>
          </div>

          <Summary chosen={chosen} total={total} />
        </div>
      </form>

      <p className="text-sm text-[#3A3A3A]/60 mt-8">Questions? WhatsApp <a className="underline" href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer">072 839 3087</a> or email <a className="underline" href="mailto:hello.dandelioncreat@outlook.com">hello.dandelioncreat@outlook.com</a></p>
    </div>
  )
}

export default function PayPage() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#3A3A3A]">
      <WishesNav />
      <main id="main" className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        <Suspense fallback={null}><OrderForm /></Suspense>
      </main>
      <WishesFooter />
    </div>
  )
}
