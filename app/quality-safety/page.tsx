'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SectionHeader } from '@/components/cards'
import Image from 'next/image'

export default function QualitySafety() {
  const tabs = [
    {
      title: 'Quality Assurance & Control',
      icon: '✓',
      description: 'Our commitment to excellence and continuous improvement',
      details: [
        'Rigorous quality control at every stage of project execution',
        'Regular inspections and testing to ensure compliance with standards',
        'Commitment to project completion on time and within budget',
        'Continuous improvement processes and lessons learned systems',
        'ISO certifications and adherence to international best practices',
        'Client satisfaction feedback mechanisms and responsiveness',
      ],
    },
    {
      title: 'Health & Safety',
      icon: '🛡️',
      description: 'Protecting our employees and communities',
      details: [
        'Comprehensive health and safety policies for all operations',
        'Regular safety training and awareness programs for staff',
        'Safety equipment and protective measures on all worksites',
        'Workmen compensation insurance for all employees',
        'Incident reporting and investigation systems',
        'Regular safety audits and compliance monitoring',
      ],
    },
    {
      title: 'Environmental Policy',
      icon: '🌱',
      description: 'Sustainable practices and environmental responsibility',
      details: [
        'Compliance with environmental protection legislation',
        'Waste management and recycling programs',
        'Minimization of environmental impact from operations',
        'Use of sustainable materials and methods where possible',
        'Environmental performance monitoring and reporting',
        'Commitment to reducing carbon footprint',
      ],
    },
  ]

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Quality & Safety</h1>
          <p className="text-xl text-slate-100">
            Our unwavering commitment to excellence, safety, and sustainability
          </p>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Three Pillars"
            subtitle="Integrated approach to quality, safety, and sustainability"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tabs.map((tab, idx) => (
              <div key={idx} className="bg-gradient-to-br from-slate-50 to-white rounded-lg border-2 border-border p-8 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{tab.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{tab.title}</h3>
                <p className="text-muted-foreground mb-6">{tab.description}</p>
                <ul className="space-y-3">
                  {tab.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-secondary font-bold mt-0.5">•</span>
                      <span className="text-sm text-muted-foreground">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance Details */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96">
              <Image
src="/qrt.jpg"
                alt="Quality assurance"
                width={500}
                height={400}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Quality Assurance & Control</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Quality is not an afterthought at SUL-UMMA—it&apos;s embedded in every process. We maintain rigorous quality control standards across all project phases, from planning through completion.
              </p>

              <div className="space-y-4">
                <div className="bg-white rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">Our Approach</h4>
                  <p className="text-sm text-muted-foreground">
                    We implement comprehensive quality management systems that ensure every project meets or exceeds client expectations and regulatory requirements.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">On-Time Delivery</h4>
                  <p className="text-sm text-muted-foreground">
                    Our 98% on-time delivery rate reflects our commitment to professional project management and reliable execution.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">Continuous Improvement</h4>
                  <p className="text-sm text-muted-foreground">
                    We actively learn from each project, documenting lessons and implementing improvements to enhance future performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health & Safety Details */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold text-foreground mb-6">Health & Safety</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                The safety and well-being of our employees, contractors, and the communities we work in are paramount. We maintain comprehensive health and safety programs across all operations.
              </p>

              <div className="space-y-4">
                <div className="bg-slate-50 rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">Safety First Culture</h4>
                  <p className="text-sm text-muted-foreground">
                    Every employee is trained in safety protocols, and we maintain a culture where safety concerns are immediately addressed.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">Workmen Compensation Insurance</h4>
                  <p className="text-sm text-muted-foreground">
                    All employees are covered by comprehensive workmen compensation insurance for protection against workplace incidents.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">Regular Training Programs</h4>
                  <p className="text-sm text-muted-foreground">
                    Ongoing safety awareness and training programs ensure our team stays updated on best practices and regulatory requirements.
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 relative h-96">
              <Image
src="/health.jpg"
                alt="Safety operations"
                width={500}
                height={400}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Policy Details */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96">
              <Image
src="/sub.jpg"
                alt="Environmental commitment"
                width={500}
                height={400}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Environmental Policy</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We recognize our responsibility to protect the environment. Our operations comply with all environmental legislation and we actively work to minimize our environmental impact.
              </p>

              <div className="space-y-4">
                <div className="bg-white rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">Legislative Compliance</h4>
                  <p className="text-sm text-muted-foreground">
                    All operations are conducted in full compliance with environmental protection laws and regulations.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">Waste Management</h4>
                  <p className="text-sm text-muted-foreground">
                    We implement comprehensive waste management and recycling programs to minimize environmental impact.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-6 border border-border">
                  <h4 className="font-bold text-foreground mb-2">Sustainability Commitment</h4>
                  <p className="text-sm text-muted-foreground">
                    We continuously seek ways to reduce our carbon footprint and promote sustainable practices across operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standards & Certifications */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Our Standards & Certifications"
            subtitle="Recognition of our commitment to excellence"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                standard: 'Quality Management',
                description: 'Adherence to international quality standards and best practices in project execution.',
              },
              {
                standard: 'Health & Safety Standards',
                description: 'Compliance with occupational health and safety regulations and guidelines.',
              },
              {
                standard: 'Environmental Standards',
                description: 'Meeting environmental protection requirements and sustainable development goals.',
              },
              {
                standard: 'Professional Excellence',
                description: 'Commitment to continuous improvement and professional development of personnel.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border-l-4 border-primary p-8">
                <h3 className="text-lg font-bold text-foreground mb-3">{item.standard}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
