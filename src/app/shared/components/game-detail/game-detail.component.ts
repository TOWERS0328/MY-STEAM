import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-game-detail',
  templateUrl: './game-detail.component.html',
  styleUrls: ['./game-detail.component.scss'],
  standalone: false
})
export class GameDetailComponent {
  // Los datos del juego se inyectarán automáticamente aquí al abrir el modal
  @Input() game: any;

  constructor(private modalCtrl: ModalController) {}

  closeModal() {
    this.modalCtrl.dismiss();
  }

  openDealUrl() {
    // La API de CheapShark usa este formato para redirigir a la oferta
    if (this.game?.dealID) {
      const url = `https://www.cheapshark.com/redirect?dealID=${this.game.dealID}`;
      window.open(url, '_blank');
    }
  }
}
