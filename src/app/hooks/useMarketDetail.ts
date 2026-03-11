"use client";

import { useEffect, useState } from "react";

type MarketDetail = {
  price: number;
  change: number;
  high: number;
  low: number;
  volume: number;
};

export function useMarketDetail(symbol: string) {
  const [data, setData] = useState<MarketDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!symbol) return;

    setLoading(true);
    setError(false);
    setData(null);

    const ws = new WebSocket(
      `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@ticker`,
    );

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      setData({
        price: Number(msg.c),
        change: Number(msg.P),
        high: Number(msg.h),
        low: Number(msg.l),
        volume: Number(msg.v),
      });

      setLoading(false);
    };

    return () => {
      ws.close();
    };
  }, [symbol]);

  return { data, loading, error };
}
