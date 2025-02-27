import Link from "next/link"
import { Home } from "lucide-react"

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-2 text-white hover:text-primary transition-colors">
      <Home className="w-8 h-8" />
      <span className="font-bold text-xl">Sarita Enterprises</span>
    </Link>
  )
}

export default Logo

