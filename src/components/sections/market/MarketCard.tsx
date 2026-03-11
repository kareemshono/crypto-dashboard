"use client"

import Link from "next/link"
import { Market } from "@/app/types/market"
import FavoriteButton from "./FavoriteButton"

type Props={
  market:Market
}

export default function MarketCard({market}:Props){

  const color =
    market.change > 0
      ? "text-green-500"
      : market.change < 0
      ? "text-red-500"
      : ""

  return(

    <Link
      href={`/markets/${market.symbol}`}
      className="
      flex flex-col sm:flex-row
      sm:items-center sm:justify-between
      gap-2 sm:gap-4
      p-4
      border
      rounded-lg
      hover:bg-gray-200
      dark:hover:bg-slate-600/50
      transition
      "
    >

      {/* Symbol */}

      <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto">

        <h2 className="font-semibold uppercase text-slate-950 dark:text-gray-200">
          {market.symbol}
        </h2>

        {/* Favorite button visible on mobile */}

        <div className="sm:hidden">
          <FavoriteButton symbol={market.symbol}/>
        </div>

      </div>


      {/* Price */}

      <div className="text-sm sm:text-base">
        ${market.price.toLocaleString()}
      </div>


      {/* Change */}

      <div className={`${color} text-sm sm:text-base`}>
        {market.change.toFixed(2)}%
      </div>


      {/* Favorite button desktop */}

      <div className="hidden sm:block">
        <FavoriteButton symbol={market.symbol}/>
      </div>

    </Link>

  )
}