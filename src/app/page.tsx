'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Cpu,
  Laptop,
  Megaphone,
  Monitor,
  PenTool,
  Percent,
  Phone,
  Printer,
  Tablet,
  Wind,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

const CATEGORY_CARDS: Array<{
  id: Exclude<CategoryId, 'all' | 'accessories'>;
  icon: typeof Laptop;
}> = [
  { id: 'computers', icon: Laptop },
  { id: 'tablets', icon: Tablet },
  { id: 'monitors', icon: Monitor },
  { id: 'office-tech', icon: Printer },
  { id: 'appliances', icon: Wind },
  { id: 'stationery', icon: PenTool },
];

export default function HomePage() {
  const { addToCart, setSelectedProduct } = useStore();

  const discountedRow = PRODUCTS.filter((p) =>
    Boolean(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt),
  ).slice(0, 4);

  const popularRow = PRODUCTS.filter(
    (p) => !(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt),
  ).slice(0, 4);

  const stationeryRow = PRODUCTS.filter((p) => p.categoryId === 'stationery').slice(0, 4);

  const heroProducts = [
    PRODUCTS.find((p) => p.id === 'odaz-981892') ?? PRODUCTS[0],
    PRODUCTS.find((p) => p.id === 'odaz-1004446') ?? PRODUCTS[1],
  ];

  return (
    <main className="pb-14">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-200">
              <Cpu className="h-3.5 w-3.5 text-sky-300" />
              ОДАЗ Компьютерс &amp; Бичиг хэрэг · Сайншанд
            </span>

            <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Компьютер, Оффис техник ба{' '}
              <span className="bg-gradient-to-r from-sky-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
                Бичиг хэргийн төв
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
              Acer, Dell, HP, Apple iPad, ASUS TUF дэлгэц, Epson оффис төхөөрөмж,
              Haier агааржуулагч болон Double A, Deli, M&amp;G бичиг хэргийн барааг
              QPay болон eBarimt-тай шууд захиалаарай.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition-colors hover:bg-sky-300"
              >
                <span>Бүх бүтээгдэхүүн ({PRODUCTS.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#discounted"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                <Percent className="h-4 w-4 text-rose-400" />
                <span>Онцгой хямдрал</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {heroProducts.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all hover:border-sky-300/60 hover:bg-white/15"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] text-sky-200/80">
                    {item.brand}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  className="my-3.5 flex aspect-square w-full cursor-pointer items-center justify-center rounded-2xl bg-white p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>

                <h2 className="line-clamp-1 text-xs font-bold text-white">
                  {item.name}
                </h2>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-base font-extrabold text-sky-300">
                    {formatMNT(item.priceMnt)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="cursor-pointer rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-sky-300"
                  >
                    + Сагс
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Only (links directly to /products?category=...) */}
      <section className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-blue-700 uppercase">
              Бүтээгдэхүүний ангилал
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Ангиллаар сонгох
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-4 py-2 text-xs font-bold text-slate-900 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <span>Бүх бүтээгдэхүүн ({PRODUCTS.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORY_CARDS.map(({ id, icon: Icon }) => {
            const cat = CATEGORIES.find((c) => c.id === id);
            if (!cat) return null;
            const count = PRODUCTS.filter((p) => p.categoryId === id).length;
            return (
              <Link
                key={id}
                href={`/products?category=${id}`}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-slate-950 group-hover:text-blue-800">
                    {cat.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {count} бүтээгдэхүүн
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Electronics — 1 Row (4 items) */}
      <section className="mx-auto mt-14 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-blue-700 uppercase">
              Онцлох бүтээгдэхүүн
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Эрэлттэй компьютер &amp; нөүтбүүк
            </h2>
          </div>
          <Link
            href="/products?category=computers"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-4 py-2 text-xs font-bold text-slate-900 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <span>Бүгдийг үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularRow.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Discounted Items — 1 Row (4 items) */}
      <section
        id="discounted"
        className="mx-auto mt-14 max-w-[1440px] px-4 sm:px-6 lg:px-10"
      >
        <div className="rounded-3xl border border-rose-200/70 bg-white/85 p-6 shadow-xs backdrop-blur-xs sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                <Percent className="h-3 w-3" />
                Онцгой хямдрал
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                Хямдралтай компьютер, дэлгэц &amp; цахилгаан бараа
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
            >
              <span>Бүгдийг үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {discountedRow.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stationery Row — 1 Row (4 items) */}
      <section className="mx-auto mt-14 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-blue-700 uppercase">
              ОДАЗ Бичиг хэрэг — 1 давхар
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Бичиг хэргийн бараа (Double A · Deli · M&amp;G)
            </h2>
          </div>
          <Link
            href="/products?category=stationery"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-4 py-2 text-xs font-bold text-slate-900 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <span>Бүх бичиг хэрэг</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stationeryRow.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Broadcast / Promo Banner at the BOTTOM */}
      <section className="mx-auto mt-14 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-900 px-6 py-5 text-white shadow-md sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase">
                  Мэдээлэл
                </span>
                <span className="text-sm font-extrabold sm:text-base">
                  1,000,000₮-өөс дээш захиалгад Сайншанд хот дотор хүргэлт ҮНЭГҮЙ!
                </span>
              </div>
              <p className="mt-1 text-xs text-blue-100/90">
                Компьютер, хэвлэгч засвар, хор цэнэглэлт болон Double A цаасны бөөний захиалга · Утас: {BRAND.phone} / {BRAND.branchPhone}
              </p>
            </div>
          </div>

          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-slate-950 transition-colors hover:bg-sky-300"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{BRAND.phone}</span>
          </a>
        </div>
      </section>
    </main>
  );
}
