"use client"

import { Star } from "lucide-react"
import { useFavorites } from "@/app/hooks/useFavorites"

type Props={
  symbol:string
}

export default function FavoriteButton({symbol}:Props){

  const {isFavorite,toggleFavorite} = useFavorites()

  const active = isFavorite(symbol)

  return(

    <button
      onClick={(e)=>{
        e.preventDefault()
        toggleFavorite(symbol)
      }}
    >
      <Star
        className={`w-5 h-5 cursor-pointer ${
          active ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"
        }`}
      />
    </button>

  )

}