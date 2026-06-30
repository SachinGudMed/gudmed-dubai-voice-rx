import { ChevronDown } from 'lucide-react'
import logo from '../assets/FullLogo_Transparent.png'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0b14] border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center">
          <img
            src={logo}
            alt="GudMed"
            className="h-28 md:h-44 w-auto mt-6"
          />
        </a>

        <div className="hidden md:flex items-center gap-8 text-gray-300 text-sm font-medium">
          <a href="#process" className="hover:text-white transition-colors">How It Works</a>
          <a href="#capabilities" className="hover:text-white transition-colors">Features</a>
          <a href="#compliance" className="hover:text-white transition-colors">Compliance</a>
        </div>

        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
          Get Demo <ChevronDown size={14} />
        </button>
      </div>
    </nav>
  )
}
