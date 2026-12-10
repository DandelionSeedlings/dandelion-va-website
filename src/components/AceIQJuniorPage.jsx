// AceIQ Junior sales page. Static content, styled inside .aj so it cannot affect the rest of the site.
const DEMO_COPY_URL = 'https://docs.google.com/spreadsheets/d/1hTR9scNgqjd7N5KTHWCdiqbhp73M3Sp7V0nk3xsatnU/copy'

const CSS = `.aj{--navy:#0a1628;--navy2:#0f1d33;--gold:#C9A227;--cream:#F5F1E8;--ink:#0a1628;--muted:#475569;--line:#E4DECF;--blue:#1D4ED8;--green:#15803D;--purple:#7E22CE;--orange:#C2410C;--teal:#0F766E;--pink:#BE185D}
.aj, .aj *{box-sizing:border-box}
.aj{margin:0;font-family:var(--font-inter),Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:var(--ink);background:var(--cream);line-height:1.6;-webkit-font-smoothing:antialiased}
.aj a{color:inherit}
.aj .wrap{max-width:1080px;margin:0 auto;padding:0 20px}
.aj header.top{background:var(--navy);color:#fff}
.aj header.top .wrap{display:flex;align-items:center;justify-content:space-between;height:64px}
.aj .logo{font-weight:800;letter-spacing:.02em;text-decoration:none;display:flex;align-items:center;gap:10px}
.aj .logo img.mono{background:none;object-fit:contain;border-radius:6px}
.aj .top a.cta{font-size:14px;font-weight:600;text-decoration:none;border:1px solid var(--gold);color:var(--gold);padding:8px 16px;border-radius:999px}
.aj .top a.cta:hover{background:var(--gold);color:var(--navy)}
.aj .hnav{display:flex;align-items:center;gap:20px}
.aj .navlink{font-size:14px;color:#CBD5E1;text-decoration:none}
.aj .navlink:hover{color:var(--gold)}
.aj .hero{background:var(--navy);color:#fff;padding:64px 0 88px}
.aj .hero .grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:48px;align-items:center}
.aj .eyebrow{color:var(--gold);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin:0 0 14px}
.aj h1{font-size:clamp(34px,5vw,54px);line-height:1.08;margin:0 0 18px;font-weight:800;letter-spacing:-.02em}
.aj .hero p.lead{font-size:18px;color:#CBD5E1;margin:0 0 28px;max-width:34em}
.aj .btns{display:flex;gap:12px;flex-wrap:wrap}
.aj .btn{display:inline-block;padding:14px 24px;border-radius:10px;font-weight:700;text-decoration:none;font-size:16px}
.aj .btn-gold{background:var(--gold);color:var(--navy)}
.aj .btn-gold:hover{filter:brightness(1.07)}
.aj .btn-line{border:1px solid #475569;color:#fff}
.aj .btn-line:hover{border-color:var(--gold);color:var(--gold)}
.aj .fine{font-size:14px;color:#94A3B8;margin-top:16px}
.aj .logochip{display:block;width:fit-content;background:#fff;border-radius:14px;padding:10px 16px;margin-bottom:18px}
.aj .logochip img{display:block;height:46px;width:auto}
.aj .ml{display:inline-block;background:rgba(255,194,14,.14);border:1px solid rgba(255,194,14,.5);color:#FFD75E;font-weight:700;font-size:13px;border-radius:999px;padding:4px 14px;margin:0 0 18px}
.aj .special{display:inline-block;background:var(--gold);color:var(--navy);font-size:12px;font-weight:700;border-radius:999px;padding:3px 12px;margin-bottom:10px}
.aj .was{text-decoration:line-through;color:#94A3B8;font-weight:500;font-size:.6em;margin-left:8px}
.aj .shotframe{background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;box-shadow:0 24px 50px -24px rgba(15,23,42,.35);border-top:4px solid var(--gold)}
.aj .hero .shotframe{border-color:transparent;border-top-color:var(--gold);box-shadow:0 30px 60px -20px rgba(0,0,0,.55)}
.aj .shotframe img{display:block;width:100%;height:auto}
.aj .shotframe.phone{border-radius:22px}
.aj .watch{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:56px;align-items:center}
.aj .watch video{display:block;width:100%;height:auto;border-radius:22px;background:#0f172a;box-shadow:0 24px 50px -24px rgba(15,23,42,.45)}
.aj .shots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:18px;align-items:start}
.aj .shots.p3{grid-template-columns:minmax(0,1.5fr) minmax(0,.55fr) minmax(0,.55fr)}
.aj .shotnote{font-size:13px;color:var(--muted);margin:14px 0 0}
.aj section{padding:72px 0}
.aj h2{font-size:clamp(26px,3.6vw,36px);line-height:1.15;margin:0 0 14px;letter-spacing:-.015em;text-wrap:balance}
.aj h1{text-wrap:balance}
.aj .sub{color:var(--muted);max-width:40em;margin:0 0 36px;font-size:17px}
.aj .cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.aj .card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:24px}
.aj .card h3{margin:0 0 8px;font-size:18px}
.aj .card p{margin:0;color:var(--muted);font-size:15px}
.aj .card .n{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--navy);color:var(--gold);font-weight:700;font-size:14px;margin-bottom:12px}
.aj .band{background:var(--navy);color:#fff}
.aj .band h2{color:#fff}
.aj .band .sub{color:#CBD5E1}
.aj .band .card{background:var(--navy2);border-color:#334155}
.aj .band .card p{color:#CBD5E1}
.aj .tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.aj .tool{background:#fff;border:1px solid var(--line);border-radius:14px;padding:24px;border-top:5px solid var(--c)}
.aj .tool h3{margin:0 0 8px;font-size:19px;color:var(--c)}
.aj .tool p{margin:0;color:var(--muted);font-size:15px}
.aj .c1{--c:var(--blue)}.aj .c2{--c:var(--green)}.aj .c3{--c:var(--purple)}.aj .c4{--c:var(--orange)}.aj .c5{--c:var(--teal)}.aj .c6{--c:var(--pink)}
.aj .feat{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 40px;margin:0;padding:0;list-style:none}
.aj .feat li{padding:12px 0 12px 28px;border-top:1px solid var(--line);position:relative}
.aj .feat li:before{content:"";position:absolute;left:4px;top:20px;width:10px;height:10px;border-radius:50%;background:var(--gold)}
.aj .feat b{display:block}
.aj .feat span{color:var(--muted);font-size:15px}
.aj .quote{max-width:720px;margin:0 auto;background:#FBF7EC;border:1px solid #EEE3C6;border-left:5px solid var(--gold);border-radius:14px;padding:30px 32px}
.aj .quote p{margin:0;font-size:clamp(19px,2.4vw,23px);line-height:1.45;color:var(--navy);font-weight:600}
.aj .quote figcaption{margin-top:14px;font-size:15px;color:var(--muted)}
.aj .quote figcaption b{color:var(--navy)}
.aj .price{display:grid;grid-template-columns:minmax(0,1fr);max-width:460px}
.aj .price .card{padding:30px;background:#fff;color:var(--ink);border:2px solid var(--gold)}
.aj .price .big{font-size:44px;font-weight:800;letter-spacing:-.02em;margin:6px 0 2px}
.aj .price ul{margin:16px 0 22px;padding-left:18px;color:var(--muted);font-size:15px}
.aj .price li{margin:6px 0}
.aj .tag{display:inline-block;background:var(--gold);color:var(--navy);font-size:12px;font-weight:700;border-radius:999px;padding:3px 10px;margin-bottom:8px}
.aj details{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px 20px;margin-bottom:10px}
.aj summary{cursor:pointer;font-weight:600}
.aj details p{margin:10px 0 0;color:var(--muted)}
.aj .note{background:#fff;border:1px solid var(--line);border-left:4px solid var(--gold);border-radius:10px;padding:16px 20px;max-width:44em;margin-top:28px}
.aj .note p{margin:0;color:var(--muted);font-size:15px}
.aj .final{text-align:center}
.aj .final p{margin:0 auto 26px;color:#CBD5E1;max-width:34em}
.aj footer{background:#0B1220;color:#94A3B8;font-size:14px;padding:28px 0}
.aj footer .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.aj footer a{color:#CBD5E1;text-decoration:none}
.aj footer a:hover{color:var(--gold)}
.aj a:focus-visible,.aj summary:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.aj .btn:active{transform:scale(.97);transition:transform 100ms ease-out}
@media (max-width:860px){
.aj .hero .grid,.aj .cards,.aj .tools,.aj .feat,.aj .shots,.aj .shots.p3{grid-template-columns:minmax(0,1fr)}
.aj .watch{grid-template-columns:minmax(0,1fr);gap:28px}
.aj .watch video{max-width:300px;margin:0 auto}
.aj section{padding:52px 0}
.aj .hero{padding:44px 0 56px}
.aj .shots .shotframe.phone{max-width:280px;margin:0 auto}
}
@media (max-width:520px){.aj .navlink{display:none}}
@media (prefers-reduced-motion:reduce){.aj *{transition:none!important}}
`

const demoBtn = `<a class="btn btn-line" href="${DEMO_COPY_URL}" target="_blank" rel="noopener noreferrer">Try the demo sheet</a>`

const BODY = `<header class="top"><div class="wrap">
  <a class="logo" href="/"><img class="mono" src="/images/logo-icon.png" alt="" width="30" height="30">Dandelion Creations</a>
  <span class="hnav"><a class="navlink" href="/aceiq">AceIQ for older learners</a><a class="cta" href="#buy">Get AceIQ Junior</a></span>
</div></header>

<div class="hero"><div class="wrap grid">
  <div>
    <p class="ml">Grade R to 3, English and Afrikaans</p>
    <h1>Every spelling word, coloured by its sounds.</h1>
    <p class="lead">Little learners can see how a word is built: vowels in blue, single consonants in orange, sounds like sh and ch together in violet. Add this week's words, print practice sheets, make fresh maths sheets and play flashcards for stars. All in your own Google Sheet.</p>
    <div class="btns">
      <a class="btn btn-gold" href="/order?product=aceiq-junior">Get AceIQ Junior, R499</a>
      ${demoBtn}
    </div>
    <p class="fine">One payment. No subscription. 72 hour demo included. Make your own copy of the demo sheet, then start the demo with the key JNR-DEMO-2026.</p>
    <p class="fine"><b>Best for</b> parents and teachers of learners in Grade R to Grade 3. Older learners can use <a href="/aceiq">AceIQ</a>.</p>
  </div>
  <div class="shotframe"><img src="/images/aceiq-junior/dashboard.webp" alt="The AceIQ Junior dashboard showing stars earned, a 7 day activity chart, spelling words known and words that need another go" width="800" height="600" fetchpriority="high"></div>
</div></div>

<section><div class="wrap">
  <h2>Little learners need things to be simple.</h2>
  <p class="sub">Weekly spelling lists, times tables and counting practice take time to prepare. AceIQ Junior does the preparing, so you can sit down and practise.</p>
  <div class="cards">
    <div class="card"><h3>Ready in minutes</h3><p>Make your copy, add your learner and this week's words, and you can print the first practice sheet. A step by step setup guide comes with it.</p></div>
    <div class="card"><h3>Your learner stays private</h3><p>The learner, the spelling words and the results stay in your own Google Sheet. Dandelion Creations does not receive them.</p></div>
    <div class="card"><h3>You choose what is taught</h3><p>Parents and teachers choose the grade, the times tables and which letter colours to switch on, to match what the class is doing.</p></div>
  </div>
</div></section>

<section class="band" id="see"><div class="wrap">
  <h2>What you get</h2>
  <p class="sub">These are screens from the app itself.</p>
  <div class="tools">
    <div class="tool c1"><h3>Colour coded spelling</h3><p>Vowels are blue and bold, single consonants are orange, and sounds like sh and ch are violet with a thick underline. Tricky words stay plain black, to be learnt by sight.</p></div>
    <div class="tool c2"><h3>Practice sheets</h3><p>Look, trace the word once with dots, then write it twice, on three guide lines. Print or save as a PDF.</p></div>
    <div class="tool c3"><h3>Maths sheets</h3><p>Fresh number sheets every time, with an answer page. Plus, minus, times and sharing, with the times tables 1 to 12 chosen by you.</p></div>
    <div class="tool c4"><h3>Money, time and pre-writing</h3><p>Money and time worksheets, and pre-writing pattern sheets such as lines and zigzags to follow with a pencil.</p></div>
    <div class="tool c5"><h3>Flashcards</h3><p>Decks for spelling words, the alphabet, numbers, number combinations, halves and quarters, shapes, measuring, tally marks, days and months, number names, ordinals, money, time and more.</p></div>
    <div class="tool c6"><h3>A dashboard and progress report</h3><p>Stars, confetti and stickers for right answers and a friendly face to try again. The dashboard shows stars, days practised and which words are known, and the progress report has the detail.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <div class="watch">
    <div>
      <h2>Watch it in 26 seconds</h2>
      <p class="sub">From the dashboard to the printable sheets. This is the real app, shown with a sample learner.</p>
    </div>
    <video controls playsinline preload="metadata" poster="/images/aceiq-junior/reel-poster.webp" aria-label="A 26 second walkthrough of AceIQ Junior"><source src="/videos/aceiq-junior-reel.mp4" type="video/mp4"></video>
  </div>
</div></section>
<section><div class="wrap">
  <h2>See it working</h2>
  <p class="sub">Tap through the screens your learner will use.</p>
  <div class="shots">
    <div class="shotframe"><img src="/images/aceiq-junior/spelling-colours.webp" alt="Spelling words ship, chat, frog, sand and the, with vowels in blue, single consonants in orange and sound units like sh and ch in violet with an underline" width="800" height="600" loading="lazy"></div>
    <div class="shotframe"><img src="/images/aceiq-junior/spelling-practice.webp" alt="A printable spelling practice sheet with the word, a dotted tracing copy and lines to write on" width="800" height="600" loading="lazy"></div>
    <div class="shotframe"><img src="/images/aceiq-junior/flashcard-card.webp" alt="A flashcard showing a circle with one quarter coloured and the question which part is coloured" width="800" height="600" loading="lazy"></div>
    <div class="shotframe"><img src="/images/aceiq-junior/math-sheet.webp" alt="A maths sheet of number combinations with answer boxes, in Afrikaans" width="800" height="600" loading="lazy"></div>
    <div class="shotframe"><img src="/images/aceiq-junior/math-setup.webp" alt="Maths settings where you choose the grade, operations, numbers and times tables" width="800" height="600" loading="lazy"></div>
    <div class="shotframe"><img src="/images/aceiq-junior/money-time.webp" alt="A money worksheet with sums in cents and rands" width="800" height="600" loading="lazy"></div>
    <div class="shotframe"><img src="/images/aceiq-junior/prewriting.webp" alt="A pre-writing sheet with dotted lines to follow, starting at a green dot" width="800" height="600" loading="lazy"></div>
    <div class="shotframe"><img src="/images/aceiq-junior/flashcards-menu.webp" alt="The flashcard menu with decks to choose from and a star counter" width="800" height="600" loading="lazy"></div>
    <div class="shotframe"><img src="/images/aceiq-junior/colours-settings.webp" alt="Settings where you switch letter colour groups on or off" width="800" height="600" loading="lazy"></div>
  </div>
  <p class="shotnote">The worksheets above use sample learner and sample words.</p>
</div></section>

<section class="band"><div class="wrap">
  <h2>How it works</h2>
  <div class="cards">
    <div class="card"><span class="n">1</span><h3>Make your copy</h3><p>Order, then make a copy of the sheet from the link in your email. A step by step setup guide comes with it.</p></div>
    <div class="card"><span class="n">2</span><h3>Add your learner</h3><p>Enter a name, the grade and the language. Add this week's spelling words.</p></div>
    <div class="card"><span class="n">3</span><h3>Practise</h3><p>Print sheets, play the flashcards and check the progress report.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <h2>Good to know</h2>
  <ul class="feat">
    <li><b>English and Afrikaans</b><span>Words, headings and cards in either language.</span></li>
    <li><b>CAPS or IEB</b><span>Parents choose which fits their school.</span></li>
    <li><b>Grade R to 3 only</b><span>For older learners, AceIQ is the better fit.</span></li>
    <li><b>Needs a free Google account</b><span>It runs in your own Google Sheet, on a private link.</span></li>
  </ul>
</div></section>

<section class="band" id="buy"><div class="wrap">
  <h2>Pay once, keep it</h2>
  <p class="sub" style="margin-bottom:28px">No monthly fee, no renewal.</p>
  <div class="price">
    <div class="card">
      <h3>AceIQ Junior</h3>
      <div class="big">R499</div><div style="color:var(--muted);font-size:14px">one payment</div>
      <ul><li>AceIQ Junior sheet and activation key</li><li>Step by step setup guide</li><li>72 hour demo before you commit</li><li>Spelling, maths, flashcards and tests</li><li>English and Afrikaans</li><li>Progress report</li></ul>
      <a class="btn btn-gold" style="display:block;text-align:center" href="/order?product=aceiq-junior">Order now</a>
    </div>
  </div>
</div></section>

<section><div class="wrap">
  <h2>Questions</h2>
  <details><summary>What do I need to use it?</summary><p>A free Google account. There is nothing to install.</p></details>
  <details><summary>How does the demo work?</summary><p>Make a copy of the demo sheet, then start the 72 hour demo with the key JNR-DEMO-2026. The demo can be used once per Google account.</p></details>
  <details><summary>Where is my learner's information kept?</summary><p>In your own Google Sheet. Dandelion Creations does not receive it.</p></details>
  <details><summary>Which grades is it for?</summary><p>Grade R to Grade 3. For Grade 1 to Grade 12 study notes, see AceIQ.</p></details>
  <details><summary>Is there a subscription?</summary><p>No. You pay R499 once.</p></details>
</div></section>

<section class="band final"><div class="wrap">
  <h2>Ready when your learner is.</h2>
  <p>Try the demo first, or order and start right away.</p>
  <div class="btns" style="justify-content:center"><a class="btn btn-gold" href="/order?product=aceiq-junior">Get AceIQ Junior, R499</a></div>
</div></section>

<footer><div class="wrap"><span>Dandelion Creations, Pretoria</span><span><a href="/">Home</a> &nbsp; <a href="/aceiq">AceIQ</a> &nbsp; <a href="/order">Order</a></span></div></footer>
`

const LD = [{
  '@context': 'https://schema.org', '@type': 'Product', name: 'AceIQ Junior',
  description: 'Spelling, maths and flashcards for Grade R to 3, in English and Afrikaans. Runs in your own Google Sheet.',
  brand: { '@type': 'Brand', name: 'Dandelion Creations' },
  offers: { '@type': 'Offer', priceCurrency: 'ZAR', price: '499', availability: 'https://schema.org/InStock', url: 'https://dandelioncreations.co.za/aceiq-junior' },
}]

export default function AceIQJuniorPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {LD.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />
      ))}
      <div className="aj" dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  )
}
