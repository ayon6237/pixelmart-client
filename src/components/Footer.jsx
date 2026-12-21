import Link from "next/link";
import { Sparkles, Mail, MapPin, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-[#070d19] text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div>
          <Link href="/" className="flex items-center gap-2.5 text-xl font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-white">
              <Sparkles className="h-5 w-5" />
            </span>
            <span>
              Pixel<span className="text-sky-400">Mart</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            A multi-vendor marketplace for high-craft UI kits, website templates, source code, graphics, and creative digital assets.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/products" className="transition hover:text-sky-400">Explore Products</Link></li>
            <li><Link href="/become-a-seller" className="transition hover:text-sky-400">Become a Seller</Link></li>
            <li><Link href="/about" className="transition hover:text-sky-400">About Us</Link></li>
            <li><Link href="/contact" className="transition hover:text-sky-400">Contact</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Legal</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/privacy-policy" className="transition hover:text-sky-400">Privacy Policy</Link></li>
            <li><Link href="/terms" className="transition hover:text-sky-400">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Connect</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-sky-400" /> support@pixelmart.dev
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sky-400" /> Khulna, Bangladesh
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-3">
            {/* New X Logo */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-sky-500 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://github.com/ayon6237"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-sky-500 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-sky-500 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} PixelMart. All rights reserved.
      </div>
    </footer>
  );
}