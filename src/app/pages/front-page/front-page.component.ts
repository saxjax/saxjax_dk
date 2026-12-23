import { Component } from '@angular/core'

@Component({
  selector: 'app-front-page',
  standalone: true,
  template: `<div class="front" lang="da">
<header class="brand"><div><p class="label">ET SELVSTÆNDIGT APPSTUDIE</p><p class="wordmark">Saxjax<span>.</span></p></div><a href="#apps">Se produkterne <span aria-hidden="true">↓</span></a></header>
<section class="hero" aria-labelledby="front-title">
<div class="copy">
<p class="label">FLAGSKIBET · SAXJAX TUNER</p>
<h1 id="front-title">Spil renere.<br>Hør forskellen.</h1>
<p class="intro">Saxjax Tuner viser din tonehøjde, mens du spiller. Hold en tone, se hvor den driver, og brug referencetonen til at finde tilbage. Til saxofon og andre blæsere.</p>
<div class="actions"><a class="primary" href="https://apps.apple.com/app/id1257573809">Hent i App Store <span aria-hidden="true">↗</span></a><a class="detail" href="/saxjaxtuner/">Se funktioner og øvelser <span aria-hidden="true">→</span></a></div>
</div>
<figure><img src="/assets/images/app-313/tuner.jpg" alt="Saxjax Tuner viser tonehøjden som kurver på hvert tonespor." fetchpriority="high"><figcaption>Fra appen · Tonekurverne viser, hvordan tonehøjden bevæger sig, mens du spiller.</figcaption></figure>
</section>
<section class="swing" id="apps" aria-labelledby="swingtime-title">
<div><p class="label">NÆSTE APP · PÅ VEJ</p><h2 id="swingtime-title">Swingtime</h2></div>
<div><p class="swing-lead">Fra repertoire til øvning.</p><p>Find nummeret, åbn din stemme, og øv med den lyd, der hører til. Swingtime samler repertoire, noder og øvelyd, så du ikke skal lede på tværs af mapper.</p></div>
</section>
<section class="portfolio" aria-labelledby="apps-title">
<p class="label">ØVRIGE PRODUKTER</p>
<h2 id="apps-title">Flere apps fra Saxjax</h2>
<div class="more">
<article><p class="label">MUSIK · iOS</p><h3>Saxjax Tuner Lite</h3><p>Den enklere udgave af Saxjax Tuner.</p><a href="https://apps.apple.com/us/app/saxjax-tuner-lite/id1308528794">Se Tuner Lite i App Store</a></article>
<article><p class="label">LÆRING · iOS</p><h3>Den Lille Tabel</h3><p>En lille app til at øve gangetabellerne.</p><a href="https://apps.apple.com/dk/app/saxjax-den-lille-tabel/id1602361785">Se Den Lille Tabel i App Store</a></article>
<article><p class="label">HVERDAG</p><h3>Colorfull Todolist</h3><p>En farverig opgaveliste til hverdagens gøremål.</p></article>
</div>
<aside class="partner" aria-labelledby="notio-title"><p class="label">SAMARBEJDE · WEBAPP</p><h3 id="notio-title">Notio</h3><p>Gå på opdagelse i musikkens skalaer med klaviatur og noder.</p><a href="https://notio-novia-fi.netlify.app/">Åbn Notio i browseren</a></aside>
</section>
<footer><a href="/about">Om Jakob</a><a href="/music">Musik</a><a href="/products">Produktoversigt</a><a href="mailto:dev@saxjax.dk">Support</a><a href="/privacy-policy.html">Privatlivspolitik</a></footer>
</div>`,
  styles: [`
:host{display:block;color-scheme:dark}
.front{--muted:#bacbdd;--ice:#a6d9ff;--line:#263b53;color:#f0f5ff;font:400 16px/1.55 system-ui,sans-serif;background:radial-gradient(ellipse at 82% 10%,#102d50 0,transparent 55%),#0a0a18;padding:clamp(20px,4.5vw,64px);overflow-wrap:anywhere}
.hero,.portfolio,.swing,.brand,footer{max-width:1180px;margin-inline:auto}
.hero{display:grid;align-items:center;gap:clamp(24px,4vw,56px);padding-block:clamp(28px,6vw,78px)}
.label{font-size:11px;letter-spacing:.145em;color:var(--ice);font-weight:750;margin:0 0 12px}
h1,.swing h2,.portfolio h2{color:#f0f7ff;letter-spacing:-.055em;line-height:1;margin:0;text-wrap:balance}
h1{font-size:clamp(40px,6vw,84px)}
.intro{color:var(--muted);font-size:clamp(16px,1.7vw,21px);max-width:40ch;margin:20px 0 26px}
.actions{display:flex;align-items:center;flex-wrap:wrap;gap:14px 20px}
a{color:var(--ice);text-underline-offset:.2em}a:focus-visible{outline:2px solid #fff;outline-offset:4px}a:hover{color:#fff}
.primary{display:inline-flex;min-height:48px;gap:10px;align-items:center;background:#a6d9ff;border-radius:8px;color:#0b1930;padding:12px 18px;font-weight:750;text-decoration:none}.primary:hover{color:#0b1930;background:white}
.detail{display:inline-flex;align-items:center;min-height:44px;gap:6px}
figure{min-width:0;margin:0;padding:12px;background:#0d1629;border:1px solid var(--line);border-radius:16px}
img{display:block;width:100%;height:auto;border-radius:8px}
figcaption{font-size:13px;color:var(--muted);margin:10px 4px 2px}
.brand{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:16px;border-bottom:1px solid var(--line)}
.brand .label{margin-bottom:0}.wordmark{font-size:clamp(24px,3vw,42px);line-height:1;font-weight:800;letter-spacing:-.06em;margin:4px 0 0}.wordmark span{color:#7ac4ff}
.swing{display:grid;gap:16px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding-block:clamp(24px,5vw,55px);scroll-margin-top:24px}
.swing h2{font-size:clamp(34px,5vw,65px)}.swing p{margin:0;color:var(--muted);max-width:51ch}.swing .label{color:var(--ice);margin-bottom:10px}.swing p.swing-lead{font-size:21px;color:#f0f5ff;font-weight:650;margin-bottom:7px}
.portfolio{margin-top:clamp(36px,6vw,78px)}.portfolio h2{margin-bottom:20px;font-size:clamp(27px,4vw,46px)}
.more{display:grid;gap:12px}.more article,.partner{padding:18px;background:#111b2d;border:1px solid var(--line);border-radius:12px}
.more article{display:flex;flex-direction:column}.more article a{margin-top:auto;align-self:start}
.portfolio h3{margin:0;font-size:18px}.portfolio h3 + p{color:var(--muted);margin:8px 0 14px}.partner{margin-top:12px}
footer{display:flex;flex-wrap:wrap;gap:12px 20px;margin-top:30px;font-size:14px}
@media(min-width:850px){.hero{grid-template-columns:1fr 1.15fr}.swing{grid-template-columns:1fr 1.15fr}.more{grid-template-columns:repeat(3,minmax(0,1fr))}}
`],
})
export class FrontPageComponent {}
