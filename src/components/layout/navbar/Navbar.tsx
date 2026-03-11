"use client";

import Link from "next/link";
import ThemeSwitcher from "./ThemeSwitcher";
import { Bitcoin, Wifi, WifiOff, LoaderCircle } from "lucide-react";
import { useBinanceMarkets } from "@/app/hooks/useBinanceMarkets";

const Navbar = () => {
  const { status } = useBinanceMarkets();

  function ConnectionIndicator() {
    if (status === "connected") {
      return (
        <div className="flex items-center gap-1 text-green-500 text-xs font-medium">
          <Wifi className="w-4 h-4" />
          LIVE
        </div>
      );
    }

    if (status === "connecting") {
      return (
        <div className="flex items-center gap-1 text-yellow-500 text-xs font-medium">
          <LoaderCircle className="w-4 h-4 animate-spin" />
          CONNECTING
        </div>
      );
    }

    return (
      <div className="flex items-center gap-1 text-red-500 text-xs font-medium">
        <WifiOff className="w-4 h-4" />
        OFFLINE
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}

        <Link href="/" className="flex items-center gap-2 group">
          <Bitcoin className="w-6 h-6 text-orange-500 group-hover:rotate-12 transition-transform" />

          <span className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 dark:text-gray-200">
            Crypto Dashboard
          </span>
        </Link>

        {/* Right side */}

        <div className="flex items-center gap-4">
          <ConnectionIndicator />

          <ThemeSwitcher />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
