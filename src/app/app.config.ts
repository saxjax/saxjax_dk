import { DOCUMENT } from '@angular/common'
import { ApplicationConfig, Injectable, inject } from '@angular/core'
import { DefaultTitleStrategy, RouterStateSnapshot, TitleStrategy, provideRouter } from '@angular/router'

import { routes } from './app.routes'
import { Meta, provideClientHydration } from '@angular/platform-browser'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { provideAnimations } from '@angular/platform-browser/animations'

@Injectable()
class MarketTitleStrategy extends DefaultTitleStrategy {
  private readonly document = inject(DOCUMENT)
  private readonly meta = inject(Meta)

  override updateTitle(snapshot: RouterStateSnapshot): void {
    super.updateTitle(snapshot)
    const { canonical, description } = snapshot.root.firstChild?.data ?? {}
    const current = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) {
      const link = current ?? this.document.createElement('link')
      link.rel = 'canonical'
      link.href = canonical
      if (!current) this.document.head.appendChild(link)
    } else {
      current?.remove()
    }
    if (description) this.meta.updateTag({ name: 'description', content: description })
    else this.meta.removeTag('name="description"')
  }
}

export const appConfig: ApplicationConfig = {
  providers: [{ provide: TitleStrategy, useClass: MarketTitleStrategy }, provideRouter(routes), provideClientHydration(), provideAnimationsAsync(), provideAnimations()],
}
