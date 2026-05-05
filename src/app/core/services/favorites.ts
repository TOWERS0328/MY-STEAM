import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
// CORRECCIÓN: El módulo es @capacitor/core
import { registerPlugin } from '@capacitor/core';

// 1. Interfaz para el plugin Java
interface WidgetUpdatePlugin {
  updateWidget(): Promise<void>;
}

// 2. Registro del plugin
const WidgetUpdate = registerPlugin<WidgetUpdatePlugin>('WidgetUpdate');

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly FAVORITE_KEY = 'my_single_favorite_game';

  constructor() { }

  async getFavorite(): Promise<any | null> {
    const { value } = await Preferences.get({ key: this.FAVORITE_KEY });
    return value ? JSON.parse(value) : null;
  }

  async isFavorite(gameId: string): Promise<boolean> {
    const currentFavorite = await this.getFavorite();
    return currentFavorite !== null && currentFavorite.gameID === gameId;
  }

  async toggleFavorite(game: any): Promise<boolean> {
    const currentFavorite = await this.getFavorite();

    if (currentFavorite && currentFavorite.gameID === game.gameID) {
      await Preferences.remove({ key: this.FAVORITE_KEY });
      this.notifyWidgetUpdate();
      return false;
    } else {
      await Preferences.set({
        key: this.FAVORITE_KEY,
        value: JSON.stringify(game)
      });
      this.notifyWidgetUpdate();
      return true;
    }
  }

  private notifyWidgetUpdate() {
    console.log('Llamando al plugin nativo WidgetUpdate...');

    WidgetUpdate.updateWidget()
      .then(() => console.log('✅ Widget notificado con éxito'))
      // CORRECCIÓN: Agregado (err: any) para quitar el error de TypeScript
      .catch((err: any) => {
        console.warn('⚠️ No se pudo actualizar el widget:', err);
      });
  }
}
