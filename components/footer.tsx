import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-100 mt-20">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">SUL-UMMA Global Nigeria Limited</h3>
            <p className="text-sm text-slate-400 mb-4">
              Premium construction, import/export, and supply services delivering excellence across Nigeria.
            </p>
            <p className="text-sm text-slate-400">
              <strong>RC No:</strong> 1650328<br />
              <strong>Established:</strong> 15th January 2020
            </p>
          </div>

          {/* Quick Links & Contact */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-4 text-slate-100">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="text-slate-400 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-slate-400 hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-slate-400 hover:text-white transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-slate-100">Contact</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="tel:+2347068487337" className="hover:text-white transition-colors">
                    +234 706 848 7337
                  </a>
                </li>
                <li>
                  <a href="mailto:sulummaglobal@gmail.com" className="hover:text-white transition-colors">
                    sulummaglobal@gmail.com
                  </a>
                </li>
                <li className="text-xs">
                  272 Maiduguri Road<br />
                  Kano State, Nigeria
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <p className="text-center text-sm text-slate-400">
            © {currentYear} SUL-UMMA Global Nigeria Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
