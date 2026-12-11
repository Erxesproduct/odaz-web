'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Laptop,
  Monitor,
  PenTool,
  Percent,
  Printer,
  Tablet,
  Wind,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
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

  const heroProducts = [
    PRODUCTS.find((p) => p.id === 'odaz-981892') ?? PRODUCTS[0],
    PRODUCTS.find((p) => p.id === 'odaz-1004446') ?? PRODUCTS[1],
  ];

  return (
    <main className="pb-16">
      {/* Hero with layered grid & glow orbs */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-500/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-7">
            <h1 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Компьютер, Оффис техник ба{' '}
              <span className="bg-gradient-to-r from-sky-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
                Бичиг хэргийн төв
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
              Acer, Dell, HP, Apple iPad, ASUS дэлгэц, Epson оффис төхөөрөмж,
              Haier агааржуулагч болон Double A, Deli, M&amp;G бичиг хэргийн барааг
              QPay болон eBarimt-тай шууд захиалаарай.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-sky-400/20 transition-colors hover:bg-sky-300"
              >
                <span>Бүх бүтээгдэхүүн ({PRODUCTS.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#discounted"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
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
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-4 shadow-xl backdrop-blur-md transition-all hover:border-sky-300/60 hover:bg-white/15"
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

      {/* Categories */}
      <section className="mx-auto mt-10 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
            Ангиллаар сонгох
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/90 px-4 py-2 text-xs font-bold text-slate-900 shadow-xs transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <span>Бүгдийг үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORY_CARDS.map(({ id, icon: Icon }) => {
            const cat = CATEGORIES.find((c) => c.id === id);
            if (!cat) return null;
            const count = PRODUCTS.filter((p) => p.categoryId === id).length;
            return (
              <Link
                key={id}
                href={`/products?category=${id}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/80 bg-white/85 p-3.5 shadow-xs backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:bg-white hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-slate-950 group-hover:text-blue-800">
                    {cat.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {count} бараа
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Electronics — 1 Row (4 items) */}
      <section className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
            Онцлох бүтээгдэхүүн
          </h2>
          <Link
            href="/products?category=computers"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/90 px-4 py-2 text-xs font-bold text-slate-900 shadow-xs transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <span>Бүгдийг үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
        className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-10"
      >
        <div className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                <Percent className="h-3 w-3" />
                Хямдрал
              </span>
              <h2 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
                Онцгой хямдралтай бараа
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

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
    </main>
  );
}
