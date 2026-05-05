import { Component } from '@angular/core';
import { FavoritesService } from 'src/app/core/services/favorites'; // Verifica tu ruta
import { ModalController } from '@ionic/angular';
import { GameDetailComponent } from 'src/app/shared/components/game-detail/game-detail.component';

@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.page.html',
  styleUrls: ['./favorite.page.scss'],
  standalone: false
})
export class FavoritePage {
  favoriteGames: any[] = [];

  constructor(
    private favoritesService: FavoritesService,
    private modalCtrl: ModalController
  ) {}

  async ionViewWillEnter() {
    await this.loadFavorites();
  }

  async loadFavorites() {
    // 1. Llamamos al método en SINGULAR
    const fav = await this.favoritesService.getFavorite();

    // 2. Si hay un favorito, lo metemos en un arreglo. Si es null, lo dejamos vacío.
    this.favoriteGames = fav ? [fav] : [];
  }

  async removeFavorite(event: any) {
    const gameToRemove = event.game || event;

    // Lo eliminamos (como es un toggle, al enviarle el mismo lo borrará)
    await this.favoritesService.toggleFavorite(gameToRemove);

    // Recargamos la lista visualmente
    await this.loadFavorites();
  }

  async openGameDetail(event: any) {
    const modal = await this.modalCtrl.create({
      component: GameDetailComponent,
      componentProps: {
        game: event.game || event // Maneja si viene del componente o directo
      },
      cssClass: 'detail-modal',
      breakpoints: [0, 0.85, 1],
      initialBreakpoint: 0.85,
      handle: true
    });

    await modal.present();
  }
}
