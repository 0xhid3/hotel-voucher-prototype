"use client";

import ClientLayout from "@/components/layout/ClientLayout";
import { useStore } from "@/store/useStore";
import { formatPrice } from "@/lib/utils";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Coffee,
  Users,
  Ticket,
  CheckCircle,
  Shield,
  Clock,
  CreditCard,
  ArrowLeft,
} from "lucide-react";
import { useState, useEffect, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function BookingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const voucherId = searchParams.get("voucherId");
  const { user, reserveVoucher, showToast } = useStore();

  const voucher = user.vouchers.find((v) => v.id === voucherId);

  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 3, 1)); // April 2026
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [step, setStep] = useState<"calendar" | "confirm" | "complete">("calendar");
  const [guestCount, setGuestCount] = useState(1);

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startPadding = firstDay.getDay();

    const days: (Date | null)[] = [];
    for (let i = 0; i < startPadding; i++) days.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push(new Date(year, month, d));
    }
    return days;
  }, [currentMonth]);

  const today = new Date();

  // Mock availability (some dates are unavailable)
  const unavailableDates = [5, 6, 12, 13, 19, 20, 26, 27];
  const isAvailable = (date: Date) => {
    if (date < today) return false;
    return !unavailableDates.includes(date.getDate());
  };

  const formatDateJP = (date: Date) => {
    const days = ["日", "月", "火", "水", "木", "金", "土"];
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日（${days[date.getDay()]}）`;
  };

  const handleConfirm = () => {
    if (!voucher || !selectedDate) return;
    const dateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;
    reserveVoucher(voucher.id, dateStr);
    setStep("complete");
    showToast("宿泊予約が完了しました！", "success");
  };

  if (!voucher) {
    return (
      <ClientLayout>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
          <Ticket className="w-12 h-12 text-navy-300 mx-auto mb-4" />
          <p className="text-navy-500 font-medium mb-4">
            前売券が見つかりませんでした
          </p>
          <button
            onClick={() => router.push("/mypage")}
            className="inline-flex items-center gap-2 bg-navy-900 text-white py-2.5 px-5 rounded-lg text-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            マイページに戻る
          </button>
        </div>
      </ClientLayout>
    );
  }

  return (
    <ClientLayout>
      {/* Header */}
      <section className="bg-gradient-to-r from-navy-900 to-navy-800 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          <button
            onClick={() => router.push("/mypage")}
            className="flex items-center gap-1 text-navy-300 hover:text-white text-sm mb-3 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            マイページに戻る
          </button>
          <h1 className="text-2xl font-bold">宿泊申請</h1>
          <p className="text-navy-300 text-sm mt-1">
            前売券を使って宿泊日を確定します
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {["日付選択", "予約確認", "完了"].map((label, i) => {
            const stepIndex =
              step === "calendar" ? 0 : step === "confirm" ? 1 : 2;
            return (
              <div key={label} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    i <= stepIndex
                      ? "bg-navy-900 text-white"
                      : "bg-navy-100 text-navy-400"
                  }`}
                >
                  {i < stepIndex ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  className={`text-xs font-medium ${
                    i <= stepIndex ? "text-navy-900" : "text-navy-400"
                  }`}
                >
                  {label}
                </span>
                {i < 2 && (
                  <div
                    className={`w-8 h-0.5 ${
                      i < stepIndex ? "bg-navy-900" : "bg-navy-200"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Voucher info card */}
        <div className="bg-white border border-navy-100 rounded-xl p-4 mb-6">
          <div className="flex gap-4">
            <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
              <img
                src={voucher.plan.imageUrl}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Ticket className="w-4 h-4 text-navy-500" />
                <span className="text-xs text-navy-400 font-mono">
                  {voucher.tokenId}
                </span>
              </div>
              <h3 className="font-bold text-navy-900 text-sm">
                {voucher.plan.hotel.name}
              </h3>
              <p className="text-xs text-navy-500 mt-0.5">
                {voucher.plan.name}
              </p>
              <div className="flex gap-3 mt-2 text-xs text-navy-500">
                <span className="flex items-center gap-1">
                  <Coffee className="w-3 h-3" />
                  {voucher.plan.meals}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {voucher.plan.maxGuests}名まで
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Step 1: Calendar */}
        {step === "calendar" && (
          <div className="animate-fade-in">
            <div className="bg-white border border-navy-100 rounded-xl p-6 mb-6">
              <h2 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                チェックイン日を選択
              </h2>

              {/* Month navigation */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() =>
                    setCurrentMonth(
                      new Date(
                        currentMonth.getFullYear(),
                        currentMonth.getMonth() - 1,
                        1
                      )
                    )
                  }
                  className="p-2 hover:bg-navy-50 rounded-lg cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 text-navy-600" />
                </button>
                <h3 className="font-bold text-navy-900">
                  {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月
                </h3>
                <button
                  onClick={() =>
                    setCurrentMonth(
                      new Date(
                        currentMonth.getFullYear(),
                        currentMonth.getMonth() + 1,
                        1
                      )
                    )
                  }
                  className="p-2 hover:bg-navy-50 rounded-lg cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 text-navy-600" />
                </button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {["日", "月", "火", "水", "木", "金", "土"].map((d, i) => (
                  <div
                    key={d}
                    className={`text-center text-xs font-medium py-2 ${
                      i === 0
                        ? "text-accent-red"
                        : i === 6
                        ? "text-accent-blue"
                        : "text-navy-500"
                    }`}
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((date, i) => {
                  if (!date) {
                    return <div key={`empty-${i}`} className="h-10" />;
                  }
                  const available = isAvailable(date);
                  const isSelected =
                    selectedDate &&
                    date.toDateString() === selectedDate.toDateString();
                  const dayOfWeek = date.getDay();

                  return (
                    <button
                      key={date.toISOString()}
                      onClick={() => available && setSelectedDate(date)}
                      disabled={!available}
                      className={`h-10 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                        isSelected
                          ? "bg-navy-900 text-white shadow-md"
                          : available
                          ? `hover:bg-navy-100 ${
                              dayOfWeek === 0
                                ? "text-accent-red"
                                : dayOfWeek === 6
                                ? "text-accent-blue"
                                : "text-navy-700"
                            }`
                          : "text-navy-300 bg-navy-50 cursor-not-allowed line-through"
                      }`}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 mt-4 text-xs text-navy-400">
                <span className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-navy-50 rounded border border-navy-200" />
                  満室
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-navy-900 rounded" />
                  選択中
                </span>
              </div>
            </div>

            {/* Guest count */}
            <div className="bg-white border border-navy-100 rounded-xl p-6 mb-6">
              <h2 className="font-bold text-navy-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                宿泊人数
              </h2>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                  className="w-10 h-10 border border-navy-200 rounded-lg flex items-center justify-center text-navy-600 hover:bg-navy-50 cursor-pointer"
                >
                  -
                </button>
                <span className="text-xl font-bold text-navy-900 w-8 text-center">
                  {guestCount}
                </span>
                <button
                  onClick={() =>
                    setGuestCount(
                      Math.min(voucher.plan.maxGuests, guestCount + 1)
                    )
                  }
                  className="w-10 h-10 border border-navy-200 rounded-lg flex items-center justify-center text-navy-600 hover:bg-navy-50 cursor-pointer"
                >
                  +
                </button>
                <span className="text-sm text-navy-400">
                  （最大{voucher.plan.maxGuests}名）
                </span>
              </div>
            </div>

            <button
              onClick={() => selectedDate && setStep("confirm")}
              disabled={!selectedDate}
              className="w-full bg-navy-900 hover:bg-navy-800 disabled:bg-navy-300 text-white font-medium py-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              予約内容を確認する
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Confirmation */}
        {step === "confirm" && selectedDate && (
          <div className="animate-fade-in">
            <div className="bg-white border border-navy-100 rounded-xl overflow-hidden mb-6">
              <div className="bg-navy-50 px-6 py-4 border-b border-navy-100">
                <h2 className="font-bold text-navy-900 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  予約内容の確認
                </h2>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between py-3 border-b border-navy-50">
                  <span className="text-sm text-navy-500">ホテル</span>
                  <span className="text-sm font-medium text-navy-900">
                    {voucher.plan.hotel.name}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-navy-50">
                  <span className="text-sm text-navy-500">プラン</span>
                  <span className="text-sm font-medium text-navy-900">
                    {voucher.plan.name}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-navy-50">
                  <span className="text-sm text-navy-500">チェックイン</span>
                  <span className="text-sm font-bold text-navy-900">
                    {formatDateJP(selectedDate)}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-navy-50">
                  <span className="text-sm text-navy-500">チェックアウト</span>
                  <span className="text-sm font-medium text-navy-900">
                    {formatDateJP(
                      new Date(selectedDate.getTime() + 86400000)
                    )}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-navy-50">
                  <span className="text-sm text-navy-500">宿泊人数</span>
                  <span className="text-sm font-medium text-navy-900">
                    {guestCount}名
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-navy-50">
                  <span className="text-sm text-navy-500">部屋タイプ</span>
                  <span className="text-sm font-medium text-navy-900">
                    {voucher.plan.roomType}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-navy-50">
                  <span className="text-sm text-navy-500">食事</span>
                  <span className="text-sm font-medium text-navy-900">
                    {voucher.plan.meals}
                  </span>
                </div>
              </div>

              {/* Payment section */}
              <div className="bg-accent-green/5 border-t border-accent-green/20 px-6 py-5">
                <h3 className="font-bold text-navy-900 mb-3 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  お支払い
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-navy-500">宿泊料金</span>
                    <span className="text-navy-700">
                      {formatPrice(voucher.plan.originalPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-accent-green font-medium flex items-center gap-1">
                      <Ticket className="w-3.5 h-3.5" />
                      前売券適用（{voucher.tokenId}）
                    </span>
                    <span className="text-accent-green font-medium">
                      -{formatPrice(voucher.plan.originalPrice)}
                    </span>
                  </div>
                  <div className="border-t border-navy-200 pt-3 mt-3">
                    <div className="flex justify-between">
                      <span className="font-bold text-navy-900">
                        お支払い合計
                      </span>
                      <span className="text-2xl font-bold text-accent-green">
                        ¥0
                      </span>
                    </div>
                    <p className="text-xs text-navy-400 mt-1 text-right">
                      前売券でお支払い済みのため、追加料金はありません
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-accent-blue/5 border border-accent-blue/20 rounded-lg p-3 mb-6">
              <div className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-accent-blue mt-0.5 shrink-0" />
                <p className="text-xs text-navy-600">
                  宿泊申請後は前売券の出品・売却ができなくなります。日程変更が必要な場合は、一度申請をキャンセルしてから再度お申し込みください。
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep("calendar")}
                className="flex-1 bg-white border border-navy-200 hover:bg-navy-50 text-navy-700 font-medium py-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                日付を変更する
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 bg-navy-900 hover:bg-navy-800 text-white font-medium py-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                宿泊を確定する
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Complete */}
        {step === "complete" && selectedDate && (
          <div className="animate-fade-in text-center py-8">
            <div className="w-20 h-20 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-accent-green" />
            </div>
            <h2 className="text-2xl font-bold text-navy-900 mb-2">
              宿泊予約が完了しました！
            </h2>
            <p className="text-navy-500 mb-8">
              {formatDateJP(selectedDate)}のご宿泊が確定しました。
              <br />
              当日はフロントにてお名前をお伝えください。
            </p>

            <div className="bg-white border border-navy-100 rounded-xl p-6 mb-8 text-left max-w-md mx-auto">
              <h3 className="font-bold text-navy-900 mb-3 text-sm">予約情報</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-navy-500">予約番号</span>
                  <span className="font-mono text-navy-700">
                    RSV-{Date.now().toString().slice(-8)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">ホテル</span>
                  <span className="text-navy-700">
                    {voucher.plan.hotel.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">チェックイン</span>
                  <span className="font-bold text-navy-900">
                    {formatDateJP(selectedDate)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">お支払い</span>
                  <span className="font-bold text-accent-green">¥0（前売券適用）</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => router.push("/mypage")}
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-medium py-3 px-6 rounded-lg text-sm transition-colors cursor-pointer"
            >
              マイページに戻る
            </button>
          </div>
        )}
      </div>
    </ClientLayout>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <ClientLayout>
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <p className="text-navy-500">読み込み中...</p>
          </div>
        </ClientLayout>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
