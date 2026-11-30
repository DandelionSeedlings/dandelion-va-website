'use client'

// Where Paystack sends Wishes buyers back to. Asks the Orders script whether the
// payment really came through before saying thank you.
import { Suspense, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import WishesNav from '../../../../components/wishes/WishesNav'
import WishesFooter from '../../../../components/wishes/WishesFooter'
import { ORDER_ENDPOINT, randFmt } from '../../../../lib/wishes/orders'

const SERIF = { fontFamily: "'Cormorant Garamond', serif" }
const btn = 'inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg text-white text-[15px] bg-[#7C8B68] hover:bg-[#6B7A58] transition-colors'
const WAITING = ['pending', 'wait', 'unknown', 'busy']

function Thanks() {
  const sp = useSearchParams()
  const ref = (sp.get('reference') || sp.get('trxref') || '').trim()
  const [res, setRes] = useState(null)
  const [checking, setChecking] = useState(true)
  const [failed, setFailed] = useState(false)
  const tries = useRef(0)
  const timer = useRef(null)

  async function check() {
    setChecking(true)
    try {
      const r = await fetch(ORDER_ENDPOINT + '?action=verify&reference=' + encodeURIComponent(ref))
      const d = await r.json()
      setRes(d)
      setFailed(false)
      if (d && d.ok && !d.paid && WAITING.includes(d.state) && tries.current < 6) {
        tries.current += 1
        timer.current = setTimeout(check, 3500)
        return
      }
    } catch (e) {
      setFailed(true)
    }
    setChecking(false)
  }

  useEffect(() => {
    if (ref) check()
    else setChecking(false)
    return () => { if (timer.current) clearTimeout(timer.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref])

  const paid = res && res.ok && res.paid
  const state = res && res.state
  const products = String((res && res.products) || '').split(', ').map((s) => s.replace(/^Wishes: /, '')).filter(Boolean)
  const invite = products.some((p) => /Interactive Suite|Bespoke Suite/.test(p))

  let body
  if (!ref) {
    body = (<>
      <h1 className="text-4xl text-[#2E2A26] mb-3" style={SERIF}>We could not find your order</h1>
      <p className="text-sm mb-6">This page needs the payment reference from Paystack. If you have paid, your confirmation email is on its way, or WhatsApp us on 072 839 3087.</p>
      <a href="/wishes/pay" className={btn}>Back to the order form</a>
    </>)
  } else if (checking && !paid) {
    body = (<>
      <h1 className="text-4xl text-[#2E2A26] mb-3" style={SERIF}>Confirming your payment</h1>
      <p className="text-sm">This takes a few seconds. Please keep this page open.</p>
    </>)
  } else if (paid) {
    body = (<>
      <h1 className="text-5xl text-[#2E2A26] mb-3" style={SERIF}>Thank you</h1>
      <p className="mb-6">Your payment came through and your receipt is on its way to your email.</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm text-left max-w-sm mx-auto mb-6">
        <dt className="text-[#3A3A3A]/60">Order number</dt><dd className="tabular-nums">{res.orderId}</dd>
        <dt className="text-[#3A3A3A]/60">Paid</dt><dd className="tabular-nums">{randFmt(res.total)}</dd>
        <dt className="text-[#3A3A3A]/60">For</dt><dd>{products.join(', ')}</dd>
      </dl>
      {invite
        ? <><p className="text-sm mb-4">Next, tell us about your wedding so we can start designing.</p><a href="/wishes/details" className={btn}>Add your wedding details</a></>
        : <p className="text-sm">We will be in touch within 24 hours to get you set up.</p>}
    </>)
  } else if (state === 'failed' || state === 'abandoned' || state === 'reversed') {
    body = (<>
      <h1 className="text-4xl text-[#2E2A26] mb-3" style={SERIF}>The payment did not go through</h1>
      <p className="text-sm mb-6">You have not been charged. You can try again, or choose EFT on the order form.</p>
      <a href="/wishes/pay" className={btn}>Back to the order form</a>
    </>)
  } else if (state === 'mismatch') {
    body = (<>
      <h1 className="text-4xl text-[#2E2A26] mb-3" style={SERIF}>We need to check your payment</h1>
      <p className="text-sm">The amount we received does not match your order. We have been told and will sort it out with you. You can also WhatsApp 072 839 3087 with order number {res.orderId}.</p>
    </>)
  } else {
    body = (<>
      <h1 className="text-4xl text-[#2E2A26] mb-3" style={SERIF}>{failed ? 'We could not reach the order system' : 'We have not seen the payment yet'}</h1>
      <p className="text-sm mb-6">If you have paid, it can take a moment to show. Your order is saved and we will email you as soon as the payment is confirmed.</p>
      <button type="button" className={btn} onClick={() => { tries.current = 0; check() }}>Check again</button>
    </>)
  }

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#3A3A3A]">
      <WishesNav />
      <main id="main" className="max-w-xl mx-auto px-6 pt-36 pb-24 text-center" aria-live="polite">{body}</main>
      <WishesFooter />
    </div>
  )
}

export default function Page() { return <Suspense fallback={null}><Thanks /></Suspense> }
