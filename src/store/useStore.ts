import { create } from "zustand";
import { User, OwnedVoucher, VoucherStatus, Plan } from "@/lib/types";
import { initialUser, initialOwnedVouchers } from "@/lib/mock-data";

interface AppState {
  user: User;
  toastMessage: string | null;
  toastType: "success" | "error" | "info";

  // Actions
  purchaseVoucher: (plan: Plan) => void;
  reserveVoucher: (voucherId: string, date: string) => void;
  listVoucher: (voucherId: string, price: number) => void;
  cancelListing: (voucherId: string) => void;
  showToast: (message: string, type?: "success" | "error" | "info") => void;
  clearToast: () => void;
  updateVoucherStatus: (voucherId: string, status: VoucherStatus) => void;
}

export const useStore = create<AppState>((set, get) => ({
  user: initialUser,
  toastMessage: null,
  toastType: "success",

  purchaseVoucher: (plan: Plan) => {
    const newVoucher: OwnedVoucher = {
      id: `voucher-${Date.now()}`,
      tokenId: `STP-${plan.hotel.name.includes("銀座") ? "GNZ" : plan.hotel.name.includes("新宿") ? "SJK" : "KYT"}-${String(Math.floor(Math.random() * 1000)).padStart(5, "0")}`,
      plan,
      purchasedAt: new Date().toISOString().split("T")[0],
      status: "owned",
    };
    set((state) => ({
      user: {
        ...state.user,
        vouchers: [...state.user.vouchers, newVoucher],
      },
    }));
  },

  reserveVoucher: (voucherId: string, date: string) => {
    set((state) => ({
      user: {
        ...state.user,
        vouchers: state.user.vouchers.map((v) =>
          v.id === voucherId
            ? { ...v, status: "reserved" as VoucherStatus, reservedDate: date }
            : v
        ),
      },
    }));
  },

  listVoucher: (voucherId: string, price: number) => {
    set((state) => ({
      user: {
        ...state.user,
        vouchers: state.user.vouchers.map((v) =>
          v.id === voucherId
            ? { ...v, status: "listed" as VoucherStatus, listedPrice: price }
            : v
        ),
      },
    }));
  },

  cancelListing: (voucherId: string) => {
    set((state) => ({
      user: {
        ...state.user,
        vouchers: state.user.vouchers.map((v) =>
          v.id === voucherId
            ? { ...v, status: "owned" as VoucherStatus, listedPrice: undefined }
            : v
        ),
      },
    }));
  },

  showToast: (message: string, type: "success" | "error" | "info" = "success") => {
    set({ toastMessage: message, toastType: type });
    setTimeout(() => {
      set({ toastMessage: null });
    }, 3000);
  },

  clearToast: () => set({ toastMessage: null }),

  updateVoucherStatus: (voucherId: string, status: VoucherStatus) => {
    set((state) => ({
      user: {
        ...state.user,
        vouchers: state.user.vouchers.map((v) =>
          v.id === voucherId ? { ...v, status } : v
        ),
      },
    }));
  },
}));
