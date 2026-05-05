import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonSearchbar } from "@ionic/angular/standalone";

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  standalone:false
})
export class InputComponent {
  // Permite personalizar el texto por defecto
  @Input() placeholder: string = 'Buscar juegos o tiendas...';

  // Emite el texto que el usuario va escribiendo
  @Output() searchChanged = new EventEmitter<string>();

  isFocused: boolean = false;

  constructor() {}

  // Se ejecuta cada vez que el usuario escribe algo
  onInput(event: any) {
    const searchTerm = event.target.value;
    this.searchChanged.emit(searchTerm);
  }

  // Se ejecuta cuando el usuario toca el buscador
  onFocus() {
    this.isFocused = true;
  }

  // Se ejecuta cuando el usuario hace clic fuera del buscador
  onBlur() {
    this.isFocused = false;
  }
}
