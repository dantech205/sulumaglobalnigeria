'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { TeamCard, SectionHeader } from '@/components/cards'

const teamMembers = [
  {
    id: 1,
    name: 'Chief Executive Officer',
    role: 'CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Managing Director',
    role: 'Managing Director',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'Chief Financial Officer',
    role: 'CFO',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Chief Procurement Officer',
    role: 'CPO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 5,
    name: 'Director of Operations',
    role: 'Operations Director',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    id: 6,
    name: 'Finance Director',
    role: 'Finance Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    id: 7,
    name: 'Transport Manager',
    role: 'Transport Manager',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 8,
    name: 'Production Manager',
    role: 'Production Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    id: 9,
    name: 'Store Manager',
    role: 'Store Manager',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    id: 10,
    name: 'Human Resources Manager',
    role: 'HR Manager',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 11,
    name: 'Legal Officer',
    role: 'Legal Officer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    id: 12,
    name: 'Administrative Officer',
    role: 'Administrative Officer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
]

export default function Team() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Team</h1>
          <p className="text-xl text-slate-100">
            Experienced professionals committed to excellence
          </p>
        </div>
      </section>

      {/* Leadership Overview */}
      <section className="py-12 px-4 bg-white border-b border-border">
        <div className="max-w-4xl mx-auto">
          <p className="text-muted-foreground text-center max-w-2xl mx-auto leading-relaxed">
            Our leadership team brings decades of combined experience in construction, international trade, and supply chain management. Each member is dedicated to delivering excellence and driving our company&apos;s mission forward.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Meet Our Team"
            subtitle="Dedicated professionals across all departments"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <TeamCard
                key={member.id}
                name={member.name}
                role={member.role}
                image={member.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Our Departments"
            subtitle="Specialized teams working towards organizational excellence"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Executive Leadership',
                description: 'CEO, Managing Director, and Chief Officers setting strategic direction and governance.',
              },
              {
                title: 'Operations',
                description: 'Managing construction projects, worksites, and operational excellence across all divisions.',
              },
              {
                title: 'Finance & Procurement',
                description: 'Ensuring financial health, budgeting, and procurement of high-quality materials and services.',
              },
              {
                title: 'Administration & Support',
                description: 'HR, Legal, and Administrative functions supporting smooth organizational operations.',
              },
              {
                title: 'Logistics & Transport',
                description: 'Managing fleet, distribution, and supply chain operations across Nigeria.',
              },
              {
                title: 'Production & Inventory',
                description: 'Production management and store operations ensuring product availability and quality.',
              },
            ].map((dept, idx) => (
              <div key={idx} className="border-l-4 border-secondary pl-6">
                <h3 className="text-lg font-bold text-foreground mb-3">{dept.title}</h3>
                <p className="text-muted-foreground text-sm">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Culture */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Our Culture"
            subtitle="Values that drive our team"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Collaboration',
                description: 'We work together seamlessly across departments to achieve shared goals and support each other.',
              },
              {
                title: 'Professional Development',
                description: 'We invest in training and development to help our team members grow professionally.',
              },
              {
                title: 'Safety & Wellness',
                description: 'Employee safety and well-being are paramount in all our operations and initiatives.',
              },
              {
                title: 'Integrity & Ethics',
                description: 'We conduct ourselves with the highest standards of integrity and professional ethics.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-border">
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
