"use client";

import ClientLayout from "@/components/layout/ClientLayout";
import { useStore } from "@/store/useStore";
import { formatPrice } from "@/lib/utils";
import { OwnedVoucher } from "@/lib/types";
import {
  Ticket,
  Calendar,
  Tag,
  Wallet,
  ArrowUpRight,
  Clock,
  CheckCircle,
  ShoppingBag,
  X,
  MapPin,
  Users,
  Coffee,
  ChevronLeft,
  ChevronRight,
  Banknote,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
    owned: {
      label: "保有中",
      color: "bg-accent-green/10 text-accent-green border-accent-green/20",
      icon: <Ticket className="w-3 h-3" />,
    },
    reserved: {
      label: "予約済み",
      color: "bg-accent-blue/10 text-accent-blue border-accent-blue/20",
      icon: <Calendar className="w-3 h-3" />,
    },
    listed: {
      label: "出品中",
      color: "bg-gold-100 text-gold-700 border-gold-300",
      icon: <Tag className="w-3 h-3" />,
    },
    used: {
      label: "使用済み",
      color: "bg-navy-100 text-navy-500 border-navy-200",
      icon: <CheckCircle className="w-3 h-3" />,
    },
  };
  const c = config[status] || config.owned;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${c.color}`}>
      {c.icon}
      {c.label}
    </span>
  );
}

// Voucher Card
function VoucherCard({
  voucher,
  onReserve,
  onList,
  onCancelListing,
}: {
  voucher: OwnedVoucher;
  onReserve: (v: OwnedVoucher) => void;
  onList: (v: OwnedVoucher) => void;
  onCancelListing: (v: OwnedVoucher) => void;
}) {
  return (
    <div className="bg-white border border-navy-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Card header with image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={voucher.plan.imageUrl}
          alt={voucher.plan.hotel.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white font-bold text-sm">{voucher.plan.hotel.name}</p>
          <p className="text-white/80 text-xs mt-0.5">{voucher.plan.roomType}</p>
        </div>
        <div className="absolute top-3 right-3">
          <StatusBadge status={voucher.status} />
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <h3 className="font-bold text-navy-900 text-sm mb-2">{voucher.plan.name}</h3>

        <div className="space-y-1.5 text-xs text-navy-500 mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{voucher.plan.hotel.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Coffee className="w-3.5 h-3.5" />
            <span>{voucher.plan.meals} / {voucher.plan.maxGuests}名まで</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" />
            <span>有効期限: {voucher.plan.validUntil}</span>
          </div>
        </div>

        {/* Token ID */}
        <div className="bg-navy-50 rounded-lg px-3 py-2 mb-4">
          <p className="text-xs text-navy-400">券番号</p>
          <p className="font-mono text-sm text-navy-700 font-medium">{voucher.tokenId}</p>
        </div>

        {/* Reserved date info */}
        {voucher.status === "reserved" && voucher.reservedDate && (
          <div className="bg-accent-blue/5 border border-accent-blue/20 rounded-lg px-3 py-2 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-accent-blue" />
              <div>
                <p className="text-xs text-accent-blue font-medium">チェックイン予定日</p>
                <p className="text-sm text-navy-900 font-bold">{voucher.reservedDate}</p>
              </div>
            </div>
          </div>
        )}

        {/* Listed price info */}
        {voucher.status === "listed" && voucher.listedPrice && (
          <div className="bg-gold-50 border border-gold-200 rounded-lg px-3 py-2 mb-4">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-gold-600" />
              <div>
                <p className="text-xs text-gold-600 font-medium">出品価格</p>
                <p className="text-sm text-navy-900 font-bold">{formatPrice(voucher.listedPrice)}</p>
              </div>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-2">
          {voucher.status === "owned" && (
            <>
              <button
                onClick={() => onReserve(voucher)}
                className="flex-1 bg-navy-900 hover:bg-navy-800 text-white font-medium py-2.5 px-3 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                宿泊申請する
              </button>
              <button
                onClick={() => onList(voucher)}
                className="flex-1 bg-white border border-navy-200 hover:bg-navy-50 text-navy-700 font-medium py-2.5 px-3 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Tag className="w-3.5 h-3.5" />
                出品する
              </button>
            </>
          )}
          {voucher.status === "listed" && (
            <button
              onClick={() => onCancelListing(voucher)}
              className="flex-1 bg-white border border-accent-red/30 hover:bg-red-50 text-accent-red font-medium py-2.5 px-3 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              出品を取り消す
            </button>
          )}
          {voucher.status === "reserved" && (
            <div className="flex-1 bg-navy-50 text-navy-500 font-medium py-2.5 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" />
              予約確定済み
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// List Modal
function ListModal({
  voucher,
  onClose,
  onConfirm,
}: {
  voucher: OwnedVoucher;
  onClose: () => void;
  onConfirm: (price: number) => void;
}) {
  const [price, setPrice] = useState(voucher.plan.price.toString());

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between p-5 border-b border-navy-100">
          <h3 className="font-bold text-navy-900 text-lg">マーケットプレイスに出品</h3>
          <button onClick={onClose} className="p-1 hover:bg-navy-50 rounded-lg cursor-pointer">
            <X className="w-5 h-5 text-navy-400" />
          </button>
        </div>

        <div className="p-5">
          <div className="bg-navy-50 rounded-lg p-4 mb-5">
            <p className="text-xs text-navy-500 mb-1">出品する前売券</p>
            <p className="font-bold text-navy-900 text-sm">{voucher.plan.name}</p>
            <p className="text-xs text-navy-500 mt-1">{voucher.plan.hotel.name} / {voucher.tokenId}</p>
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium text-navy-700 mb-2">
              販売希望価格（税込）
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400 text-sm">¥</span>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border border-navy-200 rounded-lg py-3 pl-8 pr-4 text-lg font-bold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-300"
                placeholder="25000"
              />
            </div>
            <p className="text-xs text-navy-400 mt-2">
              購入時の価格: {formatPrice(voucher.plan.price)} / 販売手数料: 5%
            </p>
          </div>

          <div className="bg-gold-50 border border-gold-200 rounded-lg p-3 mb-5">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-gold-600 mt-0.5 shrink-0" />
              <p className="text-xs text-gold-700">
                出品中は宿泊申請ができなくなります。出品はいつでも取り消し可能です。
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-white border border-navy-200 hover:bg-navy-50 text-navy-700 font-medium py-3 rounded-lg text-sm transition-colors cursor-pointer"
            >
              キャンセル
            </button>
            <button
              onClick={() => onConfirm(parseInt(price))}
              className="flex-1 bg-navy-900 hover:bg-navy-800 text-white font-medium py-3 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Tag className="w-4 h-4" />
              出品する
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MyPage() {
  const { user, listVoucher, cancelListing, showToast } = useStore();
  const router = useRouter();
  const [listingVoucher, setListingVoucher] = useState<OwnedVoucher | null>(null);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  const handleReserve = (voucher: OwnedVoucher) => {
    router.push(`/booking?voucherId=${voucher.id}`);
  };

  const handleList = (voucher: OwnedVoucher) => {
    setListingVoucher(voucher);
  };

  const handleConfirmList = (price: number) => {
    if (listingVoucher) {
      listVoucher(listingVoucher.id, price);
      showToast("マーケットプレイスに出品しました！", "success");
      setListingVoucher(null);
    }
  };

  const handleCancelListing = (voucher: OwnedVoucher) => {
    cancelListing(voucher.id);
    showToast("出品を取り消しました。", "info");
  };

  const ownedCount = user.vouchers.filter((v) => v.status === "owned").length;
  const reservedCount = user.vouchers.filter((v) => v.status === "reserved").length;
  const listedCount = user.vouchers.filter((v) => v.status === "listed").length;

  return (
    <ClientLayout>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-navy-900 to-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-1">マイページ</h1>
              <p className="text-navy-300 text-sm">
                保有している前売券の管理・宿泊申請・出品ができます
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">{user.name.charAt(0)}</span>
              </div>
              <div>
                <p className="font-medium text-sm">{user.name}</p>
                <p className="text-xs text-navy-300">{user.email}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-navy-100 rounded-xl p-4">
            <div className="flex items-center gap-2 text-navy-500 mb-2">
              <Ticket className="w-4 h-4" />
              <span className="text-xs font-medium">保有中</span>
            </div>
            <p className="text-2xl font-bold text-navy-900">{ownedCount}<span className="text-sm font-normal text-navy-400 ml-1">枚</span></p>
          </div>
          <div className="bg-white border border-navy-100 rounded-xl p-4">
            <div className="flex items-center gap-2 text-navy-500 mb-2">
              <Calendar className="w-4 h-4" />
              <span className="text-xs font-medium">予約済み</span>
            </div>
            <p className="text-2xl font-bold text-navy-900">{reservedCount}<span className="text-sm font-normal text-navy-400 ml-1">枚</span></p>
          </div>
          <div className="bg-white border border-navy-100 rounded-xl p-4">
            <div className="flex items-center gap-2 text-navy-500 mb-2">
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-medium">出品中</span>
            </div>
            <p className="text-2xl font-bold text-navy-900">{listedCount}<span className="text-sm font-normal text-navy-400 ml-1">枚</span></p>
          </div>
          <div className="bg-white border border-navy-100 rounded-xl p-4">
            <div className="flex items-center gap-2 text-navy-500 mb-2">
              <Wallet className="w-4 h-4" />
              <span className="text-xs font-medium">売上残高</span>
            </div>
            <p className="text-2xl font-bold text-navy-900">{formatPrice(user.balance)}</p>
            <button
              onClick={() => setShowWithdrawModal(true)}
              className="mt-2 text-xs text-accent-blue hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Banknote className="w-3 h-3" />
              出金申請
            </button>
          </div>
        </div>

        {/* Voucher Cards */}
        <div className="mb-4">
          <h2 className="text-lg font-bold text-navy-900 mb-1">保有前売券一覧</h2>
          <p className="text-sm text-navy-500">
            {user.vouchers.length}件の前売券を保有しています
          </p>
        </div>

        {user.vouchers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {user.vouchers.map((voucher) => (
              <VoucherCard
                key={voucher.id}
                voucher={voucher}
                onReserve={handleReserve}
                onList={handleList}
                onCancelListing={handleCancelListing}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-navy-100 rounded-xl">
            <Ticket className="w-12 h-12 text-navy-300 mx-auto mb-4" />
            <p className="text-navy-500 font-medium">まだ前売券を保有していません</p>
            <p className="text-sm text-navy-400 mt-1 mb-4">
              プラン検索から前売券を購入してみましょう
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-medium py-2.5 px-5 rounded-lg text-sm transition-colors"
            >
              プランを探す
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>

      {/* List Modal */}
      {listingVoucher && (
        <ListModal
          voucher={listingVoucher}
          onClose={() => setListingVoucher(null)}
          onConfirm={handleConfirmList}
        />
      )}

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between p-5 border-b border-navy-100">
              <h3 className="font-bold text-navy-900 text-lg">出金申請</h3>
              <button onClick={() => setShowWithdrawModal(false)} className="p-1 hover:bg-navy-50 rounded-lg cursor-pointer">
                <X className="w-5 h-5 text-navy-400" />
              </button>
            </div>
            <div className="p-5">
              <div className="bg-navy-50 rounded-lg p-4 mb-5">
                <p className="text-xs text-navy-500 mb-1">出金可能残高</p>
                <p className="text-2xl font-bold text-navy-900">{formatPrice(user.balance)}</p>
              </div>
              <div className="mb-5">
                <label className="block text-sm font-medium text-navy-700 mb-2">出金先口座</label>
                <select className="w-full border border-navy-200 rounded-lg py-3 px-4 text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-300">
                  <option>三菱UFJ銀行 ****1234</option>
                  <option>+ 新しい口座を登録</option>
                </select>
              </div>
              <div className="mb-5">
                <label className="block text-sm font-medium text-navy-700 mb-2">出金額</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400 text-sm">¥</span>
                  <input
                    type="number"
                    defaultValue={user.balance}
                    className="w-full border border-navy-200 rounded-lg py-3 pl-8 pr-4 text-lg font-bold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-300"
                  />
                </div>
                <p className="text-xs text-navy-400 mt-2">出金手数料: ¥250 / 着金まで2〜3営業日</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowWithdrawModal(false)}
                  className="flex-1 bg-white border border-navy-200 hover:bg-navy-50 text-navy-700 font-medium py-3 rounded-lg text-sm transition-colors cursor-pointer"
                >
                  キャンセル
                </button>
                <button
                  onClick={() => {
                    setShowWithdrawModal(false);
                    showToast("出金申請を受け付けました。", "success");
                  }}
                  className="flex-1 bg-navy-900 hover:bg-navy-800 text-white font-medium py-3 rounded-lg text-sm transition-colors cursor-pointer"
                >
                  出金申請する
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </ClientLayout>
  );
}
