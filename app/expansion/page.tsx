'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SectionHeader } from '@/components/cards'
import Image from 'next/image'

export default function Expansion() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Expansion & Growth Vision</h1>
          <p className="text-xl text-slate-100">
            Our strategic roadmap for sustainable growth and impact
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div className="relative h-96">
              <Image
                src="/vision.jpg"
                alt="Growth vision"
                width={500}
                height={400}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Vision for Growth</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                SUL-UMMA Global is committed to sustainable growth while creating positive impact across Nigeria. Our expansion plans focus on strengthening our market position, enhancing capabilities, and contributing to national development.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We are strategically expanding our operations to serve more clients, create quality employment, and strengthen our role as a leading contractor and service provider in the West African region.
              </p>
            </div>
        </div>
        </div>
      </section>

      {/* Growth Objectives */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Expansion Objectives"
            subtitle="Our strategic growth areas and initiatives"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Market Expansion',
                description: 'Expanding operations to new geographic regions within Nigeria and neighboring countries.',
                icon: '🌍',
              },
              {
                title: 'Service Diversification',
                description: 'Adding new services and expanding existing capabilities to serve broader market needs.',
                icon: '📈',
              },
              {
                title: 'Employment Generation',
                description: 'Creating quality jobs for skilled and semi-skilled workers, contributing to economic growth.',
                icon: '👥',
              },
              {
                title: 'Economic Empowerment',
                description: 'Supporting local businesses and suppliers, fostering economic development in communities.',
                icon: '💼',
              },
              {
                title: 'Technology Integration',
                description: 'Adopting modern technologies to enhance efficiency, safety, and service quality.',
                icon: '🔧',
              },
              {
                title: 'Capacity Building',
                description: 'Investing in training and development of personnel to meet global standards.',
                icon: '📚',
              },
            ].map((obj, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-border p-8">
                <div className="text-4xl mb-4">{obj.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-3">{obj.title}</h3>
                <p className="text-muted-foreground text-sm">{obj.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Growth Timeline"
            subtitle="Our planned milestones for the next 5 years"
          />

          <div className="space-y-8">
            {[
              {
                year: 'Year 1-2',
                milestones: [
                  'Consolidate existing operations',
                  'Launch new service lines',
                  'Expand team by 25%',
                  'Establish regional office in Kaduna',
                ],
              },
              {
                year: 'Year 2-3',
                milestones: [
                  'Expand to 3 additional states',
                  'Double project portfolio',
                  'Increase team to 300+',
                  'Implement advanced project management systems',
                ],
              },
              {
                year: 'Year 3-4',
                milestones: [
                  'Regional presence in West Africa',
                  'Develop specialized divisions',
                  'Establish training academy',
                  'Achieve ISO certifications',
                ],
              },
              {
                year: 'Year 4-5',
                milestones: [
                  'Multi-regional operations',
                  'Industry leadership position',
                  '  500+ team members',
                  'Sustainable profit growth',
                ],
              },
            ].map((phase, idx) => (
              <div key={idx} className="relative pl-8 border-l-4 border-secondary">
                <div className="absolute w-4 h-4 bg-secondary rounded-full -left-2.5 top-2" />
                <h3 className="text-2xl font-bold text-foreground mb-4">{phase.year}</h3>
                <ul className="space-y-3">
                  {phase.milestones.map((milestone, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span className="text-muted-foreground">{milestone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Our Impact Commitment"
            subtitle="Positive contributions to society and economy"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                area: 'Employment Generation',
                impact: 'Creating sustainable jobs that improve livelihoods and build skills across the workforce.',
              },
              {
                area: 'Economic Development',
                impact: 'Supporting local suppliers, promoting entrepreneurship, and strengthening regional economies.',
              },
              {
                area: 'Infrastructure Development',
                impact: 'Building essential infrastructure that enhances quality of life and supports national development.',
              },
              {
                area: 'Poverty Reduction',
                impact: 'Through employment and economic opportunities, contributing to poverty alleviation efforts.',
              },
              {
                area: 'Community Engagement',
                impact: 'Supporting community development projects and promoting sustainable social responsibility.',
              },
              {
                area: 'Professional Excellence',
                impact: 'Raising standards in construction and business services, promoting best practices across sectors.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-border p-6">
                <h3 className="text-lg font-bold text-primary mb-3">{item.area}</h3>
                <p className="text-muted-foreground text-sm">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Priorities */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Strategic Priorities"
            subtitle="Key focus areas driving our expansion"
          />

          <div className="space-y-6">
            {[
              {
                priority: 'Quality Excellence',
                details: 'Maintaining the highest standards in all projects and services, investing in quality assurance systems.',
              },
              {
                priority: 'Innovation & Technology',
                details: 'Leveraging modern technologies to improve efficiency, safety, and service delivery capabilities.',
              },
              {
                priority: 'Human Capital Development',
                details: 'Investing in training, skills development, and career advancement for our workforce.',
              },
              {
                priority: 'Financial Sustainability',
                details: 'Ensuring profitable growth while maintaining conservative financial management practices.',
              },
              {
                priority: 'Stakeholder Value',
                details: 'Creating lasting value for clients, employees, suppliers, and communities we serve.',
              },
              {
                priority: 'Environmental & Social Responsibility',
                details: 'Adopting sustainable practices and contributing positively to environmental and social development.',
              },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-border pb-6 last:border-b-0">
                <h3 className="text-lg font-bold text-foreground mb-2">{item.priority}</h3>
                <p className="text-muted-foreground">{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
