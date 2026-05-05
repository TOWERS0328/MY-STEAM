// ─── /deals ────────────────────────────────────────────────────────────────

export interface Deal {
  dealID: string;
  storeID: string;
  gameID: string;
  salePrice: string;
  normalPrice: string;
  isOnSale: string;
  savings: string;
  metacriticScore: string;
  steamRatingText: string;
  steamRatingPercent: string;
  steamRatingCount: string;
  dealRating: string;
  title: string;
  thumb: string;
  internalName: string;
  metacriticLink: string | null;
  releaseDate: number;
  publisher: string;
  steamAppID: string | null;
  lastChange: number;
}

// ─── /stores ───────────────────────────────────────────────────────────────

export interface Store {
  storeID: string;
  storeName: string;
  isActive: number;
  images: StoreImages;
}

export interface StoreImages {
  banner: string;
  logo: string;
  icon: string;
}

// ─── /games ────────────────────────────────────────────────────────────────

export interface GameDetail {
  info: GameInfo;
  cheapestPriceEver: CheapestPrice;
  deals: GameDeal[];
}

export interface GameInfo {
  title: string;
  steamAppID: string | null;
}

export interface CheapestPrice {
  price: string;
  date: number;
}

export interface GameDeal {
  storeID: string;
  dealID: string;
  price: string;
  retailPrice: string;
  savings: string;
}

// ─── UI ViewModels ─────────────────────────────────────────────────────────

export interface DealViewModel {
  dealID: string;
  gameID: string;
  title: string;
  thumb: string;
  salePrice: string;
  normalPrice: string;
  savingsPercent: number;
  dealRating: number;
  metacriticScore: number;
  steamRatingText: string;
  storeID: string;
  storeName: string;
  storeLogoUrl: string;
  isFavorite: boolean;
}

export interface GameDealViewModel {
  storeID: string;
  dealID: string;
  storeName: string;
  storeLogoUrl: string;
  price: string;
  retailPrice: string;
  savings: number;
}
