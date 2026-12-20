import { Component } from '@angular/core'

@Component({
  selector: 'app-front-page',
  standalone: true,
  template: `<main class="front" lang="da">
<section class="hero" aria-labelledby="front-title">
<div class="copy">
<p class="label">SAXJAX TUNER · TIL SAXOFON OG ANDRE BLÆSERE</p>
<h1 id="front-title">Se, hvor tonen ligger.</h1>
<p class="intro">Følg tonehøjden, mens du spiller. Brug referencetonen til at høre forskellen, og øv dig i at finde den rene tone med HUNT.</p>
<div class="actions"><a class="primary" href="https://apps.apple.com/app/id1257573809">Hent i App Store <span aria-hidden="true">↗</span></a><a href="/saxjaxtuner/">Se tuneren i brug</a></div>
</div>
<figure><img src="/assets/images/app-313/tuner.jpg" alt="Saxjax Tuner viser tonehøjden som kurver på hver tonespor." fetchpriority="high"><figcaption>Fra Saxjax Tuner: Se, hvordan tonehøjden bevæger sig, mens du spiller.</figcaption></figure>
</section>
<nav class="more" aria-label="Mere fra Saxjax">
<a href="/saxjaxtuner/#drills-title"><strong>Øvelser og vejledning</strong><span>Se, hvad du kan øve, og hvordan øvelserne virker.</span></a>
<a href="/music"><strong>Musik</strong><span>Musik og projekter fra Jakob Skov Søndergård.</span></a>
<a href="/products"><strong>Produkter</strong><span>Se de øvrige værktøjer fra Saxjax.</span></a>
</nav>
<footer><a href="/about">Om Jakob</a><a href="mailto:dev@saxjax.dk">Support</a><a href="/privacy-policy.html">Privatlivspolitik</a></footer>
</main>`,
  styles: [`:host{display:block;color-scheme:dark}
.front{font:400 1rem/1.55 system-ui,sans-serif;background:radial-gradient(ellipse at 80% 6%,#102d50 0,transparent 58%),#0a0a18;color:#f0f0f5;padding:clamp(1.25rem,5vw,4.5rem);box-sizing:border-box}
.hero,.more,footer{max-width:76rem;margin-inline:auto}.hero{display:grid;align-items:center;gap:clamp(2rem,6vw,5rem)}
.label{font-size:.77rem;letter-spacing:.13em;color:#a6d9ff;font-weight:750;margin:0 0 .85rem}
h1{font-size:clamp(2.7rem,6vw,5.75rem);letter-spacing:-.065em;line-height:1;margin:0;color:#e3f2ff}
.intro{color:#d2dbee;font-size:clamp(1.05rem,2vw,1.3rem);max-width:38ch;margin:1.35rem 0}
.actions{display:flex;align-items:center;flex-wrap:wrap;gap:.8rem 1.15rem}
a{color:#b4dbff;text-underline-offset:.2em}a:focus-visible{outline:2px solid #fff;outline-offset:4px}
.primary{display:inline-flex;gap:.6em;align-items:center;background:#1262b5;border-radius:.65rem;color:white;padding:.75rem 1rem;font-weight:750;text-decoration:none}
figure{min-width:0;margin:0}img{display:block;width:100%;height:auto;border-radius:1rem;border:1px solid #39516f;box-sizing:border-box}
figcaption{font-size:.85rem;color:#c3d1e5;margin-top:.7rem}
.more{display:grid;gap:.9rem;margin-top:clamp(2.75rem,6vw,5rem)}.more a{display:grid;align-content:start;gap:.3rem;padding:1.1rem;background:#14142a;border:1px solid #39425d;border-radius:.8rem;text-decoration:none}.more a:hover strong{text-decoration:underline}.more span{color:#d2dbee}
footer{display:flex;flex-wrap:wrap;gap:.6rem 1.4rem;margin-top:2rem;font-size:.9rem}
@media(min-width:45rem){.hero{grid-template-columns:1fr 1.16fr}.more{grid-template-columns:repeat(3,minmax(0,1fr))}}
`],
})
export class FrontPageComponent {}
