import Link from "next/link"
import { Gamepad2, Github, Twitter } from "lucide-react"

const footerLinks = {
  product: [
    { name: "Games", href: "/games" },
    { name: "Lists", href: "/lists" },
    { name: "Reviews", href: "/reviews" },
    { name: "Trending", href: "/trending" },
  ],
  account: [
    { name: "Settings", href: "/settings" },
    { name: "Connect Services", href: "/settings/connections" },
    { name: "Privacy", href: "/settings/privacy" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Terms", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Contact", href: "/contact" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600">
                <Gamepad2 className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">Playlog</span>
            </Link>
            <p className="text-sm text-zinc-500 mb-4">
              Track your games, share your journey, connect with gamers.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com/playlog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/playlog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Account</h3>
            <ul className="space-y-2">
              {footerLinks.account.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800 text-center">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} Playlog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
