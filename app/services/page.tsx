'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ServiceCard, SectionHeader } from '@/components/cards'
import Image from 'next/image'

export default function Services() {
  const services = [
    {
      icon: '🏗️',
      title: 'Construction & General Contract',
      description: 'Comprehensive construction services including residential, commercial, and industrial projects with premium quality standards.',
      features: [
        'Infrastructure development',
        'Building construction',
        'Civil engineering works',
        'Project management',
        'Quality assurance',
        'Safety compliance',
      ],
    },
    {
      icon: '📦',
      title: 'Import & Export Sales',
      description: 'International trade solutions connecting global markets with local opportunities across West Africa.',
      features: [
        'Global sourcing',
        'Customs clearance',
        'Logistics coordination',
        'Quality inspection',
        'Documentation services',
        'Market advisory',
      ],
    },
    {
      icon: '🏪',
      title: 'Supply & Distribution',
      description: 'Reliable distribution network ensuring product availability and efficient supply chain management.',
      features: [
        'Nationwide coverage',
        'Inventory management',
        'Timely delivery',
        'Storage solutions',
        'Customer support',
        'Fleet management',
      ],
    },
  ]

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-slate-100">
            Comprehensive solutions tailored to meet your business needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="What We Offer"
            subtitle="Delivering excellence across three core business areas"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {services.map((service, idx) => (
              <ServiceCard key={idx} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Details - Construction */}
      <section className="py-20 px-4" style={{ backgroundColor: '#d6d0cc' }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-full">
              <Image
src="/contrust.jpg"
                alt="Construction work"
                width={500}
                height={400}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Construction Excellence</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our construction and general contract services span residential, commercial, and industrial projects. We deliver large-scale infrastructure development with precision engineering and premium quality standards.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'On-time project completion',
                  'Quality assurance at every stage',
                  'Safety-first operations',
                  'Professional project management',
                  'Cost-effective solutions',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-secondary font-bold">→</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details - Import/Export */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold text-foreground mb-6">Global Trade Solutions</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We facilitate seamless international trade connections, handling everything from global sourcing to final delivery. Our expertise in customs clearance and logistics ensures efficient cross-border transactions.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Access to global suppliers',
                  'Expert customs handling',
                  'Transparent pricing',
                  'Regulatory compliance',
                  'Competitive advantages',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-secondary font-bold">→</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 md:order-2 relative h-96 md:h-full">
              <Image
                src="/global.jpg"
                alt="Shipping and logistics"
                width={500}
                height={400}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Details - Supply */}
      <section className="py-20 px-4" style={{ backgroundColor: '#d6d0cc' }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-full">
              <Image
src="/delivery.jpg"
                alt="Distribution center"
                width={500}
                height={400}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Reliable Distribution</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our nationwide distribution network ensures products reach their destination efficiently and on schedule. With modern storage facilities and fleet management, we guarantee product integrity throughout the supply chain.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Nationwide delivery coverage',
                  'Real-time tracking',
                  'Secure storage facilities',
                  'Modern fleet management',
                  'Professional logistics team',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-secondary font-bold">→</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Why Choose SUL-UMMA"
            subtitle="Our commitment to excellence and customer satisfaction"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Proven Track Record',
                description: 'Over 50 completed projects with consistent quality delivery and client satisfaction.',
              },
              {
                title: 'Expert Team',
                description: 'Experienced professionals with deep expertise in construction, trade, and logistics.',
              },
              {
                title: 'Safety First',
                description: 'Comprehensive safety protocols and compliance with all regulatory requirements.',
              },
              {
                title: 'Timely Delivery',
                description: '98% on-time project completion rate with transparent project management.',
              },
              {
                title: 'Cost Effective',
                description: 'Competitive pricing without compromising on quality or service standards.',
              },
              {
                title: 'Customer Focused',
                description: 'Dedicated support team ensuring your needs are met at every stage.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 rounded-lg p-6 border border-border">
                <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
