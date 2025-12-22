import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Basic validation
    if (!body.founder_name || !body.founder_email || !body.company_name || !body.founder_linkedin || !body.company_location) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.founder_email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Get client IP and user agent for analytics
    const clientIP = request.headers.get('x-forwarded-for') || 
                     request.headers.get('x-real-ip') || 
                     'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Prepare data for insertion
    const submissionData = {
      founder_name: body.founder_name.trim(),
      founder_email: body.founder_email.toLowerCase().trim(),
      company_name: body.company_name.trim(),
      company_stage: body.company_stage || '',
      company_website: body.company_website?.trim() || null,
      founder_linkedin: body.founder_linkedin.trim(),
      company_location: body.company_location.trim(),
      video_url: body.video_url?.trim() || null,
      deck_link: body.deck_link?.trim() || null,
      description: body.description?.trim() || '',
      ip_address: clientIP,
      user_agent: userAgent,
    }

    // Insert into Supabase
    const { data, error } = await supabase
      .from('submissions')
      .insert([submissionData])
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Database error occurred' },
        { status: 500 }
      )
    }

    // Optional: Send notification email (implement later)
    // await sendNotificationEmail(submissionData)

    return NextResponse.json(
      { 
        message: 'Submission received successfully',
        id: data[0].id 
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}