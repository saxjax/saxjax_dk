import { Component } from '@angular/core'

@Component({
  selector: 'app-front-page',
  standalone: true,
  template: `<div class="front" lang="da">
<header class="brand"><div><p class="label">APPS FRA JAKOB SKOV SØNDERGÅRD</p><p class="wordmark">Saxjax<span>.</span></p></div><a href="#apps">Se flere apps <span aria-hidden="true">↓</span></a></header>
<section class="hero" aria-labelledby="front-title">
<div class="copy">
<p class="label">FLAGSKIBET · SAXJAX TUNER</p>
<h1 id="front-title">Se, hvor tonen ligger.</h1>
<p class="intro">Tuner og intonationstræning til saxofon og andre blæsere. Følg tonehøjden, mens du spiller. Brug referencetonen til at høre forskellen, og øv dig i at finde den rene tone med HUNT.</p>
<div class="actions"><a class="primary" href="https://apps.apple.com/app/id1257573809">Hent i App Store <span aria-hidden="true">↗</span></a><a href="/saxjaxtuner/">Se tuneren i brug</a><a href="/saxjaxtuner/#drills-title">Find en øvelse</a></div>
</div>
<figure><img src="/assets/images/app-313/tuner.jpg" alt="Saxjax Tuner viser tonehøjden som kurver på hvert tonespor." fetchpriority="high"><figcaption>Fra Saxjax Tuner: Se, hvordan tonehøjden bevæger sig, mens du spiller.</figcaption></figure>
</section>
<section class="portfolio" id="apps" aria-labelledby="apps-title">
<p class="label">PRODUKTER</p>
<h2 id="apps-title">Flere apps fra Saxjax</h2>
<div class="more">
<article><p class="label">MUSIK · iOS</p><h3>Saxjax Tuner Lite</h3><p>Den enklere udgave af Saxjax Tuner.</p><a href="https://apps.apple.com/us/app/saxjax-tuner-lite/id1308528794">Se Tuner Lite i App Store</a></article>
<article><p class="label">LÆRING · iOS</p><h3>Den Lille Tabel</h3><p>En lille app til at øve gangetabellerne.</p><a href="https://apps.apple.com/dk/app/saxjax-den-lille-tabel/id1602361785">Se Den Lille Tabel i App Store</a></article>
<article><p class="label">HVERDAG</p><h3>Colorfull Todolist</h3><p>En farverig opgaveliste til hverdagens gøremål.</p></article>
</div>
<article class="partner" aria-labelledby="swingtime-title"><p class="label">PÅ VEJ</p><h3 id="swingtime-title">Swingtime</h3><p>Noder og øvelyd samlet ét sted.</p></article>
<aside class="partner" aria-labelledby="notio-title"><p class="label">SAMARBEJDE · WEBAPP</p><h3 id="notio-title">Notio</h3><p>Gå på opdagelse i musikkens skalaer med klaviatur og noder.</p><a href="https://notio-novia-fi.netlify.app/">Åbn Notio i browseren</a></aside>
</section>
<footer><a href="/about">Om Jakob</a><a href="/music">Musik</a><a href="/products">Produktoversigt</a><a href="mailto:dev@saxjax.dk">Support</a><a href="/privacy-policy.html">Privatlivspolitik</a></footer>
</div>`,
  styles: [`:host{display:block;color-scheme:dark}
.front{font:400 1rem/1.55 system-ui,sans-serif;background:radial-gradient(ellipse at 80% 6%,#102d50 0,transparent 58%),#0a0a18;color:#f0f0f5;padding:clamp(1.25rem,5vw,4.5rem);box-sizing:border-box}
.hero,.portfolio,.brand,footer{max-width:76rem;margin-inline:auto}.hero{display:grid;align-items:center;gap:clamp(2rem,6vw,5rem)}
.label{font-size:.77rem;letter-spacing:.13em;color:#a6d9ff;font-weight:750;margin:0 0 .85rem}
h1{font-size:clamp(2.7rem,6vw,5.75rem);letter-spacing:-.065em;line-height:1;margin:0;color:#e3f2ff}
.intro{color:#d2dbee;font-size:clamp(1.05rem,2vw,1.3rem);max-width:38ch;margin:1.35rem 0}
.actions{display:flex;align-items:center;flex-wrap:wrap;gap:.8rem 1.15rem}
a{color:#b4dbff;text-underline-offset:.2em}a:focus-visible{outline:2px solid #fff;outline-offset:4px}
.primary{display:inline-flex;gap:.6em;align-items:center;background:#1262b5;border-radius:.65rem;color:white;padding:.75rem 1rem;font-weight:750;text-decoration:none}
figure{min-width:0;margin:0}img{display:block;width:100%;height:auto;border-radius:1rem;border:1px solid #39516f;box-sizing:border-box}
figcaption{font-size:.85rem;color:#c3d1e5;margin-top:.7rem}
.brand{display:flex;align-items:end;justify-content:space-between;gap:1rem;margin-bottom:clamp(2rem,4vw,4rem);padding-bottom:1.25rem;border-bottom:1px solid #39516f}
.brand .label{margin-bottom:0}.wordmark{font-size:clamp(2rem,4vw,3rem);line-height:1;font-weight:800;letter-spacing:-.06em;margin:.3rem 0 0}.wordmark span{color:#7ac4ff}
.portfolio{margin-top:clamp(2.75rem,6vw,5rem);scroll-margin-top:2rem}.portfolio h2{margin:0 0 1.15rem;font-size:clamp(1.7rem,3vw,2.5rem);line-height:1.1}
.more{display:grid;gap:.9rem}.more article,.partner{padding:1.15rem;background:#14142a;border:1px solid #39425d;border-radius:.8rem}
.more article{display:flex;flex-direction:column}.more article a{margin-top:auto;align-self:start}
.portfolio h3{margin:0;font-size:1.2rem}.portfolio h3 + p{color:#d2dbee;margin:.5rem 0 .85rem}.partner{margin-top:.9rem;background:#101d31}
footer{display:flex;flex-wrap:wrap;gap:.6rem 1.4rem;margin-top:2rem;font-size:.9rem}
@media(min-width:45rem){.hero{grid-template-columns:1fr 1.16fr}.more{grid-template-columns:repeat(3,minmax(0,1fr))}}
`],
})
export class FrontPageComponent {}
