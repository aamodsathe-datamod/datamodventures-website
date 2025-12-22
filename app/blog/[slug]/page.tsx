'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'

// This will be replaced with dynamic blog post loading
export default function BlogPost() {
  const params = useParams()
  const slug = params.slug

  // Placeholder content - will be replaced with markdown/CMS content
  if (slug === 'coming-soon') {
    return (
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Link 
            href="/blog"
            className="inline-flex items-center gap-2 text-datamod-orange hover:text-datamod-orange/80 mb-8"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </Link>

          <article>
            <header className="mb-8">
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="bg-datamod-orange/10 text-datamod-orange px-3 py-1 rounded-full font-medium">
                  Announcement
                </span>
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <span>January 1, 2025</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  <span>1 min read</span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-datamod-navy mb-4">
                Blog Coming Soon
              </h1>
            </header>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                We're excited to share that the DataMod Ventures blog is currently in development. 
                We're preparing high-quality content that will provide valuable insights for AI founders, 
                investors, and anyone interested in the intersection of Indian AI talent and global markets.
              </p>

              <h2 className="text-2xl font-bold text-datamod-navy mt-8 mb-4">What to Expect</h2>
              
              <div className="bg-slate-50 rounded-xl p-6 mb-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-datamod-orange rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Founder Stories:</strong> In-depth interviews with successful AI founders who've scaled from India to global markets</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-datamod-teal rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Market Analysis:</strong> Deep dives into AI market opportunities, trends, and emerging technologies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-datamod-orange rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Investment Insights:</strong> Our perspective on what makes AI startups investable and scalable</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-datamod-teal rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Tactical Advice:</strong> Practical guidance for founders on fundraising, scaling, and go-to-market strategies</span>
                  </li>
                </ul>
              </div>

              <p className="text-gray-600 mb-6">
                Our goal is to create content that serves the AI startup ecosystem by sharing 
                actionable insights, real experiences, and strategic perspectives that can help 
                founders build successful companies.
              </p>

              <h2 className="text-2xl font-bold text-datamod-navy mt-8 mb-4">Stay Updated</h2>
              
              <p className="text-gray-600">
                We'll be launching our first blog posts soon. In the meantime, if you're an AI founder 
                looking for investment or have questions about scaling to US markets, we encourage you 
                to <Link href="/submit" className="text-datamod-orange hover:text-datamod-orange/80 font-medium">submit your startup</Link> through 
                our application form.
              </p>
            </div>
          </article>
        </div>
      </div>
    )
  }

  // 404 for non-existent posts
  return (
    <div className="bg-white min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-datamod-navy mb-4">Blog Post Not Found</h1>
        <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
        <Link
          href="/blog"
          className="bg-datamod-orange hover:bg-datamod-orange/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
        >
          Back to Blog
        </Link>
      </div>
    </div>
  )
}