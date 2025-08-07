import Link from "next/link";

function Navbar() {
  return (
    <nav className="fixed top-0 z-50 left-0 right-0 bg-slate-900 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">Portfolio Planner</Link>
        <div>
          <Link href="/investor-setup" className="mr-4 hover:underline">Investor Setup</Link>
          <Link href="/portfolio-breakdown" className="mr-4 hover:underline">Portfolio</Link>
          <Link href="/result-summary" className="hover:underline">
            Results
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;