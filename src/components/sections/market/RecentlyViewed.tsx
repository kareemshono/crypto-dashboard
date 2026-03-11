"use client"

import Link from "next/link"
import { Clock } from "lucide-react"
import { useRecentlyViewed } from "@/app/hooks/useRecentlyViewed"

export default function RecentlyViewed(){

  const recent = useRecentlyViewed()

  if(recent.length === 0) return null

  return(

    <div className="space-y-3">

      <div className="flex items-center gap-2 font-semibold text-sm">
        <Clock className="w-4 h-4"/>
        Recently Viewed
      </div>

      <div className="flex gap-2 flex-wrap">

        {recent.map(symbol => (

          <Link
            key={symbol}
            href={`/markets/${symbol}`}
            className="px-3 py-1 border rounded-md hover:bg-muted text-sm"
          >
            {symbol.toUpperCase()}
          </Link>

        ))}

      </div>

    </div>

  )

}