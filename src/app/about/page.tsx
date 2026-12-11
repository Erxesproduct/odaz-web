import { CheckCircle2, Clock, Mail, MapPin, Phone, ShieldCheck, Truck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-8 text-white sm:p-10">
        <span className="text-xs font-bold tracking-wider text-sky-300 uppercase">
          Бидний тухай
        </span>
        <h1 className="mt-2 text-3xl font-extrabold">{BRAND.name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-blue-100/85">
          {BRAND.description}
        </p>
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-slate-950">Үйл ажиллагааны чиглэл</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {BRAND.services.map((service) => (
            <li key={service} className="flex items-start gap-2.5 text-xs text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
              <span>{service}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-blue-900">
            <Truck className="h-5 w-5 text-sky-600" />
            <h2 className="text-base font-extrabold">Хүргэлт &amp; Төлбөрийн нөхцөл</h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {BRAND.deliveryPolicy}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {BRAND.paymentPolicy}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-blue-900">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-extrabold">Буцаалт &amp; Баталгаа</h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {BRAND.returnPolicy}
          </p>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-slate-950">Салбарууд &amp; Холбоо барих</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {BRAND.branches.map((b) => (
            <div
              key={b.name}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs"
            >
              <div className="font-bold text-slate-950">{b.name}</div>
              <div className="mt-1 text-slate-600">{b.location}</div>
              <div className="mt-1 font-semibold text-blue-700">Утас: {b.phone}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 border-t border-slate-100 pt-4 text-xs text-slate-700 sm:grid-cols-2">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
            <span>{BRAND.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-blue-700" />
            <a href={`tel:${BRAND.phoneRaw}`} className="font-bold hover:text-blue-700">
              {BRAND.phone} / {BRAND.branchPhone}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-blue-700" />
            <a href={`mailto:${BRAND.email}`} className="hover:text-blue-700">
              {BRAND.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-blue-700" />
            <span>{BRAND.workingHours}</span>
          </div>
        </div>
      </section>
    </main>
  );
}
