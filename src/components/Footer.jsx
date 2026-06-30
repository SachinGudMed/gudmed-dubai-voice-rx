import logo from '../assets/FullLogo_Transparent.png'

export default function Footer() {
  return (
    <footer className="bg-[#0a0b14] border-t border-gray-800/50 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <img src={logo} alt="GudMed" className="h-7 w-auto" />

        <div className="flex items-center gap-8 text-gray-500 text-sm">
          <a href="#" className="hover:text-gray-300 transition-colors">Discharge AI</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Nursing Notes</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Contact</a>
        </div>

        <p className="text-gray-600 text-xs text-center">
          © 2024 GudMed. All rights reserved.{' '}
          <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>.{' '}
          <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>.{' '}
          www.gudmed.in
        </p>
      </div>
    </footer>
  )
}
