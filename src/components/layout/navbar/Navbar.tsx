import ThemeSwitcher from "./ThemeSwitcher"

type Props = {}

const Navbar = (props: Props) => {
  return (
    <>
    <header className=" inset-x-0 top-0 z-50  ">
        <nav className="container mx-auto flex h-16 items-center justify-between py-5 px-4 md:px-6">
        <h2 className="leading-tight font-semibold text-xl text-slate-950  ">Crypto Dashboard</h2>
        <ThemeSwitcher />
        </nav>

    </header>
</>
  )
}

export default Navbar