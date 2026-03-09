"use client";

import ClientLayout from "@/components/layout/ClientLayout";
import { plans, hotels } from "@/lib/mock-data";
import { useStore } from "@/store/useStore";
import { formatPrice } from "@/lib/utils";
import { Plan } from "@/lib/types";
import {
  Search,
  Users,
  Coffee,
  Calendar,
  Tag,
  Shield,
  ChevronDown,
  BadgePercent,
  Repeat,
  Clock,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

function PlanCard({ plan }: { plan: Plan }) {
  const { purchaseVoucher, showToast } = useStore();
  const router = useRouter();

  const discount = plan.isVoucher
    ? Math.round(((plan.originalPrice - plan.price) / plan.originalPrice) * 100)
    : 0;

  const handlePurchase = () => {
    if (plan.isVoucher) {
      purchaseVoucher(plan);
      showToast("前売券を購入しました！マイページで確認できます。", "success");
      setTimeout(() => router.push("/purchase-complete"), 500);
    }
  };

  return (
    <div
      className={`bg-white rounded-xl border transition-all duration-300 hover:shadow-lg ${
        plan.isVoucher
          ? "border-gold-400 ring-1 ring-gold-200 relative"
          : "border-navy-100"
      }`}
    >
      {plan.isVoucher && (
        <div className="absolute -top-3 left-4 z-10">
          <span className="inline-flex items-center gap-1 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            <Tag className="w-3 h-3" />
            {discount}%OFF 前売券
          </span>
        </div>
      )}

      <div className="p-5">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Image */}
          <div className="sm:w-48 h-36 sm:h-auto rounded-lg overflow-hidden bg-navy-100 shrink-0">
            <img
              src={plan.imageUrl}
              alt={plan.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold text-navy-900 mb-1">
              {plan.name}
            </h3>
            <p className="text-sm text-navy-500 mb-3 line-clamp-2">
              {plan.description}
            </p>

            <div className="flex flex-wrap gap-3 text-xs text-navy-500 mb-3">
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                {plan.maxGuests}名まで
              </span>
              <span className="flex items-center gap-1">
                <Coffee className="w-3.5 h-3.5" />
                {plan.meals}
              </span>
              <span className="flex items-center gap-1 bg-navy-50 px-2 py-0.5 rounded">
                {plan.roomType}
              </span>
            </div>

            {plan.isVoucher && (
              <div className="bg-gold-50 border border-gold-200 rounded-lg p-3 mb-3">
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-gold-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-gold-800">
                      日付指定なしの前売券
                    </p>
                    <p className="text-xs text-gold-700 mt-0.5">
                      キャンセル不可ですが、行けなくなった場合は
                      <span className="font-bold">マーケットプレイスで売却</span>
                      できます。有効期限: {plan.validUntil}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Price & Action */}
          <div className="sm:w-52 shrink-0 flex flex-col items-end justify-between sm:border-l sm:border-navy-100 sm:pl-4">
            <div className="text-right w-full">
              {plan.isVoucher && (
                <p className="text-xs text-navy-400 line-through">
                  通常 {formatPrice(plan.originalPrice)}
                </p>
              )}
              <p
                className={`text-2xl font-bold ${
                  plan.isVoucher ? "text-accent-red" : "text-navy-900"
                }`}
              >
                {formatPrice(plan.price)}
              </p>
              <p className="text-xs text-navy-400">
                {plan.isVoucher ? "/ 1泊分" : "/ 1泊（税込）"}
              </p>
            </div>

            <div className="w-full mt-3">
              {plan.isVoucher ? (
                <button
                  onClick={handlePurchase}
                  className="w-full bg-navy-900 hover:bg-navy-800 text-white font-medium py-3 px-4 rounded-lg text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer"
                >
                  <Tag className="w-4 h-4" />
                  前売券を購入する
                </button>
              ) : (
                <button className="w-full bg-white border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white font-medium py-3 px-4 rounded-lg text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer">
                  <Calendar className="w-4 h-4" />
                  日付を選んで予約
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  const [selectedHotel, setSelectedHotel] = useState<string>("all");
  const [showVoucherOnly, setShowVoucherOnly] = useState(false);

  const filteredPlans = plans.filter((plan) => {
    if (selectedHotel !== "all" && plan.hotelId !== selectedHotel) return false;
    if (showVoucherOnly && !plan.isVoucher) return false;
    return true;
  });

  return (
    <ClientLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
              日付を決めずに、
              <br />
              <span className="text-gold-400">おトクに</span>ホテルを確保。
            </h1>
            <p className="text-navy-300 text-base sm:text-lg leading-relaxed mb-6">
              前売券なら通常価格より最大34%OFF。
              <br />
              予定が変わっても、マーケットプレイスで売却できるから安心です。
            </p>
          </div>

          {/* Feature badges */}
          <div className="flex flex-wrap gap-3 mt-6">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
              <BadgePercent className="w-4 h-4 text-gold-400" />
              <span>最大34%OFF</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
              <Repeat className="w-4 h-4 text-gold-400" />
              <span>行けなくなったら売却可能</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
              <Clock className="w-4 h-4 text-gold-400" />
              <span>有効期限1年間</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-50 border-b border-navy-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <h2 className="text-center text-sm font-bold text-navy-600 mb-6 tracking-wider uppercase">
            前売券のご利用の流れ
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
              <div className="w-10 h-10 bg-navy-900 text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                1
              </div>
              <div>
                <p className="font-medium text-navy-900 text-sm">前売券を購入</p>
                <p className="text-xs text-navy-500 mt-0.5">
                  日付指定なし・割安価格で購入
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
              <div className="w-10 h-10 bg-navy-900 text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                2
              </div>
              <div>
                <p className="font-medium text-navy-900 text-sm">
                  宿泊日を決めて申請
                </p>
                <p className="text-xs text-navy-500 mt-0.5">
                  マイページからカレンダーで日付選択
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm">
              <div className="w-10 h-10 bg-navy-900 text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                3
              </div>
              <div>
                <p className="font-medium text-navy-900 text-sm">
                  行けない場合は売却
                </p>
                <p className="text-xs text-navy-500 mt-0.5">
                  マーケットプレイスで他の方に譲渡
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-navy-900">宿泊プラン一覧</h2>
            <p className="text-sm text-navy-500 mt-1">
              {filteredPlans.length}件のプランが見つかりました
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Hotel filter */}
            <div className="relative">
              <select
                value={selectedHotel}
                onChange={(e) => setSelectedHotel(e.target.value)}
                className="appearance-none bg-white border border-navy-200 rounded-lg px-4 py-2 pr-8 text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-300"
              >
                <option value="all">全てのホテル</option>
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400 pointer-events-none" />
            </div>

            {/* Voucher only toggle */}
            <button
              onClick={() => setShowVoucherOnly(!showVoucherOnly)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                showVoucherOnly
                  ? "bg-gold-50 border-gold-400 text-gold-700"
                  : "bg-white border-navy-200 text-navy-600 hover:border-navy-300"
              }`}
            >
              <Tag className="w-4 h-4" />
              前売券のみ表示
            </button>
          </div>
        </div>

        {/* Plan List */}
        <div className="space-y-4">
          {filteredPlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        {filteredPlans.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-navy-300 mx-auto mb-4" />
            <p className="text-navy-500 font-medium">
              条件に一致するプランが見つかりませんでした
            </p>
            <p className="text-sm text-navy-400 mt-1">
              フィルターを変更してお試しください
            </p>
          </div>
        )}
      </section>
    </ClientLayout>
  );
}
