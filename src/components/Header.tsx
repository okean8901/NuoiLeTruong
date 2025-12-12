import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 md:py-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="font-bold text-xl md:text-2xl text-green-600">
            Nuôi Lê Trường
          </div>
        </div>

        {/* Menu Button (Mobile) */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-2xl"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="#why-support" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
            Hãy nuôi Lê Trường
          </a>
          <a href="#donate" className="btn-primary inline-block">
            Góp tiền
          </a>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 md:hidden">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <a href="#why-support" className="text-gray-700 hover:text-green-600 font-medium">
                Hãy nuôi Lê Trường
              </a>
              <a href="#donate" className="btn-primary w-full inline-block text-center">
                Góp tiền
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
