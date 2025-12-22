'use client'

import { useEffect } from 'react'
import { trackEvent } from '../../lib/analytics'
import { Award, BookOpen, Globe, Target } from 'lucide-react'

export default function About() {
  useEffect(() => {
    trackEvent('page_view', { page: 'about' })
  }, [])

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-datamod-navy mb-6">
              About DataMod Ventures
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built by experienced operators who understand the unique challenges and opportunities 
              of scaling AI companies from India to global markets.
            </p>
          </div>
        </div>
      </section>

      {/* Founding Partner Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-datamod-navy mb-6">
                Meet Our Founding Partner
              </h2>
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-datamod-orange">
                  Aamod Sathe
                </h3>
                <p className="text-lg text-gray-600 font-medium">
                  Founding Partner, DataMod Ventures
                </p>
                <p className="text-gray-600 leading-relaxed">
                  With deep experience in AI technologies and cross-border business development, 
                  our founding partner brings a unique perspective to identifying and scaling AI startups 
                  that can succeed in both Indian and US markets.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Having witnessed firsthand the explosive growth potential when Indian AI talent 
                  meets US market opportunities, DataMod Ventures was founded to systematically 
                  back the most ambitious founders in this space.
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-datamod-orange/10 to-datamod-teal/10 p-8 rounded-2xl">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="bg-datamod-orange/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Target className="text-datamod-orange" size={28} />
                    </div>
                    <h4 className="font-semibold text-datamod-navy">Focus Areas</h4>
                    <p className="text-sm text-gray-600">AI Infrastructure, LLMs, Automation</p>
                  </div>

                  <div className="text-center">
                    <div className="bg-datamod-teal/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Globe className="text-datamod-teal" size={28} />
                    </div>
                    <h4 className="font-semibold text-datamod-navy">Geographic Focus</h4>
                    <p className="text-sm text-gray-600">India → US Market</p>
                  </div>

                  <div className="text-center">
                    <div className="bg-datamod-orange/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Award className="text-datamod-orange" size={28} />
                    </div>
                    <h4 className="font-semibold text-datamod-navy">Investment Stage</h4>
                    <p className="text-sm text-gray-600">Pre-Seed to Series A</p>
                  </div>

                  <div className="text-center">
                    <div className="bg-datamod-teal/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <BookOpen className="text-datamod-teal" size={28} />
                    </div>
                    <h4 className="font-semibold text-datamod-navy">Approach</h4>
                    <p className="text-sm text-gray-600">Hands-on, Founder-friendly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Philosophy */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-datamod-navy mb-4">
              Our Investment Philosophy
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in partnering with founders, not just funding them. 
              Our approach is built on deep conviction and long-term relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-bold text-datamod-navy mb-4">Founder-First</h3>
              <p className="text-gray-600">
                We back exceptional founders with the vision and determination to build 
                category-defining AI companies. The team is everything.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-bold text-datamod-navy mb-4">Deep Tech Focus</h3>
              <p className="text-gray-600">
                We invest in companies building fundamental AI technology, not just applications. 
                Sustainable competitive advantages come from deep technical moats.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-xl font-bold text-datamod-navy mb-4">Global Ambition</h3>
              <p className="text-gray-600">
                We partner with founders who think globally from day one. 
                The biggest AI opportunities require global scale and ambition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Look For */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-datamod-navy mb-4">
              What We Look For
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We have specific criteria that help us identify the most promising AI startups 
              positioned for explosive growth.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-50 p-8 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="bg-datamod-orange w-3 h-3 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-bold text-datamod-navy mb-2">
                    Technical Excellence
                  </h3>
                  <p className="text-gray-600">
                    Founding teams with deep AI/ML expertise, preferably with advanced degrees or 
                    significant experience at top tech companies or research institutions.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="bg-datamod-teal w-3 h-3 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-bold text-datamod-navy mb-2">
                    Clear US Market Strategy
                  </h3>
                  <p className="text-gray-600">
                    Companies with a concrete plan for go-to-market in the US, understanding of 
                    target customers, and readiness to scale internationally.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="bg-datamod-orange w-3 h-3 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-bold text-datamod-navy mb-2">
                    Scalable AI Technology
                  </h3>
                  <p className="text-gray-600">
                    Products built on AI-first principles with clear technological moats and 
                    the potential to scale to millions of users or large enterprise customers.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="bg-datamod-teal w-3 h-3 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-bold text-datamod-navy mb-2">
                    Large Market Opportunity
                  </h3>
                  <p className="text-gray-600">
                    Addressing significant pain points in markets with billion-dollar+ potential, 
                    where AI can create substantial value and competitive advantages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}