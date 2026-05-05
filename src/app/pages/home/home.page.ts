import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';
import { ModalController } from '@ionic/angular';

import { GameProvider } from '../../shared/services/game-provider';
import { Deal, Store, DealViewModel } from '../../shared/models/cheapshark.models';
import { environment } from '../../../environments/environment';
import { GameDetailComponent } from '../../shared/components/game-detail/game-detail.component';
import { FavoritesService } from 'src/app/core/services/favorites'; // Asegúrate que esta ruta sea correcta

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit, OnDestroy {

  searchQuery = '';
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  topDeals: DealViewModel[] = [];
  searchResults: DealViewModel[] = [];
  stores: Store[] = [];

  isLoadingTop = true;
  isLoadingSearch = false;
  hasSearched = false;

  constructor(
    private gameProvider: GameProvider,
    private modalCtrl: ModalController,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.loadStores();
    this.setupSearchDebounce();
  }

  ionViewWillEnter(): void {
    this.loadTopDeals();
    this.refreshFavoritesState();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadStores(): void {
    this.gameProvider.getStores().subscribe({
      next: (stores) => (this.stores = stores),
      error: (err) => console.error('[HomePage] loadStores error:', err),
    });
  }

  private loadTopDeals(): void {
    this.isLoadingTop = true;
    this.gameProvider
      .getTopDeals(environment.topDealsPageSize)
      .subscribe({
        next: async (deals) => {
          this.topDeals = this.mapDealsToViewModel(deals);
          await this.refreshFavoritesState();
          this.isLoadingTop = false;
        },
        error: (err) => {
          console.error('[HomePage] loadTopDeals error:', err);
          this.isLoadingTop = false;
        },
      });
  }

  // REFRESCAR ESTADOS (Adaptado para 1 solo favorito)
  private async refreshFavoritesState(): Promise<void> {
    const favorite = await this.favoritesService.getFavorite();
    const favoriteId = favorite ? favorite.gameID : null;

    const updateFav = (d: DealViewModel): DealViewModel => ({
      ...d,
      isFavorite: d.gameID === favoriteId, // Solo el juego que coincida será true
    });

    this.topDeals = this.topDeals.map(updateFav);
    this.searchResults = this.searchResults.map(updateFav);
  }

  private setupSearchDebounce(): void {
    this.searchSubject
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap((query) => {
          if (!query.trim()) {
            this.hasSearched = false;
            this.searchResults = [];
            this.isLoadingSearch = false;
            return [];
          }
          this.isLoadingSearch = true;
          this.hasSearched = true;
          return this.gameProvider.searchDeals(query);
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: async (deals) => {
          this.searchResults = this.mapDealsToViewModel(deals as Deal[]);
          await this.refreshFavoritesState();
          this.isLoadingSearch = false;
        },
        error: (err) => {
          console.error('[HomePage] search error:', err);
          this.isLoadingSearch = false;
        },
      });
  }

  onSearchFromComponent(query: string): void {
    this.searchQuery = query;
    if (query === '') {
      this.hasSearched = false;
      this.searchResults = [];
    }
    this.searchSubject.next(query);
  }

  // LÓGICA DEL TOGGLE (Adaptada para 1 solo favorito)
  async toggleFavorite(deal: DealViewModel): Promise<void> {
    // El servicio se encarga de guardar, reemplazar o borrar
    await this.favoritesService.toggleFavorite(deal);

    // Refrescamos TODA la lista. Esto es crucial porque si había
    // otro juego marcado como favorito, su corazón debe apagarse,
    // y el del juego actual debe encenderse.
    await this.refreshFavoritesState();
  }

  async openDetail(deal: DealViewModel): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: GameDetailComponent,
      componentProps: {
        game: deal
      },
      cssClass: 'detail-modal',
      breakpoints: [0, 0.85, 1],
      initialBreakpoint: 0.85,
      handle: true
    });

    await modal.present();
  }

  get isSearchActive(): boolean {
    return this.searchQuery.trim().length > 0;
  }

  get showEmptyState(): boolean {
    return this.hasSearched && !this.isLoadingSearch && this.searchResults.length === 0;
  }

  private mapDealsToViewModel(deals: Deal[]): DealViewModel[] {
    return deals.map((deal) => {
      const store = this.stores.find((s) => s.storeID === deal.storeID);
      return {
        dealID: deal.dealID,
        gameID: deal.gameID,
        title: deal.title,
        thumb: deal.thumb,
        salePrice: deal.salePrice,
        normalPrice: deal.normalPrice,
        savingsPercent: Math.round(parseFloat(deal.savings)),
        dealRating: parseFloat(deal.dealRating),
        metacriticScore: parseInt(deal.metacriticScore, 10),
        steamRatingText: deal.steamRatingText,
        storeID: deal.storeID,
        storeName: store?.storeName ?? 'Unknown',
        storeLogoUrl: store
          ? `https://www.cheapshark.com${store.images.logo}`
          : '',
        isFavorite: false,
      };
    });
  }

  trackByDealID(_: number, deal: DealViewModel): string {
    return deal.dealID;
  }
}
