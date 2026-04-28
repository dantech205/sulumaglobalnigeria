'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SectionHeader } from '@/components/cards'

export default function Organogram() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Organization Structure</h1>
          <p className="text-xl text-slate-100">
            Our hierarchical organizational framework
          </p>
        </div>
      </section>

      {/* Org Chart */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Organizational Hierarchy"
            subtitle="Clearly defined roles and reporting structures"
          />

          <div className="space-y-12 overflow-x-auto">
            {/* Level 1: CEO */}
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-lg p-8 text-center min-w-max border-2 border-primary/20">
                <div className="text-3xl font-bold mb-2">CEO</div>
                <div className="text-sm text-slate-100">Chief Executive Officer</div>
              </div>
            </div>

            {/* Level 2: Top Management */}
            <div>
              <div className="flex justify-center mb-4">
                <div className="h-12 w-0.5 bg-border" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                {/* Connecting line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-border transform -translate-y-4" />

                {[
                  { title: 'Managing Director', desc: 'Overall Management' },
                  { title: 'Chief Financial Officer', desc: 'Finance & Accounts' },
                  { title: 'Chief Procurement Officer', desc: 'Procurement & Supplies' },
                ].map((role, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-8 w-0.5 bg-border mx-auto" />
                    <div className="bg-slate-100 border-2 border-primary rounded-lg p-6 text-center min-w-max w-full">
                      <div className="font-bold text-foreground mb-1">{role.title}</div>
                      <div className="text-sm text-muted-foreground">{role.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Level 3: Directors & Managers */}
            <div>
              <div className="flex justify-center mb-4">
                <div className="h-12 w-0.5 bg-border" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Director of Operations', desc: 'Operations' },
                  { title: 'Director of Finance', desc: 'Finance' },
                  { title: 'Transport Manager', desc: 'Logistics' },
                  { title: 'Production Manager', desc: 'Production' },
                ].map((role, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 w-0.5 bg-border mx-auto" />
                    <div className="bg-slate-50 border-2 border-secondary rounded-lg p-5 text-center w-full">
                      <div className="font-semibold text-foreground text-sm mb-1">{role.title}</div>
                      <div className="text-xs text-muted-foreground">{role.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Level 4: Support Functions */}
            <div>
              <div className="flex justify-center mb-4">
                <div className="h-12 w-0.5 bg-border" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Store Manager', desc: 'Store/Warehouse' },
                  { title: 'HR Manager', desc: 'Human Resources' },
                  { title: 'Legal Officer', desc: 'Legal Affairs' },
                  { title: 'Admin Officer', desc: 'Administration' },
                ].map((role, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-6 w-0.5 bg-border mx-auto" />
                    <div className="bg-slate-50 border border-border rounded-lg p-4 text-center w-full">
                      <div className="font-semibold text-foreground text-sm mb-1">{role.title}</div>
                      <div className="text-xs text-muted-foreground">{role.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Level 5: Staff */}
            <div>
              <div className="flex justify-center mb-4">
                <div className="h-12 w-0.5 bg-border" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  'Personnel',
                  'Security',
                  'Accountant',
                  'Secretary',
                  'Technician',
                  'Support Staff',
                ].map((role, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="h-4 w-0.5 bg-border mx-auto" />
                    <div className="bg-white border border-muted rounded-lg p-3 text-center w-full">
                      <div className="text-xs font-medium text-foreground">{role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organizational Levels */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Organizational Levels"
            subtitle="Roles and responsibilities across the company"
          />

          <div className="space-y-6">
            {[
              {
                level: 'Executive Level',
                roles: ['CEO', 'Managing Director'],
                description: 'Sets strategic direction, oversees all operations, and represents the company.',
              },
              {
                level: 'Senior Management',
                roles: ['Chief Officers (CFO, CPO)', 'Directors'],
                description: 'Manages key functional areas and reports directly to CEO.',
              },
              {
                level: 'Middle Management',
                roles: ['Managers (Transport, Production, Store)'],
                description: 'Supervises operations within their departments and manages staff.',
              },
              {
                level: 'Support Functions',
                roles: ['HR Manager', 'Legal Officer', 'Admin Officer'],
                description: 'Provides essential support services to all departments.',
              },
              {
                level: 'Operations Staff',
                roles: ['Personnel', 'Security', 'Technicians', 'Support Staff'],
                description: 'Carries out day-to-day operations and supports departmental functions.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-border p-8">
                <h3 className="text-lg font-bold text-foreground mb-3">{item.level}</h3>
                <div className="mb-4">
                  <span className="text-sm font-semibold text-primary">Roles:</span>
                  <p className="text-muted-foreground text-sm mt-1">{item.roles.join(', ')}</p>
                </div>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Departments */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Key Departments"
            subtitle="Specialized functions driving our operations"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                dept: 'Operations',
                lead: 'Director of Operations',
                functions: ['Project Management', 'Site Supervision', 'Quality Assurance', 'Safety Management'],
              },
              {
                dept: 'Finance',
                lead: 'Chief Financial Officer',
                functions: ['Accounting', 'Budgeting', 'Financial Analysis', 'Audit & Compliance'],
              },
              {
                dept: 'Procurement',
                lead: 'Chief Procurement Officer',
                functions: ['Supplier Management', 'Cost Optimization', 'Quality Control', 'Inventory Management'],
              },
              {
                dept: 'Logistics',
                lead: 'Transport Manager',
                functions: ['Fleet Management', 'Distribution', 'Route Planning', 'Delivery Coordination'],
              },
              {
                dept: 'Production',
                lead: 'Production Manager',
                functions: ['Manufacturing', 'Production Planning', 'Quality Control', 'Efficiency Optimization'],
              },
              {
                dept: 'Human Resources',
                lead: 'HR Manager',
                functions: ['Recruitment', 'Training & Development', 'Employee Relations', 'Payroll'],
              },
            ].map((item, idx) => (
              <div key={idx} className="border-l-4 border-secondary pl-6">
                <h3 className="text-lg font-bold text-foreground mb-2">{item.dept}</h3>
                <p className="text-sm text-primary font-semibold mb-3">Led by: {item.lead}</p>
                <ul className="space-y-2">
                  {item.functions.map((func, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-secondary font-bold">•</span>
                      <span className="text-sm text-muted-foreground">{func}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
