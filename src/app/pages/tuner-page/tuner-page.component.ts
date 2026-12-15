import { animate, group, query, style, transition, trigger } from '@angular/animations'
import { Component, ElementRef, HostListener, computed, signal, viewChild } from '@angular/core'
import { routeTransition } from '../../animations/route-transition'
import { StageBackgroundComponent } from './stage-background/stage-background.component'
import { DRILLS, FEATURES, GALLERY, SHOTS, type Drill, type Feature, type Shot } from './tuner-catalog'

type Detail =
  | { kind: 'drill'; id: string; item: Drill }
  | { kind: 'feature'; id: string; item: Feature }
  | { kind: 'shot'; id: string; item: Shot; index: number }

const reducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Backdrop fades; panel scales up from the clicked card (transform-origin set in the template). */
const detailAnimation = trigger('detail', [
  transition(
    ':enter',
    [
      style({ opacity: 0 }),
      query('.detail__panel', style({ opacity: 0, transform: 'scale(0.6)' })),
      group([
        animate('{{ fade }}ms ease-out', style({ opacity: 1 })),
        query(
          '.detail__panel',
          animate('{{ grow }}ms cubic-bezier(0.2, 0.9, 0.3, 1.1)', style({ opacity: 1, transform: 'none' }))
        ),
      ]),
    ],
    { params: { fade: 200, grow: 280 } }
  ),
  transition(
    ':leave',
    [
      group([
        query('.detail__panel', animate('{{ fade }}ms ease-in', style({ opacity: 0, transform: 'scale(0.85)' }))),
        animate('{{ fade }}ms ease-in', style({ opacity: 0 })),
      ]),
    ],
    { params: { fade: 180 } }
  ),
])

@Component({
  selector: 'tuner-page',
  templateUrl: './tuner-page.component.html',
  styleUrl: './tuner-page.component.scss',
  imports: [StageBackgroundComponent],
  animations: [routeTransition, detailAnimation],
})
export class TunerPageComponent {
  readonly appStoreUrl = 'https://apps.apple.com/app/id1257573809'
  readonly drills = DRILLS
  readonly features = FEATURES
  readonly gallery = GALLERY
  readonly heroShot = SHOTS.tuner

  readonly detail = signal<Detail | null>(null)
  readonly origin = signal('50% 50%')
  readonly motion = computed(() => (reducedMotion() ? { fade: 0, grow: 0 } : { fade: 200, grow: 280 }))

  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton')
  private trigger: HTMLElement | null = null

  isOpen(id: string): boolean {
    return this.detail()?.id === id
  }

  openDrill(drill: Drill, event: Event): void {
    this.open({ kind: 'drill', id: drill.id, item: drill }, event)
  }

  openFeature(feature: Feature, event: Event): void {
    this.open({ kind: 'feature', id: feature.id, item: feature }, event)
  }

  openShot(index: number, event: Event): void {
    this.open({ kind: 'shot', id: `shot-${index}`, item: this.gallery[index], index }, event)
  }

  stepShot(delta: number): void {
    const d = this.detail()
    if (d?.kind !== 'shot') return
    const index = (d.index + delta + this.gallery.length) % this.gallery.length
    this.detail.set({ kind: 'shot', id: `shot-${index}`, item: this.gallery[index], index })
  }

  close(): void {
    if (!this.detail()) return
    this.detail.set(null)
    this.trigger?.focus()
    this.trigger = null
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (!this.detail()) return
    if (event.key === 'Tab') this.trapFocus(event)
    else if (event.key === 'Escape') this.close()
    else if (event.key === 'ArrowRight') this.stepShot(1)
    else if (event.key === 'ArrowLeft') this.stepShot(-1)
  }

  /** Keep Tab inside the open dialog. */
  private trapFocus(event: KeyboardEvent): void {
    const panel = this.closeButton()?.nativeElement.closest('.detail__panel')
    if (!panel) return
    const focusable = Array.from(panel.querySelectorAll<HTMLElement>('button, a[href]'))
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  private open(detail: Detail, event: Event): void {
    const el = event.currentTarget as HTMLElement
    this.trigger = el
    const r = el.getBoundingClientRect()
    // Panel is centred in the viewport; grow it out of the clicked element.
    const x = r.left + r.width / 2 - window.innerWidth / 2
    const y = r.top + r.height / 2 - window.innerHeight / 2
    this.origin.set(`calc(50% + ${Math.round(x)}px) calc(50% + ${Math.round(y)}px)`)
    this.detail.set(detail)
    setTimeout(() => this.closeButton()?.nativeElement.focus())
  }
}
