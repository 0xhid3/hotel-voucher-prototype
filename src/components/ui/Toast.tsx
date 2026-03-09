"use client";

import { useStore } from "@/store/useStore";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Toast() {
  const { toastMessage, toastType, clearToast } = useStore();

  if (!toastMessage) return null;

  const icons = {
    success: CheckCircle,
    error: XCircle,
    info: Info,
  };
  const colors = {
    success: "bg-green-50 border-green-200 text-green-800",
    error: "bg-red-50 border-red-200 text-red-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };

  const Icon = icons[toastType];

  return (
    <div className="fixed top-20 right-4 z-[100] animate-slide-up">
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg max-w-sm",
          colors[toastType]
        )}
      >
        <Icon className="w-5 h-5 shrink-0" />
        <p className="text-sm font-medium flex-1">{toastMessage}</p>
        <button onClick={clearToast} className="shrink-0 hover:opacity-70">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
