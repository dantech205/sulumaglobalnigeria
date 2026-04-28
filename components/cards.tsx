import Image from 'next/image'

export function ServiceCard({
  icon,
  title,
  description,
  features,
}: {
  icon: React.ReactNode
  title: string
  description: string
  features: string[]
}) {
  return (
    <div className="bg-white rounded-lg border border-border p-8 hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-4 text-primary">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground mb-6">{description}</p>
      <ul className="space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="text-secondary mt-1.5 font-bold">•</span>
            <span className="text-sm text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProjectCard({
  image,
  title,
  category,
  onClick,
}: {
  image: string
  title: string
  category: string
  onClick?: () => void
}) {
  return (
    <div
      className="group relative overflow-hidden rounded-lg bg-muted cursor-pointer"
      onClick={onClick}
    >
      <Image
        src={image}
        alt={title}
        width={400}
        height={300}
        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end p-4">
        <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
          <p className="text-xs text-slate-300 mb-1">{category}</p>
          <p className="font-semibold">{title}</p>
        </div>
      </div>
    </div>
  )
}

export function TeamCard({
  image,
  name,
  role,
}: {
  image: string
  name: string
  role: string
}) {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
      <div className="w-full h-64 bg-black" />
      <div className="p-6">
        <h3 className="text-lg font-bold text-foreground mb-1">{name}</h3>
        <p className="text-sm text-primary font-semibold">{role}</p>
      </div>
    </div>
  )
}

export function SectionHeader({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="mb-12">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-muted-foreground max-w-2xl">{subtitle}</p>}
      <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded mt-6" />
    </div>
  )
}

export function StatCard({
  number,
  label,
}: {
  number: string | number
  label: string
}) {
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{number}</div>
      <p className="text-muted-foreground text-sm md:text-base">{label}</p>
    </div>
  )
}
