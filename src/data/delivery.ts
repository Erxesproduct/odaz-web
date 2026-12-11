export type DeliveryZoneId = 'sainshand' | 'dornogovi' | 'ulaanbaatar' | 'pickup';

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  eta: string;
  feeMnt: number;
  freeThresholdMnt?: number;
  description: string;
}

export const FREE_SAINSHAND_DELIVERY_THRESHOLD_MNT = 1_000_000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'sainshand',
    name: 'Сайншанд хот',
    eta: '24 цагийн дотор',
    feeMnt: 5000,
    freeThresholdMnt: FREE_SAINSHAND_DELIVERY_THRESHOLD_MNT,
    description:
      '1,000,000₮-өөс дээш захиалгад үнэгүй. 1,000,000₮ хүртэлх захиалгад 5,000₮.',
  },
  {
    id: 'dornogovi',
    name: 'Дорноговь аймгийн сумд',
    eta: '24–72 цагийн дотор',
    feeMnt: 10000,
    description: 'Замын-Үүд болон аймгийн бусад сумд руу орон нутгийн унаагаар хүргэнэ.',
  },
  {
    id: 'ulaanbaatar',
    name: 'Улаанбаатар хот & 21 аймаг',
    eta: '24–72 цагийн дотор',
    feeMnt: 15000,
    description: 'Хот хоорондын шуудан болон баталгаат унаанд хүлээлгэн өгнө.',
  },
  {
    id: 'pickup',
    name: 'Салбараас өөрөө авах',
    eta: 'Баталгаажсанаас 1 цагийн дотор',
    feeMnt: 0,
    description:
      'Барс худалдааны төв — ОДАЗ Компьютерс B1 давхар / Бичиг хэрэг 1 давхар (7052-2779).',
  },
];

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Бүртгэгдсэн',
    description: 'Захиалга ODAZ ELECTRONICS/Stationary системд амжилттай үүслээ',
  },
  {
    id: 'paid',
    label: 'Төлбөр төлөгдсөн',
    description: 'QPay төлбөр болон eBarimt баталгаажлаа',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: 'Салбараас шалгаж баталгаат хуудастай савлаж байна',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэнд гарсан',
    description: 'Хүргэлтийн ажилтан хаягаар хүргэж байна',
  },
  {
    id: 'delivered',
    label: 'Хүлээлгэн өгсөн',
    description: 'Захиалга амжилттай хүргэгдлээ',
  },
];

/**
 * ODAZ Sainshand free-delivery rule (from odaz.mn delivery_options):
 * - Sainshand city delivery is 5,000 MNT and FREE for orders >= 1,000,000 MNT.
 * - Branch pickup at Bars Shopping Center is always FREE.
 */
export function qualifiesForFreeSainshandDelivery(subtotalMnt: number): boolean {
  return subtotalMnt >= FREE_SAINSHAND_DELIVERY_THRESHOLD_MNT;
}

export function calculateDeliveryFee(
  zoneId: DeliveryZoneId,
  subtotalMnt: number,
): number {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId);
  if (!zone) return 5000;
  if (zone.feeMnt === 0) return 0;
  if (zone.freeThresholdMnt && subtotalMnt >= zone.freeThresholdMnt) return 0;
  return zone.feeMnt;
}
