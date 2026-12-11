# ODAZ ELECTRONICS/Stationary (`odaz.mn`)

Modern Next.js 15 e-commerce storefront for **ODAZ ELECTRONICS/Stationary** (Дорноговь, Сайншанд — Барс худалдааны төв) — laptops, desktops, monitors, Apple iPads, office scanners & equipment, air conditioners & fans, mobile accessories, and Double A / Deli / M&G stationery in Mongolia, integrated with **erxes 3.0**, **QPay**, and **eBarimt**.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run typecheck
npm run build
npm run test:order
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure your erxes 3.0 credentials:

- `NEXT_PUBLIC_ERXES_API_URL`
- `NEXT_PUBLIC_ERXES_POS_TOKEN`
- `NEXT_PUBLIC_ERXES_QPAY_PAYMENT_ID`
- `NEXT_PUBLIC_ERXES_EBARIMT_ENABLED`
