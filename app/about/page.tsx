'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SectionHeader, StatCard } from '@/components/cards'
import Image from 'next/image'

export default function About() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto">
<h1 className="text-5xl md:text-6xl font-bold mb-6">About</h1>
          <p className="text-xl text-slate-100">
            A premium construction and import/export company delivering excellence across Nigeria.
          </p>
        </div>
      </section>

      {/* Company Profile */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                SUL-UMMA Global Nigeria Limited was born in January 2020 with a single mission — to raise the standard of construction, trade, and supply services in Nigeria.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                From our base in Kano State, we have grown steadily, earning the trust of clients through consistent delivery, transparency, and professionalism. Our team brings decades of combined experience across construction, logistics, and international trade — making us equipped to handle projects of any scale.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every contract we take on is more than a transaction. It is a commitment — to quality, to timely delivery, and to the communities we serve across Nigeria.
              </p>
            </div>
            <div className="relative h-96">
              <Image
src="/about2.jpg"
                alt="About our company"
                width={500}
                height={400}
                className="rounded-lg object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-12 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg border border-border p-8">
              <h3 className="text-lg font-bold text-foreground mb-4">Company Information</h3>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li>
                  <strong className="text-foreground">Registered Name:</strong><br />
                  SUL-UMMA Global Nigeria Limited
                </li>
                <li>
                  <strong className="text-foreground">RC Number:</strong><br />
                  1650328
                </li>
                <li>
                  <strong className="text-foreground">Date of Incorporation:</strong><br />
                  15th January 2020
                </li>
                <li>
                  <strong className="text-foreground">Headquarters:</strong><br />
                  272 Maiduguri Road, Kano State, Nigeria
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg border border-border p-8">
              <h3 className="text-lg font-bold text-foreground mb-4">Business Mandate</h3>
              <ul className="space-y-3">
                {[
                  'Construction and General Contract',
                  'Import and Export Sales',
                  'Supply and Distribution',
                  'Business Services',
                ].map((mandate, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-secondary font-bold mt-1">✓</span>
                    <span className="text-muted-foreground text-sm">{mandate}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Our Core Values"
            subtitle="The principles that guide our operations"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Excellence',
                description: 'We maintain the highest standards in all our operations, from project execution to customer service.',
              },
              {
                title: 'Integrity',
                description: 'We conduct business with honesty, transparency, and respect for all stakeholders.',
              },
              {
                title: 'Reliability',
                description: 'We deliver on our commitments and meet project deadlines without compromising quality.',
              },
              {
                title: 'Innovation',
                description: 'We embrace modern technologies and approaches to improve efficiency and service delivery.',
              },
            ].map((value, idx) => (
              <div key={idx} className="border-l-4 border-secondary pl-6">
                <h3 className="text-lg font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Key Achievements"
            subtitle="Recognition of our commitment to excellence"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <StatCard number="50+" label="Projects Completed" />
<StatCard number="100+" label="Team Members" />
            <StatCard number="98%" label="On-Time Delivery" />
            <StatCard number="95%" label="Client Satisfaction" />
          </div>

          <p className="text-center text-muted-foreground max-w-2xl mx-auto">
            Our track record demonstrates our commitment to quality, reliability, and customer satisfaction. We continue to set industry standards and build lasting partnerships with our clients.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
