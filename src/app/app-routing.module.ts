import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./splash/splash.module').then(m => m.SplashPageModule)
  },
  {
    path: 'tabs',
    // Carga el módulo de Tabs, que a su vez cargará Home y Favorite por dentro
    loadChildren: () => import('./pages/tabs/tabs.module').then( m => m.TabsPageModule)
  }
  // BORRA o COMENTA las rutas directas de 'home' y 'favorite' aquí.
  // Ya no deben existir a este nivel principal.
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
