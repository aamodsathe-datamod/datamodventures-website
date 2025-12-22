# DataMod Ventures Website

Official website for DataMod Ventures - Investing in India's AI Revolution.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Database:** Supabase
- **Hosting:** Vercel
- **Analytics:** Vercel Analytics + Custom tracking
- **Language:** TypeScript

## 🛠️ Setup

1. **Clone the repository:**
   ```bash
   git clone git@github.com-vc:[your-username]/datamod-ventures-website.git
   cd datamod-ventures-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your Supabase credentials in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── blog/              # Blog (ready for Phase 2)
│   ├── submit/            # Startup submission form
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
├── lib/                   # Utility functions
├── public/                # Static assets
└── styles/                # Global styles
```

## 🗄️ Database Schema

**Submissions Table:**
```sql
CREATE TABLE submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  founder_name TEXT NOT NULL,
  founder_email TEXT NOT NULL,
  company_name TEXT NOT NULL,
  company_stage TEXT,
  video_url TEXT,
  deck_link TEXT,
  description TEXT,
  status TEXT DEFAULT 'new',
  ip_address INET,
  user_agent TEXT
);
```

## 🎯 Features

- **Homepage:** Investment thesis and DataMod branding
- **About:** Founding partner profile (stealth mode)
- **Submission Form:** Secure startup application with Supabase
- **Blog Structure:** Ready for content (Phase 2)
- **Analytics:** Vercel Analytics + custom tracking
- **Mobile Responsive:** Optimized for all devices
- **SEO Optimized:** Meta tags, structured data

## 🚀 Deployment

Deployed automatically to Vercel when pushing to the main branch.

**Manual deployment:**
```bash
npm run build
```

## 🔐 Security Features

- Row Level Security (RLS) on Supabase
- Input validation and sanitization
- CSRF protection
- Environment variables for sensitive data
- No secrets in source code

## 🔄 Future Roadmap

**Phase 2 (Blog):**
- Markdown-based blog system
- SEO optimization for content
- Author profiles and categories

**Phase 3 (AI Processing):**
- Automated application analysis
- AI-powered insights generation
- Document processing pipeline

**Phase 4 (LP Portal):**
- Secure authentication system
- Document management
- Portfolio tracking
- Investor dashboard

## 📊 Analytics

- **Vercel Analytics:** Built-in web analytics
- **Custom Events:** Tracked via `/api/track`
- **Future:** Integration with GCP for custom analytics

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

© 2025 DataMod Ventures. All rights reserved.