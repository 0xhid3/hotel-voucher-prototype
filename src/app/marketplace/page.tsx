"use client";

import ClientLayout from "@/components/layout/ClientLayout";
import { marketplaceListings } from "@/lib/mock-data";
import { useStore } from "@/store/useStore";
import { formatPrice } from "@/lib/utils";
import { MarketplaceListing } from "@/lib/types";
import {
  ShoppingBag,
  TrendingDown,
  TrendingUp,
  Clock,
  MapPin,
  Coffee,
  Users,
  X,
  Tag,
  Shield,
  ArrowRight,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Handshake,
  Activity,
  BarChart3,
} from "lucide-react";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ListingCard({
  listing,
  onClick,
}: {
  listing: MarketplaceListing;
  onClick: () => void;
}) {
  const priceDiff = listing.lastTradePrice
    ? listing.askingPrice - listing.lastTradePrice
    : 0;
  const isUp = priceDiff > 0;
  const discountFromOriginal = Math.round(
    ((listing.voucher.plan.originalPrice - listing.askingPrice) /
      listing.voucher.plan.originalPrice) *
      100
  );

  return (
    <div
      onClick={onClick}
      className="bg-white border border-navy-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
    >
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={listing.voucher.plan.imageUrl}
          alt={listing.voucher.plan.hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white font-bold text-sm">
            {listing.voucher.plan.hotel.name}
          </p>
          <p className="text-white/80 text-xs mt-0.5">
            {listing.voucher.plan.roomType}
          </p>
        </div>
        {discountFromOriginal > 0 && (
          <div className="absolute top-3 left-3">
            <span className="bg-accent-red text-white text-xs font-bold px-2 py-1 rounded-full">
              通常より{discountFromOriginal}%OFF
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-bold text-navy-900 text-sm mb-2 line-clamp-1">
          {listing.voucher.plan.name}
        </h3>

        <div className="flex items-center gap-2 text-xs text-navy-500 mb-3">
          <Coffee className="w-3.5 h-3.5" />
          <span>{listing.voucher.plan.meals}</span>
          <span className="text-navy-300">|</span>
          <Users className="w-3.5 h-3.5" />
          <span>{listing.voucher.plan.maxGuests}名</span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-xs text-navy-400">販売価格</p>
            <p className="text-xl font-bold text-navy-900">
              {formatPrice(listing.askingPrice)}
            </p>
          </div>
          {listing.lastTradePrice && (
            <div className="text-right">
              <p className="text-xs text-navy-400">直近取引価格</p>
              <div className="flex items-center gap-1">
                {isUp ? (
                  <TrendingUp className="w-3 h-3 text-accent-red" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-accent-green" />
                )}
                <span
                  className={`text-sm font-medium ${
                    isUp ? "text-accent-red" : "text-accent-green"
                  }`}
                >
                  {formatPrice(listing.lastTradePrice)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Mini chart */}
        <div className="h-12 mb-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={listing.priceHistory}>
              <Line
                type="monotone"
                dataKey="price"
                stroke="#627d98"
                strokeWidth={1.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-navy-400">
          <span>出品者: {listing.sellerName}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {listing.listedAt}
          </span>
        </div>
      </div>
    </div>
  );
}

function DetailModal({
  listing,
  onClose,
}: {
  listing: MarketplaceListing;
  onClose: () => void;
}) {
  const { showToast, purchaseVoucher } = useStore();
  const [showOfferInput, setShowOfferInput] = useState(false);
  const [offerPrice, setOfferPrice] = useState("");

  const discountFromOriginal = Math.round(
    ((listing.voucher.plan.originalPrice - listing.askingPrice) /
      listing.voucher.plan.originalPrice) *
      100
  );

  const handlePurchase = () => {
    purchaseVoucher(listing.voucher.plan);
    showToast("前売券を購入しました！マイページで確認できます。", "success");
    onClose();
  };

  const handleOffer = () => {
    showToast(
      `${formatPrice(parseInt(offerPrice))}で買取オファーを送信しました。`,
      "success"
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-slide-up my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-navy-100">
          <h3 className="font-bold text-navy-900 text-lg">前売券の詳細</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-navy-50 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5 text-navy-400" />
          </button>
        </div>

        <div className="p-5">
          {/* Hotel info */}
          <div className="flex gap-4 mb-6">
            <div className="w-32 h-24 rounded-lg overflow-hidden shrink-0">
              <img
                src={listing.voucher.plan.imageUrl}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-navy-900 mb-1">
                {listing.voucher.plan.hotel.name}
              </h4>
              <p className="text-sm text-navy-500 mb-2">
                {listing.voucher.plan.name}
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-navy-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {listing.voucher.plan.hotel.location}
                </span>
                <span className="flex items-center gap-1">
                  <Coffee className="w-3 h-3" />
                  {listing.voucher.plan.meals}
                </span>
              </div>
            </div>
          </div>

          {/* Price info */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-navy-50 rounded-lg p-3 text-center">
              <p className="text-xs text-navy-500 mb-1">販売価格</p>
              <p className="text-lg font-bold text-navy-900">
                {formatPrice(listing.askingPrice)}
              </p>
            </div>
            <div className="bg-navy-50 rounded-lg p-3 text-center">
              <p className="text-xs text-navy-500 mb-1">通常予約価格</p>
              <p className="text-lg font-bold text-navy-400 line-through">
                {formatPrice(listing.voucher.plan.originalPrice)}
              </p>
            </div>
            <div className="bg-accent-red/5 rounded-lg p-3 text-center border border-accent-red/10">
              <p className="text-xs text-accent-red mb-1">お得率</p>
              <p className="text-lg font-bold text-accent-red">
                {discountFromOriginal}%OFF
              </p>
            </div>
          </div>

          {/* Price chart */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-4 h-4 text-navy-600" />
              <h4 className="font-medium text-navy-900 text-sm">価格推移</h4>
            </div>
            <div className="h-48 bg-navy-50 rounded-lg p-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={listing.priceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "#627d98" }}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#627d98" }}
                    tickFormatter={(v) => `¥${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(value) => [formatPrice(value as number), "価格"]}
                    labelStyle={{ color: "#102a43" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#102a43"
                    strokeWidth={2}
                    dot={{ fill: "#102a43", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Voucher details */}
          <div className="bg-navy-50 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-navy-400">券番号</p>
                <p className="font-mono text-navy-700">
                  {listing.voucher.tokenId}
                </p>
              </div>
              <div>
                <p className="text-xs text-navy-400">有効期限</p>
                <p className="text-navy-700">
                  {listing.voucher.plan.validUntil}
                </p>
              </div>
              <div>
                <p className="text-xs text-navy-400">出品者</p>
                <p className="text-navy-700">{listing.sellerName}</p>
              </div>
              <div>
                <p className="text-xs text-navy-400">出品日</p>
                <p className="text-navy-700">{listing.listedAt}</p>
              </div>
            </div>
          </div>

          {/* Safety note */}
          <div className="bg-accent-green/5 border border-accent-green/20 rounded-lg p-3 mb-6">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-accent-green mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-accent-green">
                  安心のエスクロー取引
                </p>
                <p className="text-xs text-navy-600 mt-0.5">
                  お支払いは当サイトが仲介し、前売券の移転が完了するまで売主に代金は支払われません。
                </p>
              </div>
            </div>
          </div>

          {/* Offer input */}
          {showOfferInput && (
            <div className="bg-navy-50 rounded-lg p-4 mb-4 animate-fade-in">
              <label className="block text-sm font-medium text-navy-700 mb-2">
                買取オファー価格
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400 text-sm">
                    ¥
                  </span>
                  <input
                    type="number"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    placeholder="20000"
                    className="w-full border border-navy-200 rounded-lg py-2.5 pl-8 pr-4 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-300"
                  />
                </div>
                <button
                  onClick={handleOffer}
                  disabled={!offerPrice}
                  className="bg-navy-700 hover:bg-navy-600 disabled:bg-navy-300 text-white font-medium py-2.5 px-4 rounded-lg text-sm transition-colors cursor-pointer"
                >
                  送信
                </button>
              </div>
              <p className="text-xs text-navy-400 mt-2">
                売主がオファーを承認すると取引が成立します。
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={handlePurchase}
              className="flex-1 bg-navy-900 hover:bg-navy-800 text-white font-medium py-3.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {formatPrice(listing.askingPrice)}で購入する
            </button>
            <button
              onClick={() => setShowOfferInput(!showOfferInput)}
              className="flex-1 bg-white border border-navy-200 hover:bg-navy-50 text-navy-700 font-medium py-3.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Handshake className="w-4 h-4" />
              買取オファーを出す
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarketplacePage() {
  const [selectedListing, setSelectedListing] =
    useState<MarketplaceListing | null>(null);
  const [sortBy, setSortBy] = useState("newest");
  const [filterHotel, setFilterHotel] = useState("all");

  const filteredListings = marketplaceListings
    .filter((l) => {
      if (filterHotel === "all") return true;
      return l.voucher.plan.hotelId === filterHotel;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.askingPrice - b.askingPrice;
      if (sortBy === "price-high") return b.askingPrice - a.askingPrice;
      return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
    });

  // Stats
  const avgPrice =
    marketplaceListings.reduce((sum, l) => sum + l.askingPrice, 0) /
    marketplaceListings.length;
  const lowestPrice = Math.min(...marketplaceListings.map((l) => l.askingPrice));

  return (
    <ClientLayout>
      {/* Header */}
      <section className="bg-gradient-to-r from-navy-900 to-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="text-2xl font-bold mb-1">マーケットプレイス</h1>
          <p className="text-navy-300 text-sm">
            他のユーザーが出品した前売券を購入できます
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Market Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white border border-navy-100 rounded-xl p-4">
            <div className="flex items-center gap-2 text-navy-500 mb-2">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-medium">出品数</span>
            </div>
            <p className="text-2xl font-bold text-navy-900">
              {marketplaceListings.length}
              <span className="text-sm font-normal text-navy-400 ml-1">件</span>
            </p>
          </div>
          <div className="bg-white border border-navy-100 rounded-xl p-4">
            <div className="flex items-center gap-2 text-navy-500 mb-2">
              <BarChart3 className="w-4 h-4" />
              <span className="text-xs font-medium">平均価格</span>
            </div>
            <p className="text-2xl font-bold text-navy-900">
              {formatPrice(Math.round(avgPrice))}
            </p>
          </div>
          <div className="bg-white border border-navy-100 rounded-xl p-4">
            <div className="flex items-center gap-2 text-navy-500 mb-2">
              <TrendingDown className="w-4 h-4" />
              <span className="text-xs font-medium">最安値</span>
            </div>
            <p className="text-2xl font-bold text-accent-green">
              {formatPrice(lowestPrice)}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <p className="text-sm text-navy-500">
            {filteredListings.length}件の出品があります
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <select
                value={filterHotel}
                onChange={(e) => setFilterHotel(e.target.value)}
                className="appearance-none bg-white border border-navy-200 rounded-lg px-4 py-2 pr-8 text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-300"
              >
                <option value="all">全てのホテル</option>
                <option value="hotel-1">STAY PREMIUM 銀座</option>
                <option value="hotel-2">STAY PREMIUM 新宿</option>
                <option value="hotel-3">STAY PREMIUM 京都</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400 pointer-events-none" />
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-navy-200 rounded-lg px-4 py-2 pr-8 text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-300"
              >
                <option value="newest">新着順</option>
                <option value="price-low">価格が安い順</option>
                <option value="price-high">価格が高い順</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onClick={() => setSelectedListing(listing)}
            />
          ))}
        </div>

        {filteredListings.length === 0 && (
          <div className="text-center py-16">
            <ShoppingBag className="w-12 h-12 text-navy-300 mx-auto mb-4" />
            <p className="text-navy-500 font-medium">
              現在出品されている前売券はありません
            </p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedListing && (
        <DetailModal
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
        />
      )}
    </ClientLayout>
  );
}
