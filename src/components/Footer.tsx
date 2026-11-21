import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Star } from "lucide-react";
import { BRAND, BRANCHES, SERVICES } from "@/data/roofChiefs";

export function Footer() {
  return (
    <footer className="ambient-dark text-slate-200 relative overflow-hidden">
      {/* Top Specular Glass Edge */}
      <div className="glass-divider-h-dark" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_auto_0.85fr_auto_1fr_auto_1fr] gap-8 lg:gap-7 items-stretch">
          {/* Brand Column with Exact Logo on Frosted White Badge */}
          <div className="space-y-4">
            <div className="inline-block rounded-2xl bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] border border-white">
              <img
                src="/images/roof-chiefs-logo.jpg"
                alt="Roof Chiefs TX Inc Logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              3x Voted <em>San Antonio Current</em> Best Roofing (2023, 2024 &amp;
              2026). Roofing, solar integration, siding, and seamless gutters
              backed by a $25,000 workmanship guarantee.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/8 border border-white/15 text-white">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                4.9 Google Rating
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/8 border border-white/15 text-white">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
                BBB A+ • $25K Guarantee
              </span>
            </div>
          </div>

          <div aria-hidden="true" className="hidden lg:block glass-divider-v-dark" />

          {/* Services Links */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Exterior Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-slate-300 hover:text-orange-400 transition-colors"
                  >
                    {srv.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/financing"
                  className="text-slate-300 hover:text-orange-400 transition-colors"
                >
                  Monthly Payment &amp; Financing
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-orange-300 hover:text-orange-200 font-medium transition-colors"
                >
                  Lead Command Center (Demo)
                </Link>
              </li>
            </ul>
          </div>

          <div aria-hidden="true" className="hidden lg:block glass-divider-v-dark" />

          {/* Verified Texas Phone Directory */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Texas Service Areas
            </h3>
            <ul className="space-y-3 text-sm">
              {BRANCHES.map((branch) => (
                <li key={branch.id}>
                  <Link
                    href={`/locations/${branch.id}`}
                    className="font-semibold text-white hover:text-orange-400 transition-colors block"
                  >
                    {branch.name}
                  </Link>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-300 mt-0.5">
                    <a
                      href={branch.phoneHref}
                      className="inline-flex items-center gap-1 text-orange-300 hover:text-orange-200 font-semibold"
                    >
                      <Phone className="w-3 h-3" />
                      {branch.phoneDisplay}
                    </a>
                    {branch.secondaryPhoneDisplay &&
                      branch.secondaryPhoneHref && (
                        <a
                          href={branch.secondaryPhoneHref}
                          className="hover:text-white"
                        >
                          / {branch.secondaryPhoneDisplay}
                        </a>
                      )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden="true" className="hidden lg:block glass-divider-v-dark" />

          {/* Headquarters & Hours */}
          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              San Antonio HQ &amp; Hours
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <a
                href={BRANCHES[0].googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                <span>{BRAND.hqAddress}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span>{BRAND.email}</span>
              </a>
              <div className="glass-divider-h-dark my-3" />
              <div className="space-y-1 text-xs text-slate-400">
                <p>{BRAND.hours.weekday}</p>
                <p>{BRAND.hours.saturday}</p>
                <p className="text-orange-300 font-medium">{BRAND.hours.sunday}</p>
              </div>
              <p className="text-xs text-slate-400 pt-1">
                Managing Partners: {BRAND.leadership.join(" & ")}
              </p>
            </div>
          </div>
        </div>

        <div className="glass-divider-h-dark mt-12 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 {BRAND.legalName}. Independently Owned Website Architecture
            Demo.
          </p>
          <p>
            Serving San Antonio, Austin, Houston, Cuero &amp; the Golden Crescent
          </p>
        </div>
      </div>
    </footer>
  );
}
