'use client'

import Link from 'next/link'
import { ArrowRight, Globe, TrendingUp, Users, Zap } from 'lucide-react'
import { useEffect } from 'react'
import { trackEvent } from '../lib/analytics'

export default function Home() {
  useEffect(() => {
    trackEvent('page_view', { page: 'home' })
  }, [])

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-datamod-navy mb-6 leading-tight">
              Investing in India's{' '}
              <span className="gradient-text">AI Revolution</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              We back ambitious AI founders based in India who want to go-to-market in the US. 
              Unlocking explosive growth by investing in India's boldest AI startups.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/submit"
                className="bg-datamod-orange hover:bg-datamod-orange/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center gap-2"
                onClick={() => trackEvent('cta_click', { location: 'hero', action: 'submit_startup' })}
              >
                Submit Your Startup
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/about"
                className="border-2 border-datamod-navy text-datamod-navy hover:bg-datamod-navy hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-datamod-orange/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-datamod-teal/20 rounded-full blur-xl"></div>
      </section>

      {/* Investment Thesis Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-datamod-navy mb-4">
              Our Investment Thesis
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe India's AI talent combined with US market access creates unprecedented opportunities for global-scale AI companies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-datamod-orange/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-datamod-orange/20 transition-colors">
                <Globe className="text-datamod-orange" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-datamod-navy mb-2">Global Scale</h3>
              <p className="text-gray-600">
                Indian founders building for the massive US market, leveraging cost advantages and world-class engineering talent.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-datamod-teal/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-datamod-teal/20 transition-colors">
                <Zap className="text-datamod-teal" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-datamod-navy mb-2">AI-First</h3>
              <p className="text-gray-600">
                Companies built from the ground up with AI at their core, not traditional software with AI sprinkled on top.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-datamod-orange/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-datamod-orange/20 transition-colors">
                <TrendingUp className="text-datamod-orange" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-datamod-navy mb-2">Explosive Growth</h3>
              <p className="text-gray-600">
                Early-stage investments in companies positioned to capture significant market share in rapidly expanding AI markets.
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-datamod-teal/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-datamod-teal/20 transition-colors">
                <Users className="text-datamod-teal" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-datamod-navy mb-2">Ambitious Founders</h3>
              <p className="text-gray-600">
                Exceptional entrepreneurial teams with deep technical expertise and the vision to build category-defining companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-datamod-navy mb-6">
                Why Now?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-datamod-orange w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-xl font-semibold text-datamod-navy mb-2">AI Talent Explosion</h3>
                    <p className="text-gray-600">
                      India produces world-class AI engineers and researchers at a fraction of Silicon Valley costs, 
                      with deep expertise in machine learning, LLMs, and cutting-edge AI technologies.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-datamod-teal w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-xl font-semibold text-datamod-navy mb-2">Market Access</h3>
                    <p className="text-gray-600">
                      Remote-first era enables Indian teams to directly serve US customers, 
                      combining local talent with global market reach for unprecedented value creation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-datamod-orange w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-xl font-semibold text-datamod-navy mb-2">Infrastructure Maturity</h3>
                    <p className="text-gray-600">
                      Cloud infrastructure, payment systems, and digital infrastructure in India 
                      have matured to support global-scale AI companies.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-datamod-navy mb-6">Ready to Build the Future?</h3>
              <p className="text-gray-600 mb-6">
                If you're an ambitious AI founder based in India with plans to go-to-market in the US, 
                we want to hear from you. Submit your startup and let's explore how we can fuel your growth.
              </p>
              <Link
                href="/submit"
                className="bg-datamod-orange hover:bg-datamod-orange/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center gap-2"
                onClick={() => trackEvent('cta_click', { location: 'why_now', action: 'submit_startup' })}
              >
                Submit Your Startup
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}