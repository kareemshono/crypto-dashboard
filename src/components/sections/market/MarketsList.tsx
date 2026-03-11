"use client"

import { useState, useMemo } from "react"
import { useBinanceMarkets } from "@/app/hooks/useBinanceMarkets"

import SearchBar from "@/components/sections/marketsListHeader/SearchBar"
import SortSelect from "../marketsListHeader/SortSelect"
import MarketCard from "./MarketCard"
import RecentlyViewed from "./RecentlyViewed"

import { Wifi, WifiOff, LoaderCircle } from "lucide-react"

export default function MarketsList(){

  const { markets,status } = useBinanceMarkets()

  const [search,setSearch] = useState("")
  const [sort,setSort] = useState("alphabetical")

  const filtered = useMemo(()=>{

    let result = markets.filter(m =>
      m.symbol.toLowerCase().includes(search.toLowerCase())
    )

    if(sort==="alphabetical")
      result.sort((a,b)=>a.symbol.localeCompare(b.symbol))

    if(sort==="price")
      result.sort((a,b)=>b.price-a.price)

    if(sort==="change")
      result.sort((a,b)=>b.change-a.change)

    return result

  },[markets,search,sort])

  function ConnectionStatus(){

    if(status === "connected"){
      return(
        <div className="flex items-center gap-2 text-green-500 text-sm font-medium">
          <Wifi className="w-4 h-4"/>
          Live market connection established
        </div>
      )
    }

    if(status === "connecting"){
      return(
        <div className="flex items-center gap-2 text-yellow-500 text-sm font-medium">
          <LoaderCircle className="w-4 h-4 animate-spin"/>
          Connecting to live market feed...
        </div>
      )
    }

    return(
      <div className="flex items-center gap-2 text-red-500 text-sm font-medium">
        <WifiOff className="w-4 h-4"/>
        Connection lost — attempting reconnect
      </div>
    )

  }

  return(

    <section className="w-full max-w-5xl my-10 mx-auto px-4 sm:px-6 space-y-6">

      {/* Search + Sort */}

      <header className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">

        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <SortSelect onChange={setSort} />

      </header>


      {/* Connection Status */}

      <ConnectionStatus />


      {/* Recently Viewed */}

      <RecentlyViewed />


      {/* Markets */}

      <div className="space-y-3">

        {filtered.map(market => (

          <MarketCard
            key={market.symbol}
            market={market}
          />

        ))}

      </div>

    </section>

  )

}