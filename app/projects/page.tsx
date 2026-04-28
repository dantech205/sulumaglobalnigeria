'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProjectCard, SectionHeader } from '@/components/cards'
import Image from 'next/image'

const projects = [
  { id: 1, image: '/contoffice.jpg', title: 'Commercial Building Complex', category: 'Projects' },
  { id: 2, image: '/heavy.jpg', title: 'Heavy Machinery Equipment', category: 'Machinery' },
  { id: 3, image: '/employer.jpg', title: 'Construction Site Operations', category: 'Worksites' },
  { id: 4, image: '/aerial.jpg', title: 'Infrastructure Development', category: 'Projects' },
  { id: 5, image: '/industy.jpg', title: 'Industrial Machinery', category: 'Machinery' },
  { id: 6, image: '/housing.jpg', title: 'Active Worksite', category: 'Worksites' },
  { id: 7, image: '/shop.jpg', title: 'Logistics & Distribution Center', category: 'Projects' },
  { id: 8, image: '/seaport.jpg', title: 'Supply Chain Management', category: 'Machinery' },
  { id: 9, image: '/crew.jpg', title: 'Construction Crew', category: 'Worksites' },
]

export default function Projects() {
  const [selectedImage, setSelectedImage] = useState<typeof projects[0] | null>(null)
  const [filter, setFilter] = useState<string>('All')

  const categories = ['All', 'Projects', 'Machinery', 'Worksites']
  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  const currentIndex = selectedImage ? projects.findIndex(p => p.id === selectedImage.id) : -1

  const handleNext = () => {
    if (currentIndex < projects.length - 1) {
      setSelectedImage(projects[currentIndex + 1])
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedImage(projects[currentIndex - 1])
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-slate-100">
            Showcase of completed projects, machinery, and active worksites
          </p>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Project Portfolio"
            subtitle="Our expertise across construction, machinery, and operations"
          />

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === cat
                    ? 'bg-primary text-white'
                    : 'bg-slate-100 text-foreground hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} onClick={() => setSelectedImage(project)}>
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {/* Image */}
            <div className="relative w-full h-96 md:h-screen md:max-h-96">
              <Image
                src={selectedImage.image}
                alt={selectedImage.title}
                fill
                className="object-contain"
              />
            </div>

            {/* Image Info */}
            <div className="bg-black/80 text-white p-6 text-center">
              <p className="text-sm text-slate-300 mb-2">{selectedImage.category}</p>
              <h3 className="text-2xl font-bold">{selectedImage.title}</h3>
            </div>

            {/* Navigation */}
            <div className="absolute inset-y-0 left-0 flex items-center">
              <button
                onClick={handlePrev}
                className="bg-black/50 hover:bg-black/70 text-white p-3 ml-4 rounded-full transition-colors disabled:opacity-50"
                disabled={currentIndex === 0}
              >
                ←
              </button>
            </div>

            <div className="absolute inset-y-0 right-0 flex items-center">
              <button
                onClick={handleNext}
                className="bg-black/50 hover:bg-black/70 text-white p-3 mr-4 rounded-full transition-colors disabled:opacity-50"
                disabled={currentIndex === projects.length - 1}
              >
                →
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
            >
              ✕
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 right-4 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
              {currentIndex + 1} / {projects.length}
            </div>
          </div>
        </div>
      )}

      {/* Project Stats */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Our Project Impact"
            subtitle="Delivering quality across diverse sectors"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '50+', label: 'Completed Projects' },
              { number: '100+', label: 'Team Members Deployed' },
              { number: '98%', label: 'On-Time Delivery Rate' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center bg-white rounded-lg p-8 border border-border">
                <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

