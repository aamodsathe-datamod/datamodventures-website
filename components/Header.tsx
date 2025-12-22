'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="/datamod_logo.png"
                alt="DataMod Ventures"
                width={180}
                height={60}
                className="h-10 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link 
                href="/" 
                className="text-datamod-navy hover:text-datamod-orange transition-colors duration-200 font-medium"
              >
                Home
              </Link>
              <Link 
                href="/about" 
                className="text-datamod-navy hover:text-datamod-orange transition-colors duration-200 font-medium"
              >
                About
              </Link>
              <Link 
                href="/blog" 
                className="text-datamod-navy hover:text-datamod-orange transition-colors duration-200 font-medium"
              >
                Blog
              </Link>
              <Link 
                href="/submit" 
                className="bg-datamod-orange hover:bg-datamod-orange/90 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Submit Your Startup
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-datamod-navy hover:text-datamod-orange"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-100">
              <Link
                href="/"
                className="block px-3 py-2 text-datamod-navy hover:text-datamod-orange font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-datamod-navy hover:text-datamod-orange font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-2 text-datamod-navy hover:text-datamod-orange font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              <Link
                href="/submit"
                className="block px-3 py-2 bg-datamod-orange text-white rounded-lg font-medium mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Submit Your Startup
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}