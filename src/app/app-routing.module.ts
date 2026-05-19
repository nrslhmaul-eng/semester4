import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'haid',
    loadChildren: () => import('./haid/haid.module').then( m => m.HaidPageModule)
  },
  {
    path: 'bada-sholat',
    loadChildren: () => import('./bada-sholat/bada-sholat.module').then( m => m.BadaSholatPageModule)
  },
  {
    path: 'rotibul-hadad',
    loadChildren: () => import('./rotibul-hadad/rotibul-hadad.module').then( m => m.RotibulHadadPageModule)
  },
  {
    path: 'wirdul-lathif',
    loadChildren: () => import('./wirdul-lathif/wirdul-lathif.module').then( m => m.WirdulLathifPageModule)
  },
  {
    path: 'tasbih',
    loadChildren: () => import('./tasbih/tasbih.module').then( m => m.TasbihPageModule)
  },
  {
    path: 'registrasi',
    loadChildren: () => import('./registrasi/registrasi.module').then( m => m.RegistrasiPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
