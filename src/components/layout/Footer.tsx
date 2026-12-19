import React from "react";
import Link from "next/link";
import { MapPin, Scale } from "lucide-react";
import { FOOTER_COLUMNS, SRI_LANKAN_DISTRICTS } from "@/data/navigation";
import { AswennaMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t border-warm bg-linen/65 text-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
              <AswennaMark />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold tracking-tight text-ink">
                  Aswenna
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Sri Lanka Harvest &amp; Surplus Exchange
                </span>
              </span>
            </Link>

            <p className="max-w-md text-sm text-ink-muted leading-relaxed">
              Direct farm-to-market infrastructure connecting Sri Lankan growers,
              dedicated economic centre hubs, and commercial buyers to move fresh
              harvests and rescue perishable surplus before spoilage.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-warm bg-card px-3 py-1 text-xs font-mono text-ink-muted">
                <Scale className="h-3.5 w-3.5 text-paddy" aria-hidden="true" />
                LKR / kg standard
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-warm bg-card px-3 py-1 text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                {SRI_LANKAN_DISTRICTS.length} Active Districts
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="flex flex-col gap-3">
                <h2 className="font-display text-sm font-semibold text-ink tracking-tight">
                  {column.heading}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink-muted hover:text-paddy transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-warm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>
            © {new Date().getFullYear()} Aswenna Agricultural Exchange. Built for
            transparent Sri Lankan harvest trade.
          </p>
          <p className="font-mono text-[11px] text-ink-muted">
            Dambulla · Nuwara Eliya · Polonnaruwa · Kurunegala
          </p>
        </div>
      </div>
    </footer>
  );
}
