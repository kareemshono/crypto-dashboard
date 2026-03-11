"use client"

import { useEffect, useState } from "react"
import { Market } from "../types/market" 

export function useBinanceMarkets() {

  const [markets,setMarkets] = useState<Record<string,Market>>({})
  const [symbols,setSymbols] = useState<string[]>([])
  const [status,setStatus] = useState("connecting")

  useEffect(()=>{

    async function init(){

      try{

        const res = await fetch(
          "https://api.binance.com/api/v3/ticker/24hr"
        )

        const data = await res.json()

        const selected = data
          .filter((m:any)=>m.symbol.endsWith("USDT"))
          .slice(0,10)

        const initialMarkets:Record<string,Market> = {}

        const selectedSymbols:string[] = []

        selected.forEach((m:any)=>{

          const symbol = m.symbol.toLowerCase()

          selectedSymbols.push(symbol)

          initialMarkets[symbol] = {
            symbol,
            price: Number(m.lastPrice),
            change: Number(m.priceChangePercent),
            lastUpdate: Date.now()
          }

        })

        setMarkets(initialMarkets)
        setSymbols(selectedSymbols)

        connectWebSocket(selectedSymbols)

      }
      catch(e){
        console.error("Failed loading markets",e)
      }

    }

    init()

  },[])

  function connectWebSocket(symbols:string[]){

    const streams = symbols
      .map(s=>`${s}@ticker`)
      .join("/")

    const ws = new WebSocket(
      `wss://stream.binance.com:9443/stream?streams=${streams}`
    )

    ws.onopen = ()=>{
      setStatus("connected")
    }

    ws.onmessage = (event)=>{

      const message = JSON.parse(event.data)

      const data = message.data

      const symbol = data.s.toLowerCase()

      setMarkets(prev=>({

        ...prev,

        [symbol]:{
          symbol,
          price:Number(data.c),
          change:Number(data.P),
          lastUpdate:data.E
        }

      }))
    }

    ws.onclose = ()=>{

      setStatus("disconnected")

      setTimeout(()=>{
        connectWebSocket(symbols)
      },3000)

    }

  }

  return {
    markets:Object.values(markets),
    status
  }

}