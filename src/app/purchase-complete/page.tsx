"use client";

import ClientLayout from "@/components/layout/ClientLayout";
import { useStore } from "@/store/useStore";
import { CheckCircle, ArrowRight, Ticket, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function PurchaseCompletePage() {
  const user = useStore((s) => s.user);
  const latestVoucher = user.vouchers[user.vouchers.length - 1];

  return (
    <ClientLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center animate-fade-in">
          <div className="w-20 h-20 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-accent-green" />
          </div>

          <h1 className="text-2xl font-bold text-navy-900 mb-2">
            前売券の購入が完了しました！
          </h1>
          <p className="text-navy-500 mb-8">
            マイページから宿泊申請やマーケットプレイスへの出品ができます。
          </p>

          {latestVoucher && (
            <div className="bg-white border border-navy-200 rounded-xl p-6 mb-8 text-left">
              <div className="flex items-center gap-3 mb-4">
                <Ticket className="w-5 h-5 text-navy-600" />
                <h3 className="font-bold text-navy-900">購入した前売券</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-navy-500">券番号</span>
                  <span className="font-mono text-navy-700">
                    {latestVoucher.tokenId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">プラン</span>
                  <span className="text-navy-700">{latestVoucher.plan.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">ホテル</span>
                  <span className="text-navy-700">
                    {latestVoucher.plan.hotel.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-500">有効期限</span>
                  <span className="text-navy-700">
                    {latestVoucher.plan.validUntil}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/mypage"
              className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-medium py-3 px-6 rounded-lg text-sm transition-colors"
            >
              <Ticket className="w-4 h-4" />
              マイページで確認する
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/marketplace"
              className="inline-flex items-center justify-center gap-2 bg-white border border-navy-200 hover:bg-navy-50 text-navy-700 font-medium py-3 px-6 rounded-lg text-sm transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              マーケットプレイスを見る
            </Link>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}
