"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/useStore";
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  Wallet,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", label: "プラン検索", icon: Search },
  { href: "/mypage", label: "マイページ", icon: User },
  { href: "/marketplace", label: "マーケットプレイス", icon: ShoppingBag },
];

export default function Header() {
  const pathname = usePathname();
  const user = useStore((s) => s.user);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-navy-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-navy-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SP</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-navy-900 font-bold text-lg tracking-tight">
                STAY PREMIUM
              </span>
              <span className="text-navy-500 text-xs block -mt-1 tracking-wider">
                VOUCHER
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-navy-900 text-white"
                      : "text-navy-600 hover:bg-navy-50 hover:text-navy-900"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User Info */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-navy-600 bg-navy-50 px-3 py-1.5 rounded-full">
              <Wallet className="w-4 h-4" />
              <span className="font-medium">
                保有: {user.vouchers.filter((v) => v.status === "owned").length}枚
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-navy-200 rounded-full flex items-center justify-center">
                <span className="text-navy-700 text-xs font-bold">
                  {user.name.charAt(0)}
                </span>
              </div>
              <span className="text-sm font-medium text-navy-700">
                {user.name}
              </span>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-navy-600 hover:bg-navy-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-navy-100 bg-white animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-navy-900 text-white"
                      : "text-navy-600 hover:bg-navy-50"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-navy-100 mt-3">
              <div className="flex items-center gap-3 px-4 py-2 text-sm text-navy-600">
                <div className="w-8 h-8 bg-navy-200 rounded-full flex items-center justify-center">
                  <span className="text-navy-700 text-xs font-bold">
                    {user.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-navy-700">{user.name}</p>
                  <p className="text-xs text-navy-400">
                    保有前売券: {user.vouchers.filter((v) => v.status === "owned").length}枚
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
