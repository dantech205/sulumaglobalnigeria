'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SectionHeader } from '@/components/cards'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    console.log('[v0] Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: 'general', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const contactInfo = [
    {
      icon: '📞',
      label: 'Phone',
      value: '+234 706 848 7337',
      link: 'tel:+2347068487337',
    },
    {
      icon: '📧',
      label: 'Email',
      value: 'sulummaglobal@gmail.com',
      link: 'mailto:sulummaglobal@gmail.com',
    },
    {
      icon: '📍',
      label: 'Address',
      value: '272 Maiduguri Road, Kano State, Nigeria',
      link: '#',
    },
    {
      icon: '🏢',
      label: 'RC Number',
      value: '1650328',
      link: '#',
    },
  ]

  const subjects = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'construction', label: 'Construction Services' },
    { value: 'import-export', label: 'Import/Export Services' },
    { value: 'supply', label: 'Supply & Distribution' },
    { value: 'partnership', label: 'Partnership Opportunity' },
    { value: 'other', label: 'Other' },
  ]

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get In Touch</h1>
          <p className="text-xl text-slate-100">
            Let&apos;s discuss your project needs and how we can help
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Contact Information"
            subtitle="Multiple ways to reach out to us"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((info, idx) => (
              <a
                key={idx}
                href={info.link}
                className="bg-slate-50 rounded-lg border border-border p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{info.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{info.label}</h3>
                <p className="text-primary font-semibold text-sm">{info.value}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <SectionHeader
                title="Send us a Message"
                subtitle="We&apos;ll get back to you as soon as possible"
              />

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {subjects.map(subj => (
                      <option key={subj.value} value={subj.value}>
                        {subj.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Tell us about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:opacity-90 text-white font-semibold py-3 rounded-lg transition-opacity flex items-center justify-center gap-2"
                >
                  {submitted ? 'Message Sent!' : 'Send Message'}
                </button>

                {submitted && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 text-sm font-semibold">
                      Thank you for your message! We&apos;ll be in touch shortly.
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* Contact Details & Map */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Office Location</h3>
                <div className="bg-white rounded-lg border border-border overflow-hidden mb-6">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3927.6234844343284!2d8.489168!3d12.002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11b3d8b9b5b5b5b5%3A0x5b5b5b5b5b5b5b5b!2s272%20Maiduguri%20Rd%2C%20Kano!5e0!3m2!1sen!2sng!4v1234567890"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className="bg-white rounded-lg border border-border p-8">
                <h4 className="text-lg font-bold text-foreground mb-6">Business Hours</h4>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-foreground">Monday - Friday</p>
                    <p className="text-muted-foreground">8:00 AM - 5:00 PM</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Saturday</p>
                    <p className="text-muted-foreground">9:00 AM - 2:00 PM</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Sunday</p>
                    <p className="text-muted-foreground">Closed</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-lg border border-primary/20 p-8">
                <h4 className="text-lg font-bold text-foreground mb-4">Quick Response</h4>
                <p className="text-muted-foreground text-sm mb-4">
                  We aim to respond to all inquiries within 24 business hours. For urgent matters, please call us directly.
                </p>
                <a
                  href="tel:+2347068487337"
                  className="inline-block bg-primary text-white font-semibold px-6 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Call Us Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Frequently Asked Questions"
            subtitle="Quick answers to common inquiries"
          />

          <div className="space-y-6">
            {[
              {
                q: 'What services does SUL-UMMA offer?',
                a: 'We provide construction and general contract, import and export sales, and supply and distribution services across Nigeria.',
              },
              {
                q: 'How can I get a quotation for your services?',
                a: 'Contact us with your project details through our contact form, phone, or email, and our team will provide a detailed quotation.',
              },
              {
                q: 'What is your response time for inquiries?',
                a: 'We typically respond to inquiries within 24 business hours. For urgent matters, please call us directly.',
              },
              {
                q: 'Do you provide services outside Kano State?',
                a: 'Yes, we serve clients across Nigeria and are expanding to additional regions. Contact us to discuss your location.',
              },
              {
                q: 'What are your payment terms?',
                a: 'Payment terms are flexible and negotiable based on the project scope. We&apos;ll discuss this during the quotation process.',
              },
              {
                q: 'Can I schedule a site visit or meeting?',
                a: 'Absolutely! Contact us to schedule a meeting or site visit with our team at your earliest convenience.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="border-l-4 border-secondary pl-6">
                <h4 className="text-lg font-bold text-foreground mb-3">{faq.q}</h4>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
