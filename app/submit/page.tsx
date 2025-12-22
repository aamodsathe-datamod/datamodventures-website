'use client'

import { useState, useEffect } from 'react'
import { trackEvent } from '../../lib/analytics'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'

export default function Submit() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const [formData, setFormData] = useState({
    founder_name: '',
    founder_email: '',
    company_name: '',
    company_stage: '',
    company_website: '',
    founder_linkedin: '',
    company_location: '',
    video_url: '',
    deck_link: '',
    description: '',
  })

  useEffect(() => {
    trackEvent('page_view', { page: 'submit' })
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    if (!formData.founder_name.trim()) return 'Founder name is required'
    if (!formData.founder_email.trim()) return 'Email is required'
    if (!formData.company_name.trim()) return 'Company name is required'
    if (!formData.founder_linkedin.trim()) return 'Founder LinkedIn profiles are required'
    if (!formData.company_location.trim()) return 'Company location is required'
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.founder_email)) return 'Please enter a valid email address'
    
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate form
    const validationError = validateForm()
    if (validationError) {
      setErrorMessage(validationError)
      setSubmitStatus('error')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Submission failed')
      }

      setSubmitStatus('success')
      trackEvent('form_submit', { 
        form_type: 'startup_submission',
        company_name: formData.company_name,
        company_stage: formData.company_stage 
      })

      // Reset form
      setFormData({
        founder_name: '',
        founder_email: '',
        company_name: '',
        company_stage: '',
        company_website: '',
        founder_linkedin: '',
        company_location: '',
        video_url: '',
        deck_link: '',
        description: '',
      })

    } catch (error) {
      console.error('Submission error:', error)
      setSubmitStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <CheckCircle className="text-green-500 w-16 h-16 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-datamod-navy mb-4">
            Submission Received!
          </h1>
          <p className="text-gray-600 mb-6">
            Thank you for submitting your startup. We'll review your application and 
            get back to you within 1-2 weeks if there's a potential fit.
          </p>
          <button
            onClick={() => setSubmitStatus('idle')}
            className="bg-datamod-orange hover:bg-datamod-orange/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Submit Another Startup
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-datamod-navy mb-6">
              Submit Your Startup
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Are you an ambitious AI founder based in India looking to scale in the US? 
              We want to hear from you. Share your vision and let's explore how we can help fuel your growth.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Message */}
              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="text-red-500 w-5 h-5 mt-0.5 flex-shrink-0" />
                  <p className="text-red-700">{errorMessage}</p>
                </div>
              )}

              {/* Founder Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="founder_name" className="block text-sm font-semibold text-datamod-navy mb-2">
                    Founder Name *
                  </label>
                  <input
                    type="text"
                    id="founder_name"
                    name="founder_name"
                    required
                    value={formData.founder_name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="founder_email" className="block text-sm font-semibold text-datamod-navy mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="founder_email"
                    name="founder_email"
                    required
                    value={formData.founder_email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Company Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company_name" className="block text-sm font-semibold text-datamod-navy mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="company_name"
                    name="company_name"
                    required
                    value={formData.company_name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                    placeholder="Your startup name"
                  />
                </div>

                <div>
                  <label htmlFor="company_stage" className="block text-sm font-semibold text-datamod-navy mb-2">
                    Company Stage
                  </label>
                  <select
                    id="company_stage"
                    name="company_stage"
                    value={formData.company_stage}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                  >
                    <option value="">Select stage</option>
                    <option value="idea">Idea Stage</option>
                    <option value="pre-seed">Pre-Seed</option>
                    <option value="seed">Seed</option>
                    <option value="series-a">Series A</option>
                    <option value="series-b">Series B+</option>
                  </select>
                </div>
              </div>

              {/* Additional Company Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company_website" className="block text-sm font-semibold text-datamod-navy mb-2">
                    Company Website
                  </label>
                  <input
                    type="url"
                    id="company_website"
                    name="company_website"
                    value={formData.company_website}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                    placeholder="https://yourcompany.com"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Optional - your company website or landing page
                  </p>
                </div>

                <div>
                  <label htmlFor="company_location" className="block text-sm font-semibold text-datamod-navy mb-2">
                    Company Location *
                  </label>
                  <input
                    type="text"
                    id="company_location"
                    name="company_location"
                    required
                    value={formData.company_location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                    placeholder="e.g., Bangalore, India"
                  />
                </div>
              </div>

              {/* Founder LinkedIn */}
              <div>
                <label htmlFor="founder_linkedin" className="block text-sm font-semibold text-datamod-navy mb-2">
                  Founder LinkedIn Profiles *
                </label>
                <input
                  type="text"
                  id="founder_linkedin"
                  name="founder_linkedin"
                  required
                  value={formData.founder_linkedin}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                  placeholder="https://linkedin.com/in/founder1, https://linkedin.com/in/founder2"
                />
                <p className="text-sm text-gray-500 mt-1">
                  All founders' LinkedIn profiles, separated by commas
                </p>
              </div>

              {/* Media Links */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="video_url" className="block text-sm font-semibold text-datamod-navy mb-2">
                    1-Minute Pitch Video
                  </label>
                  <input
                    type="url"
                    id="video_url"
                    name="video_url"
                    value={formData.video_url}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                    placeholder="YouTube or Vimeo URL"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Upload to YouTube/Vimeo and share the link
                  </p>
                </div>

                <div>
                  <label htmlFor="deck_link" className="block text-sm font-semibold text-datamod-navy mb-2">
                    Pitch Deck or Document
                  </label>
                  <input
                    type="url"
                    id="deck_link"
                    name="deck_link"
                    value={formData.deck_link}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                    placeholder="Google Drive, Dropbox, or Docsend link"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Share a public link to your deck
                  </p>
                </div>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-semibold text-datamod-navy mb-2">
                  Tell us about your startup
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-datamod-orange focus:border-transparent"
                  placeholder="Describe your AI solution, target market, traction, and US go-to-market strategy..."
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-datamod-orange hover:bg-datamod-orange/90 disabled:bg-gray-400 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application
                      <Send size={20} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-slate-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-datamod-navy mb-4">What happens next?</h3>
            <div className="space-y-3 text-gray-600">
              <p>• <strong>Review:</strong> We'll review your submission within 1-2 weeks</p>
              <p>• <strong>Initial Call:</strong> If there's potential fit, we'll schedule a 30-minute call</p>
              <p>• <strong>Deep Dive:</strong> Detailed discussion about your technology, market, and vision</p>
              <p>• <strong>Decision:</strong> Investment decision and partnership terms</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}