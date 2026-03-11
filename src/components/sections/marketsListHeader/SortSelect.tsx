"use client"

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from "@/components/ui/select"

type Props={
  onChange:(v:string)=>void
}

export default function SortSelect({onChange}:Props){

  return(

    <Select onValueChange={onChange}>

      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Sort markets"/>
      </SelectTrigger>

      <SelectContent>

        <SelectItem value="alphabetical">
          Alphabetical
        </SelectItem>

        <SelectItem value="price">
          Highest Price
        </SelectItem>

        <SelectItem value="change">
          Highest 24h Change
        </SelectItem>

      </SelectContent>

    </Select>

  )
}