import { Routes } from '@angular/router'
import { FrontPageComponent } from './pages/front-page/front-page.component'
import { MainPageComponent } from './pages/main-page/main-page.component'
import { MusicPageComponent } from './pages/music-page/music-page.component'
import { NotioPageComponent } from './pages/notio-page/notio-page.component'
import { NoviaPageComponent } from './pages/novia-page/novia-page.component'
import { PrivacyPolicyPageComponent } from './pages/privacy-policy-page/privacy-policy-page.component'
import { ProductsPageComponent } from './pages/products-page/products-page.component'
import { TunerPageComponent } from './pages/tuner-page/tuner-page.component'

export const routes: Routes = [
  {
    path: '', component: FrontPageComponent, title: 'Saxjax | Apps til musik og øvning',
    data: { canonical: 'https://saxjax.dk/', description: 'Saxjax bygger apps til musik og øvning. Se Saxjax Tuner til saxofon og andre blæsere, og læs om Swingtime, der er på vej.' },
  },
  {
    path: 'saxjaxtuner', component: TunerPageComponent, title: 'Saxjax Tuner | Saxophone Tuner & Intonation Practice',
    data: { canonical: 'https://saxjax.dk/saxjaxtuner/', description: 'Chromatic tuner and intonation practice for saxophone and other wind instruments. See live pitch traces and practice with reference tones.' },
  },
  { path: 'about', component: MainPageComponent },
  { path: 'music', component: MusicPageComponent },
  { path: 'products', component: ProductsPageComponent },
  { path: 'privacy-policy', component: PrivacyPolicyPageComponent },
  { path: 'notio', component: NotioPageComponent },
  { path: 'novia', component: NoviaPageComponent },
]
