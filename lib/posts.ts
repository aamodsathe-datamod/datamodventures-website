export type BlogPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  content: string
  author: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'hello-world',
    slug: 'hello-world',
    title: 'Hello, World.',
    excerpt: 'Every great journey begins with a single step—or in the world of code, a simple line of output: "Hello, World." Today, we are quietly bringing DataMod Ventures online.',
    date: '2025-12-31',
    readTime: '2 min',
    category: 'Announcement',
    author: 'The DataMod Team',
    content: `
    ![New Beginnings](/datamod_first_post.png)
    Every great journey begins with a single step—or in the world of code, a simple line of output: **"Hello, World."**

    Today, we are quietly bringing **DataMod Ventures** online.

For the past few months, we have been operating in the background—meeting founders, refining our thesis, and listening to the market. We have been deliberate about our pace. In an industry often defined by noise and speed, we chose signal and precision.

We are building DataMod Ventures with a singular belief: **The next generation of category-defining AI companies will be born in India, but they will be built for the world.**

This website you are looking at now is the first piece of our digital infrastructure. It is designed to be more than just a brochure; it is a workspace. For founders, it is a streamlined gateway to share your vision with us. For our Limited Partners, it is a transparent window into the portfolio we are constructing together.

We are currently operating in stealth as we finalize our fund structure and capital base. However, the work hasn't stopped. **December** was a month of intense connection-building, and as we head into **January 2026**, we are shifting gears.

The "India-to-Global" opportunity in AI is not coming; it is already here. We are just here to build the bridge.

Stay tuned.

\- *The DataMod Team*`
  }
]