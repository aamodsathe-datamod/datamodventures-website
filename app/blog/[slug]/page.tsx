'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react'
import { BLOG_POSTS } from '../../../lib/posts'
import ReactMarkdown from 'react-markdown'

export default function BlogPost() {
  const params = useParams()
  const slug = params.slug

  const post = BLOG_POSTS.find(p => p.slug === slug)

  if (!post) {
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
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
              <span className="bg-datamod-orange/10 text-datamod-orange px-3 py-1 rounded-full font-medium">
                {post.category}
              </span>
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={16} />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-1">
                 <User size={16} />
                 <span>{post.author}</span>
              </div>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold text-datamod-navy mb-4 leading-tight">
              {post.title}
            </h1>
          </header>

          <div className="prose prose-lg max-w-none text-gray-600 prose-headings:text-datamod-navy prose-a:text-datamod-orange hover:prose-a:text-datamod-orange/80 prose-strong:text-datamod-navy prose-img:rounded-xl prose-img:shadow-lg">
             <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </article>
      </div>
    </div>
  )
}