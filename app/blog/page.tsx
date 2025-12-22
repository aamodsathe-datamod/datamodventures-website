'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { trackEvent } from '../../lib/analytics'
import { Calendar, ArrowRight, Clock } from 'lucide-react'

// This will be replaced with dynamic blog posts from markdown files or CMS
const PLACEHOLDER_POSTS = [
  {
    id: 'coming-soon',
    title: 'Blog Coming Soon',
    excerpt: 'We\'re preparing insightful content about AI investing, founder stories, and market trends. Stay tuned for our first posts!',
    date: '2025-01-01',
    readTime: '1 min',
    category: 'Announcement',
    slug: 'coming-soon'
  }
]

export default function Blog() {
  useEffect(() => {
    trackEvent('page_view', { page: 'blog' })
  }, [])

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-datamod-navy mb-6">
              DataMod Ventures Blog
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Insights on AI investing, founder stories, market trends, and the future of 
              India's AI ecosystem in global markets.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PLACEHOLDER_POSTS.map((post) => (
              <article 
                key={post.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-200"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="bg-datamod-orange/10 text-datamod-orange px-2 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-datamod-navy mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-datamod-orange hover:text-datamod-orange/80 font-medium flex items-center gap-1 transition-colors"
                    onClick={() => trackEvent('blog_post_click', { post_id: post.id, post_title: post.title })}
                  >
                    Read More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Coming Soon Message */}
          <div className="text-center mt-16">
            <div className="bg-slate-50 rounded-2xl p-12 max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-datamod-navy mb-4">
                More Content Coming Soon
              </h2>
              <p className="text-gray-600 mb-6">
                We're working on creating valuable content about AI investing, startup ecosystems, 
                and the unique opportunities in India-to-US market expansion. 
              </p>
              <p className="text-gray-600">
                Topics we'll cover include founder interviews, market analysis, investment insights, 
                and tactical advice for AI startups scaling internationally.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}