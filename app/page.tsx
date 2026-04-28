'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ServiceCard, SectionHeader, StatCard } from '@/components/cards'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Play, ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react'

const heroImages = [
  { url: '/hero3.jpg', alt: 'Construction excellence' },
  { url: '/hero4.jpg', alt: 'Industrial operations' },
  { url: '/herro6.jpg', alt: 'Premium services' },
  { url: '/hero1.jpg', alt: 'Global network' },
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlay])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
    setIsAutoPlay(false)
  }

  return (
    <main className="min-h-screen flex flex-col overflow-hidden">
      <Navbar />

      {/* Hero Section - Full Screen Modern Design */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="object-cover"
                priority={index === 0}
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 w-fit hover:bg-white/20 transition-colors cursor-default">
                <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                <span className="text-sm font-semibold">Leading Construction & Supply Solutions</span>
              </div>

              {/* Main Heading */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
                  Building Nigeria&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">Future</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-lg">
                  Premier general contract, import/export, and supply services delivering excellence across Nigeria. Your trusted partner since 2020.
                </p>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-6 pt-4">
                <div className="space-y-1">
                  <p className="text-sm text-slate-300 font-medium">Established</p>
                  <p className="text-3xl font-bold">2020</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-slate-300 font-medium">Team Members</p>
                  <p className="text-3xl font-bold">200+</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-slate-300 font-medium">Projects Done</p>
                  <p className="text-3xl font-bold">50+</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-orange-500 hover:from-secondary/90 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-secondary/50"
                >
                  Explore Services
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold py-4 px-8 rounded-lg border border-white/20 transition-all duration-300"
                >
                  <Play size={20} />
                  View Projects
                </Link>
              </div>

              {/* Company Info */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-sm text-slate-300 mb-2 font-medium">RC: 1650328 | Kano, Nigeria</p>
              </div>
            </div>

            {/* Right Side - Floating Cards */}
            <div className="hidden lg:flex items-center justify-center relative h-full">
              {/* Floating Cards */}
              <div className="space-y-4 w-full max-w-sm">
                <div className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-secondary/20 hover:-translate-y-1 cursor-default">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-orange-400 flex items-center justify-center flex-shrink-0">
                      <TrendingUp size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">Growth Focused</h3>
                      <p className="text-slate-300 text-sm mt-1">Expanding operations across Nigeria and West Africa</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-secondary/20 hover:-translate-y-1 cursor-default">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#296eb6] to-secondary flex items-center justify-center flex-shrink-0">
                      <Shield size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">Quality Assured</h3>
                      <p className="text-slate-300 text-sm mt-1">Premium standards in every project and service</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-secondary/20 hover:-translate-y-1 cursor-default">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-secondary flex items-center justify-center flex-shrink-0">
                      <Zap size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">Quick Turnaround</h3>
                      <p className="text-slate-300 text-sm mt-1">Efficient delivery without compromising quality</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6">
          {/* Prev Button */}
          <button
            onClick={prevSlide}
            className="group p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 hover:shadow-lg"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>

          {/* Slide Indicators */}
          <div className="flex gap-3">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index)
                  setIsAutoPlay(false)
                }}
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide
                    ? 'w-8 h-2 bg-white'
                    : 'w-2 h-2 bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="group p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 hover:shadow-lg"
            aria-label="Next slide"
          >
            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
src="/abt.jpg"
                alt="SUL-UMMA Global"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div>
                <span className="inline-block text-secondary font-bold text-sm mb-2">ABOUT US</span>
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  Trusted Partner for Excellence
                </h2>
              </div>

              <p className="text-lg text-foreground/70 leading-relaxed">
SUL-UMMA Global Nigeria Limited is a CAC-registered company delivering premium construction, import/export, and supply services across Nigeria. Founded in 2020 and headquartered in Kano State, we combine professional expertise with a commitment to quality — building projects and partnerships that last.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 border border-border">
                  <p className="text-sm text-foreground/60 mb-1">Head Office</p>
                  <p className="font-bold text-foreground">No. 272 Maiduguri Road, Kano</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-border">
                  <p className="text-sm text-foreground/60 mb-1">Contact</p>
                  <p className="font-bold text-foreground">+2347068487337</p>
                </div>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
              >
                Learn More About Us
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values - Enhanced */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Guiding Principles"
            subtitle="Mission, Vision & Core Values"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {/* Mission */}
            <div className="group relative overflow-hidden rounded-2xl border border-border hover:border-secondary transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 group-hover:from-primary/10 group-hover:to-primary/20 transition-colors" />
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors" />
              <div className="relative p-10 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
                <p className="text-foreground/70 leading-relaxed">
                  To provide quality services of the highest professional standards in construction, import/export, and supply businesses, developing technologies that enable us to serve the market effectively.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="group relative overflow-hidden rounded-2xl border border-border hover:border-secondary transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-secondary/10 group-hover:from-secondary/10 group-hover:to-secondary/20 transition-colors" />
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/10 rounded-full group-hover:bg-secondary/20 transition-colors" />
              <div className="relative p-10 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
                <p className="text-foreground/70 leading-relaxed">
                  To lead in building and construction development by delivering premium products and services while maintaining high social and environmental responsibility for all stakeholders.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="group relative overflow-hidden rounded-2xl border border-border hover:border-secondary transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-[#296eb6]/5 to-[#296eb6]/10 group-hover:from-[#296eb6]/10 group-hover:to-[#296eb6]/20 transition-colors" />
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#296eb6]/10 rounded-full group-hover:bg-[#296eb6]/20 transition-colors" />
              <div className="relative p-10 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#296eb6]/20 flex items-center justify-center">
                  <span className="text-2xl">⭐</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground">Core Values</h3>
                <ul className="space-y-3 text-sm text-foreground/70">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">▸</span>
                    <span>Corporate Governance & Integrity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">▸</span>
                    <span>Excellence & Professionalism</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-1">▸</span>
                    <span>Customer Advocacy</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Modern Cards */}
      <section className="py-24 px-4 bg-[#d4cecb]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Services"
            subtitle="Comprehensive solutions tailored for your success"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 mb-12">
            <ServiceCard
              icon="🏗️"
              title="Construction & General Contract"
              description="Large-scale construction projects with premium quality standards and timely delivery."
              features={[
                'Infrastructure development',
                'Building construction',
                'Project management',
                'Quality assurance',
              ]}
            />
            <ServiceCard
              icon="📦"
              title="Import & Export Sales"
              description="International trade solutions connecting global markets with local opportunities."
              features={[
                'Global sourcing',
                'Customs clearance',
                'Logistics coordination',
                'Quality inspection',
              ]}
            />
            <ServiceCard
              icon="🏪"
              title="Supply & Distribution"
              description="Reliable distribution network ensuring product availability across Nigeria."
              features={[
                'Nationwide coverage',
                'Inventory management',
                'Timely delivery',
                'Customer support',
              ]}
            />
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold py-4 px-10 rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects - Interactive Grid */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Featured Projects"
            subtitle="Showcase of our successful completions"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 mb-12">
            {[
              { i: 1, src: '/contrust.jpg' },
              { i: 2, src: '/global.jpg', title: 'Global Trade Solutions' },
              { i: 3, src: '/delivery.jpg', title: 'Reliable Distribution' },
            ].map(({ i, src, title }) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl h-80">
                <Image
                  src={src}
                  alt={`Project ${i}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <p className="text-sm font-semibold text-secondary mb-2">PROJECT {i}</p>
                  <h3 className="text-xl font-bold mb-2">{title || 'Construction Excellence'}</h3>
                  <p className="text-sm text-slate-200 mb-4">Premium quality project delivery</p>
                  <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold hover:gap-3 transition-all">
                    Learn More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold py-4 px-10 rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section - Modern */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-3 group cursor-default">
              <div className="text-5xl md:text-6xl font-bold text-primary group-hover:text-secondary transition-colors">50+</div>
              <p className="text-lg text-foreground/70 font-semibold">Projects Completed</p>
            </div>
            <div className="text-center space-y-3 group cursor-default">
              <div className="text-5xl md:text-6xl font-bold text-primary group-hover:text-secondary transition-colors">200+</div>
              <p className="text-lg text-foreground/70 font-semibold">Team Members</p>
            </div>
            <div className="text-center space-y-3 group cursor-default">
              <div className="text-5xl md:text-6xl font-bold text-primary group-hover:text-secondary transition-colors">4+</div>
              <p className="text-lg text-foreground/70 font-semibold">Years Operating</p>
            </div>
            <div className="text-center space-y-3 group cursor-default">
              <div className="text-5xl md:text-6xl font-bold text-primary group-hover:text-secondary transition-colors">98%</div>
              <p className="text-lg text-foreground/70 font-semibold">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Customer Focus */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Quality Policy */}
            <div className="space-y-6">
              <div>
                <span className="inline-block text-secondary font-bold text-sm mb-2">QUALITY PROMISE</span>
                <h2 className="text-4xl font-bold text-foreground leading-tight">
                  Excellence in Every Project
                </h2>
              </div>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Our quality policy is to execute goods and provide services that meet client standards. We select suppliers and sub-contractors that uphold the same quality benchmarks. Our quality system is based on professional standards and best practices.
              </p>
              <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-primary">
                <p className="text-foreground/70 leading-relaxed italic">
                  &quot;Over the years, our skills and management capabilities have grown significantly. Our team demonstrates unequaled enthusiasm, competence, and commitment in the industry.&quot;
                </p>
              </div>
            </div>

            {/* Customer Relationship */}
            <div className="space-y-6">
              <div>
                <span className="inline-block text-secondary font-bold text-sm mb-2">CLIENT FOCUS</span>
                <h2 className="text-4xl font-bold text-foreground leading-tight">
                  Customer at the Center
                </h2>
              </div>
              <p className="text-lg text-foreground/70 leading-relaxed">
                We believe our clients are the main reason for our business. We&apos;ve built strong operational infrastructure that keeps them at the epicenter of our policies and operations, enabling us to render first-class customized international service.
              </p>
              <div className="space-y-4">
                {['Customized Solutions', 'Quick Response Time', 'Long-term Partnerships'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full" />
                    <span className="font-semibold text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Modern Gradient */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-secondary" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-white text-balance">
              Ready to Partner With Us?
            </h2>
            <p className="text-xl text-slate-100">
              Let&apos;s discuss your project needs and how SUL-UMMA can help you achieve your business goals.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-primary font-bold py-4 px-12 rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-black/30 group"
          >
            Get In Touch
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
