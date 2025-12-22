import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-datamod-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <Image
                src="/datamod_logo.png"
                alt="DataMod Ventures"
                width={180}
                height={60}
                className="h-10 w-auto filter brightness-0 invert"
              />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
              Investing in India's AI Revolution by backing ambitious AI founders 
              who are based in India but want to go-to-market in the US.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-datamod-orange transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-datamod-orange transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-datamod-orange transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/submit" className="text-gray-300 hover:text-datamod-orange transition-colors">
                  Submit Your Startup
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <p className="text-gray-300 text-sm">
              For partnership inquiries and startup submissions, 
              please use our submission form.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} DataMod Ventures. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-gray-400 hover:text-datamod-orange text-sm">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-datamod-orange text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}