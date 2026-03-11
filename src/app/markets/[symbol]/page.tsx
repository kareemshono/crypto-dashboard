"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import { useMarketDetail } from "@/app/hooks/useMarketDetail";
import MarketDetailCard from "@/components/sections/market/MarketDetailCard";

import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

import { ArrowLeft, AlertCircle } from "lucide-react";

const RECENT_KEY = "recent_markets";

export default function Page() {
  const params = useParams();
  const symbol = params.symbol as string;

  const { data, loading, error } = useMarketDetail(symbol);

  useEffect(() => {
    if (!symbol) return;

    const stored = localStorage.getItem(RECENT_KEY);
    const recent = stored ? JSON.parse(stored) : [];

    const updated = [
      symbol,
      ...recent.filter((s: string) => s !== symbol),
    ].slice(0, 5);

    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  }, [symbol]);

  if (loading || !data) {
    return (
      <div className="max-w-xl mx-auto mt-10 sm:mt-16 px-4 sm:px-6 space-y-4 animate-pulse">
        <Skeleton className="h-10 w-36 rounded-lg" />

        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-16 sm:mt-20 px-4 text-center space-y-4">
        <AlertCircle className="mx-auto w-10 h-10 text-red-500" />

        <h2 className="text-lg font-semibold">
          Failed to load market data
        </h2>

        <p className="text-muted-foreground text-sm">
          Something went wrong while connecting to the live market feed.
        </p>

        <Link href="/markets">
          <Button
            variant="outline"
            className="flex items-center gap-2 mx-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Markets
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12 space-y-6">

      <Link href="/markets">
        <Button
          variant="outline"
          className="flex items-center gap-2 mb-3 sm:mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Markets
        </Button>
      </Link>

      <MarketDetailCard symbol={symbol} data={data} />
    </div>
  );
}