export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  amenities: string[];
}

export interface Plan {
  id: string;
  hotelId: string;
  hotel: Hotel;
  name: string;
  description: string;
  roomType: string;
  originalPrice: number;
  price: number;
  isVoucher: boolean; // true = 前売券（NFT）, false = 通常予約
  validUntil?: string; // 前売券の有効期限
  maxGuests: number;
  meals: string;
  imageUrl: string;
}

export type VoucherStatus = "owned" | "listed" | "reserved" | "used";

export interface OwnedVoucher {
  id: string;
  tokenId: string;
  plan: Plan;
  purchasedAt: string;
  status: VoucherStatus;
  reservedDate?: string;
  listedPrice?: number;
}

export interface MarketplaceListing {
  id: string;
  voucher: OwnedVoucher;
  sellerName: string;
  askingPrice: number;
  originalPrice: number;
  lastTradePrice?: number;
  listedAt: string;
  priceHistory: { date: string; price: number }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  vouchers: OwnedVoucher[];
}
