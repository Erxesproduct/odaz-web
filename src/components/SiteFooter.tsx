import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-10">
        {/* Brand column */}
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-10 w-10 rounded-xl border border-slate-700 object-cover"
            />
            <div>
              <div className="text-sm font-extrabold text-white">{BRAND.name}</div>
              <div className="text-xs text-sky-400">Сайншанд · Барс худалдааны төв</div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2.5 text-xs font-semibold">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-300"
            >
              Facebook
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-300"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Categories column */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Ангилал
          </h3>
          <ul className="mt-3.5 space-y-2 text-xs text-slate-400">
            <li>
              <Link href="/products?category=computers" className="hover:text-white">
                Компьютер &amp; Нөүтбүүк
              </Link>
            </li>
            <li>
              <Link href="/products?category=monitors" className="hover:text-white">
                Дэлгэц &amp; Монитор
              </Link>
            </li>
            <li>
              <Link href="/products?category=tablets" className="hover:text-white">
                Таблет &amp; iPad
              </Link>
            </li>
            <li>
              <Link href="/products?category=appliances" className="hover:text-white">
                Агааржуулагч &amp; Цахилгаан бараа
              </Link>
            </li>
            <li>
              <Link href="/products?category=stationery" className="hover:text-white">
                Бичиг хэргийн бараа
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact column */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Холбоо барих
          </h3>
          <ul className="mt-3.5 space-y-2.5 text-xs text-slate-400">
            <li className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="font-semibold text-white hover:text-sky-300"
              >
                {BRAND.phone} / {BRAND.branchPhone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
              <span>{BRAND.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-900">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-4 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-10">
          <span>
            © 2026 {BRAND.name} ({BRAND.domain})
          </span>
          <span>QPay · eBarimt · erxes 3.0</span>
        </div>
      </div>
    </footer>
  );
}
