"use client"

type Props = {
  symbol: string
  data: {
    price: number
    change: number
    high: number
    low: number
    volume: number
  }
}

export default function MarketDetailCard({symbol,data}:Props){

  const color =
    data.change > 0
      ? "text-green-500"
      : data.change < 0
      ? "text-red-500"
      : ""

  return(

    <div className="
      w-full
      border
      rounded-xl
      p-5 sm:p-6
      space-y-4
      bg-white
      dark:bg-slate-950
      shadow-sm
    ">

      {/* Symbol */}

      <h1 className="text-xl sm:text-2xl font-bold uppercase">
        {symbol}
      </h1>


      {/* Price */}

      <div className="flex items-center justify-between">

        <span className="text-muted-foreground">
          Price
        </span>

        <span className="text-lg font-semibold">
          ${data.price.toLocaleString()}
        </span>

      </div>


      {/* Change */}

      <div className="flex items-center justify-between">

        <span className="text-muted-foreground">
          24h Change
        </span>

        <span className={`${color} font-semibold`}>
          {data.change.toFixed(2)}%
        </span>

      </div>


      {/* High */}

      <div className="flex items-center justify-between">

        <span className="text-muted-foreground">
          24h High
        </span>

        <span>
          ${data.high.toLocaleString()}
        </span>

      </div>


      {/* Low */}

      <div className="flex items-center justify-between">

        <span className="text-muted-foreground">
          24h Low
        </span>

        <span>
          ${data.low.toLocaleString()}
        </span>

      </div>


      {/* Volume */}

      <div className="flex items-center justify-between">

        <span className="text-muted-foreground">
          Volume
        </span>

        <span>
          {data.volume.toLocaleString()}
        </span>

      </div>

    </div>

  )

}