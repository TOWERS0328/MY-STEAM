import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { HttpService } from '../../core/services/http';
import { Deal, Store, GameDetail } from '../models/cheapshark.models';

@Injectable({
  providedIn: 'root'
})
export class GameProvider {

  constructor(private http: HttpService) {}

  /**
   * GET /stores
   * Retorna el listado completo de tiendas con sus logos e IDs.
   * Se usa para cruzar storeID → storeName + storeLogoUrl en las cards.
   */
  getStores(): Observable<Store[]> {
    return this.http.get<Store[]>('/stores');
  }

  /**
   * GET /deals?pageSize=N
   * Top N deals ordenados por Deal Rating (default de CheapShark).
   * Se usa en el carrusel horizontal de la Home.
   */
  getTopDeals(pageSize: number): Observable<Deal[]> {
    return this.http.get<Deal[]>('/deals', { pageSize });
  }

  /**
   * GET /deals?title={query}
   * Búsqueda de deals por título de juego.
   * Se usa en el grid de resultados de la Home.
   */
  searchDeals(query: string): Observable<Deal[]> {
    return this.http.get<Deal[]>('/deals', { title: query });
  }

  /**
   * GET /games?id={gameID}
   * Detalle completo de un juego: info, cheapestPriceEver y
   * array de deals en todas las tiendas disponibles.
   * Se usa en la vista Favorite y en el widget nativo de Android.
   */
  getGameDetail(gameID: string): Observable<GameDetail> {
    return this.http.get<GameDetail>('/games', { id: gameID });
  }
}
