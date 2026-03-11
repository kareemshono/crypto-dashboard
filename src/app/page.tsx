import Image from "next/image";
import MarketsList from "./markets/page";
import MarketsPage from "./markets/page";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans ">
      <main className="flex min-h-screen w-full  flex-col items-center justify-between  bg-white dark:bg-slate-950  sm:items-start">
        <MarketsPage/>
      </main>
    </div>
  );
}
