import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

// Asegúrate de importar el modelo correcto de tu app
// import { GameDeal } from '../../models/game-deal.model';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
  standalone:false
})
export class CardComponent implements OnInit {
  @Input() game: any; // Reemplaza 'any' con tu modelo (ej. GameDeal)
  @Input() isFavorite: boolean = false;

  // Opcional: si necesitas emitir eventos al componente padre
  @Output() favoriteToggled = new EventEmitter<any>();
  @Output() cardClicked = new EventEmitter<any>();

  storeLogoUrl: string = '';

  constructor() {}

  ngOnInit() {
    // Si necesitas construir la URL del logo de la tienda:
    // this.storeLogoUrl = `https://www.cheapshark.com/img/stores/icons/${this.game.storeID}.png`;
  }

  // Método para abrir el modal de detalles
  openDetail() {
    this.cardClicked.emit(this.game);
  }

  // Método para alternar favorito
  toggleFavorite(event: Event) {
    // Previene que el clic en el botón abra también el modal de detalle
    event.stopPropagation();

    // Cambia el estado local
    this.isFavorite = !this.isFavorite;

    // Emite el evento para que el componente padre (o un servicio)
    // se encargue de guardar en Capacitor Preferences y actualizar el Widget
    this.favoriteToggled.emit({
      game: this.game,
      isFavorite: this.isFavorite
    });
  }
}
