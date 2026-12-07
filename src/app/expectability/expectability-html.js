// The Expectability sales page, as one static string. app/expectability/page.js injects it.
// Edit the copy here. Soft pastel look on purpose, different from the navy and gold business pages.
// Order link: /order?product=expectability

const html = `
<div class="ex">
<style>
.ex{--ink:#3F3347;--muted:#6B5F73;--pink:#80DC72;--pink-s:#F1FBEE;--pink-d:#3B7A31;--deep:#1E3B19;--blue:#E3CBFA;--blue-s:#F6EFFE;--blue-d:#7040A3;--sand:#FCF690;--sand-s:#FFFDE6;--line:#E4EEDF;--bg:#FBFEF9;font-family:var(--font-inter),Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.65;-webkit-font-smoothing:antialiased;margin:0}
.ex *{box-sizing:border-box}
.ex a{color:inherit}
.ex img{max-width:100%;height:auto;display:block}
.ex .wrap{max-width:1080px;margin:0 auto;padding:0 20px}
.ex header.top{background:#fff;border-bottom:1px solid var(--line)}
.ex header.top .wrap{display:flex;align-items:center;justify-content:space-between;height:64px}
.ex .logo{font-weight:800;text-decoration:none;display:flex;align-items:center;gap:10px;color:var(--ink)}
.ex .logo img{width:30px;height:30px;object-fit:contain;border-radius:6px}
.ex .hnav{display:flex;align-items:center;gap:20px}
.ex .navlink{font-size:14px;color:var(--muted);text-decoration:none}
.ex .navlink:hover{color:var(--pink-d)}
.ex a.cta{font-size:14px;font-weight:700;text-decoration:none;background:var(--pink);color:var(--deep);padding:9px 18px;border-radius:999px}
.ex a.cta:hover{filter:brightness(.97)}
.ex .hero{padding:64px 0 80px;background:linear-gradient(180deg,var(--pink-s),var(--bg))}
.ex .hero .grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:48px;align-items:center}
.ex .eyebrow{color:var(--pink-d);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin:0 0 14px}
.ex h1{font-size:clamp(34px,5vw,52px);line-height:1.1;margin:0 0 18px;font-weight:800;letter-spacing:-.02em;text-wrap:balance}
.ex h2{font-size:clamp(26px,3.6vw,36px);line-height:1.15;margin:0 0 12px;font-weight:800;letter-spacing:-.01em;text-wrap:balance}
.ex .lead{font-size:18px;color:var(--muted);margin:0 0 28px;max-width:34em}
.ex .sub{color:var(--muted);max-width:40em;margin:0 0 32px}
.ex .btns{display:flex;gap:12px;flex-wrap:wrap}
.ex .btn{display:inline-block;padding:14px 26px;border-radius:999px;font-weight:700;text-decoration:none;font-size:16px}
.ex .btn-pink{background:var(--pink);color:var(--deep)}
.ex .btn-pink:hover{filter:brightness(.97)}
.ex .btn-line{border:2px solid var(--pink);color:var(--deep);background:#fff}
.ex .btn:active{transform:scale(.97);transition:transform 100ms ease-out}
.ex .fine{font-size:14px;color:var(--muted);margin-top:16px}
.ex .phone{background:#fff;border-radius:34px;border:1px solid var(--line);box-shadow:0 30px 60px -28px rgba(30,59,25,.30);padding:10px;max-width:300px;margin:0 auto}
.ex .phone img{border-radius:26px;width:100%}
.ex .shots{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 4px 20px;margin-top:8px}
.ex .shot{flex:0 0 min(250px,70vw);scroll-snap-align:start;text-align:center}
.ex .shot .phone{max-width:none;padding:8px;border-radius:28px;margin:0 0 10px}
.ex .shot .phone img{border-radius:21px}
.ex .shot span{font-size:14px;color:var(--muted);font-weight:600}
.ex .vid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:40px;align-items:center}
.ex .vid video{width:100%;max-width:300px;margin:0 auto;display:block;border-radius:26px;border:1px solid var(--line);background:#fff;box-shadow:0 30px 60px -28px rgba(30,59,25,.30)}
.ex section{padding:68px 0}
.ex .cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.ex .card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:24px}
.ex .card h3{margin:10px 0 6px;font-size:18px}
.ex .card p{margin:0;color:var(--muted);font-size:15px}
.ex .ico{width:42px;height:42px;border-radius:14px;display:block}
.ex .i1{background:var(--pink)}.ex .i2{background:var(--blue)}.ex .i3{background:var(--sand)}.ex .i4{background:#E5D5F7}.ex .i5{background:#CFE8B5}.ex .i6{background:#FCF1A8}
.ex .band{background:var(--sand-s);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.ex .steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;counter-reset:s}
.ex .step{background:#fff;border-radius:20px;padding:24px;border:1px solid var(--line);counter-increment:s}
.ex .step:before{content:counter(s);display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--pink);color:var(--deep);font-weight:800;margin-bottom:10px}
.ex .step p{margin:6px 0 0;color:var(--muted);font-size:15px}
.ex .themes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:8px}
.ex .theme{border-radius:20px;padding:22px;border:1px solid var(--line)}
.ex .theme b{display:block;margin-bottom:10px}
.ex .theme i{display:inline-block;width:26px;height:26px;border-radius:50%;margin-right:6px;border:1px solid rgba(0,0,0,.06)}
.ex .price{max-width:460px;margin:0 auto}
.ex .price .box{background:#fff;border:2px solid var(--pink);border-radius:24px;padding:32px;text-align:center}
.ex .price .big{font-size:52px;font-weight:800;letter-spacing:-.02em;color:var(--deep);line-height:1.1}
.ex .price .once{color:var(--muted);margin:0 0 14px}
.ex .price ul{text-align:left;margin:16px 0 24px;padding-left:20px;color:var(--muted);font-size:15px}
.ex .price li{margin:6px 0}
.ex details{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 20px;margin-bottom:10px}
.ex summary{cursor:pointer;font-weight:700}
.ex details p{margin:10px 0 0;color:var(--muted)}
.ex .final{text-align:center;background:var(--pink-s)}
.ex .final p{margin:0 auto 26px;color:var(--muted);max-width:34em}
.ex footer{background:#fff;border-top:1px solid var(--line);color:var(--muted);font-size:14px;padding:28px 0}
.ex footer .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.ex footer a{text-decoration:none}
.ex footer a:hover{color:var(--pink-d)}
.ex a:focus-visible,.ex summary:focus-visible{outline:2px solid var(--pink-d);outline-offset:3px}
@media (max-width:860px){
.ex .vid{grid-template-columns:minmax(0,1fr);gap:24px}
.ex .hero .grid,.ex .cards,.ex .steps,.ex .themes{grid-template-columns:minmax(0,1fr)}
.ex section{padding:48px 0}
.ex .hero{padding:44px 0 56px}
}
@media (max-width:520px){.ex .navlink{display:none}}
@media (prefers-reduced-motion:reduce){.ex *{transition:none!important}}
</style>

<header class="top"><div class="wrap">
  <a class="logo" href="/"><img src="/images/logo-icon.png" alt="" width="30" height="30">Dandelion Creations</a>
  <span class="hnav"><a class="navlink" href="/abilitysuite">All apps</a><a class="cta" href="/order?product=expectability">Get Expectability</a></span>
</div></header>

<div class="hero"><div class="wrap grid">
  <div>
    <p class="eyebrow">Expectability &middot; Pregnancy tracker</p>
    <h1>Your pregnancy, one gentle page at a time.</h1>
    <p class="lead">See exactly how far along you are, what size your baby is this week, and when your next appointment is. It opens from a private link on your phone, so there is nothing to install and no computer needed.</p>
    <div class="btns">
      <a class="btn btn-pink" href="/order?product=expectability">Get Expectability for R299</a>
      <a class="btn btn-line" href="#inside">See what is inside</a>
    </div>
    <p class="fine">R299 once off. No subscription. Expectability is a planning tool and does not give medical advice. Always speak to your doctor or midwife about your pregnancy.</p>
  </div>
  <div class="phone"><img src="/images/expectability/hero-today.webp" alt="The Expectability Today page on a phone, showing 31 weeks, the baby size and a soft neutral theme" width="780" height="1688" loading="eager"></div>
</div></div>

<section id="inside"><div class="wrap">
  <h2>Everything in one calm place</h2>
  <p class="sub">No pages of ads, no pop-ups and no guessing what week you are in.</p>
  <div class="cards">
    <div class="card"><span class="ico i1"></span><h3>Exact weeks and days</h3><p>It says 16 weeks 3 days, the way you actually count it. Never rounded to a week number.</p></div>
    <div class="card"><span class="ico i2"></span><h3>Baby size and weekly notes</h3><p>A fruit or vegetable for every week, plus what is developing, what you may notice and when to expect movement.</p></div>
    <div class="card"><span class="ico i3"></span><h3>Appointments with reminders</h3><p>Add a check-up and send it to your Google Calendar with an alarm, or get a calendar invite sent to your own email.</p></div>
    <div class="card"><span class="ico i4"></span><h3>Scans and results</h3><p>Keep scan pictures and test results together in a private folder, instead of lost in your photos.</p></div>
    <div class="card"><span class="ico i5"></span><h3>Soft pink, blue or neutral</h3><p>Pick a calm pastel look that suits you, or stay neutral until you know. Cute animals fill up as your baby grows.</p></div>
    <div class="card"><span class="ico i6"></span><h3>Share the link</h3><p>Send the link to your partner or your mum so they can follow along too.</p></div>
  </div>
</div></section>

<section class="band" id="see"><div class="wrap">
  <h2>See it in action</h2>
  <p class="sub">A quick look at Expectability on a phone. The little animal fills with colour as your pregnancy moves along.</p>
  <div class="vid">
    <video controls playsinline preload="none" poster="/images/expectability/video-poster.webp" aria-label="A short tour of Expectability on a phone"><source src="/videos/expectability-demo.mp4" type="video/mp4"></video>
    <div>
      <h3 style="margin:0 0 8px;font-size:20px">Made to feel calm</h3>
      <p class="sub" style="margin:0 0 12px">Choose a bunny, lamb, lion or elephant, pick pink, blue or neutral, and watch them grow week by week. The names and details in these pictures are made up for the demo.</p>
    </div>
  </div>
  <div class="shots">
    <div class="shot"><div class="phone"><img src="/images/expectability/animal-pink.webp" alt="Bunny filling with colour at 9 weeks, pink theme" width="780" height="1688" loading="lazy"></div><span>Bunny at 9 weeks</span></div>
    <div class="shot"><div class="phone"><img src="/images/expectability/animal-blue.webp" alt="Lion filling with colour at 24 weeks, blue theme" width="780" height="1688" loading="lazy"></div><span>Lion at 24 weeks</span></div>
    <div class="shot"><div class="phone"><img src="/images/expectability/animal-neutral.webp" alt="Elephant filling with colour at 31 weeks, neutral theme" width="780" height="1688" loading="lazy"></div><span>Elephant at 31 weeks</span></div>
    <div class="shot"><div class="phone"><img src="/images/expectability/appointments.webp" alt="Appointments with an Add to my calendar button" width="780" height="1688" loading="lazy"></div><span>Appointments</span></div>
    <div class="shot"><div class="phone"><img src="/images/expectability/scans.webp" alt="Scan results page" width="780" height="1688" loading="lazy"></div><span>Scan results</span></div>
    <div class="shot"><div class="phone"><img src="/images/expectability/health.webp" alt="Health log with weight and blood pressure charts" width="780" height="1688" loading="lazy"></div><span>Health log</span></div>
    <div class="shot"><div class="phone"><img src="/images/expectability/checklists.webp" alt="Hospital bag checklist" width="780" height="1688" loading="lazy"></div><span>Checklists</span></div>
  </div>
</div></section>

<section><div class="wrap">
  <h2>How it works</h2>
  <p class="sub">We do the setup for you, so you can just enjoy it.</p>
  <div class="steps">
    <div class="step"><b>Order Expectability</b><p>Fill in the short order form and pay once. Tell us your due date.</p></div>
    <div class="step"><b>We set it up</b><p>We prepare your private copy and send you the link, usually within a day.</p></div>
    <div class="step"><b>Open it on your phone</b><p>Tap the link and add it to your home screen. That is all.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <h2>Pick your colours</h2>
  <p class="sub">Three soft themes. Change it whenever you like.</p>
  <div class="themes">
    <div class="theme" style="background:#FDEBF3"><b>Pink</b><i style="background:#F7C6DA"></i><i style="background:#FBDCE9"></i><i style="background:#94486D"></i></div>
    <div class="theme" style="background:#EEF5FD"><b>Blue</b><i style="background:#BFD9F5"></i><i style="background:#D9E8F8"></i><i style="background:#46729F"></i></div>
    <div class="theme" style="background:#FBF7F1"><b>Neutral</b><i style="background:#EAD9C0"></i><i style="background:#F1E6D3"></i><i style="background:#84705A"></i></div>
  </div>
</div></section>

<section class="band" id="buy"><div class="wrap price">
  <div class="box">
    <h2>Expectability</h2>
    <div class="big">R299</div>
    <p class="once">once off, no subscription</p>
    <ul>
      <li>Your own private copy of the app</li>
      <li>Opens from a link on any phone</li>
      <li>Appointment reminders through Google Calendar</li>
      <li>Pink, blue or neutral theme</li>
      <li>We set it up and send you the link</li>
    </ul>
    <a class="btn btn-pink" href="/order?product=expectability">Order Expectability</a>
  </div>
</div></section>

<section><div class="wrap">
  <h2>Questions</h2>
  <details><summary>Do I need a computer?</summary><p>No. You use it on your phone. We handle the setup, so there is nothing for you to build or install.</p></details>
  <details><summary>Is it medical advice?</summary><p>No. The weekly notes are general and typical only, and every pregnancy is different. Please speak to your doctor or midwife about anything that worries you.</p></details>
  <details><summary>Who can see my information?</summary><p>Only people who have your private link. Your details and scans are kept in a private Google Sheet and Drive folder, and nothing is sold or shared.</p></details>
  <details><summary>Will the reminders work on my phone?</summary><p>Yes, if you use Google Calendar. Add an appointment, then tap Add to my calendar, or give us your email and we send you a calendar invite with an alarm.</p></details>
  <details><summary>Is there a monthly fee?</summary><p>No. You pay R299 once.</p></details>
</div></section>

<section class="final"><div class="wrap">
  <h2>Ready when you are</h2>
  <p>Your pregnancy only happens once. Keep it in one soft, simple place.</p>
  <a class="btn btn-pink" href="/order?product=expectability">Get Expectability for R299</a>
</div></section>

<footer><div class="wrap">
  <span>&copy; Dandelion Creations &middot; Pretoria, South Africa</span>
  <span><a href="/abilitysuite">All apps</a> &nbsp;&middot;&nbsp; <a href="/refunds">Refunds</a> &nbsp;&middot;&nbsp; <a href="/">Home</a></span>
</div></footer>
</div>
`;

export default html;
