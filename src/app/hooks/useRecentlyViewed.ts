"use client"

import { useEffect, useState } from "react"

const RECENT_KEY = "recent_markets"

export function useRecentlyViewed(){

  const [recent,setRecent] = useState<string[]>([])

  useEffect(()=>{

    const stored = localStorage.getItem(RECENT_KEY)

    if(stored){
      setRecent(JSON.parse(stored))
    }

  },[])

  return recent
}