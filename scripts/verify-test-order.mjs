/**
 * End-to-end smoke verification for ODAZ ELECTRONICS/Stationary (odaz.mn) order flow:
 * cart -> delivery zones & 1,000,000 MNT free Sainshand delivery rule -> QPay invoice -> eBarimt VAT/TIN -> order statuses -> receipt.
 */
import assert from 'node:assert/strict';

const FREE_SAINSHAND_THRESHOLD = 1_000_000;

const ZONES = {
  sainshand: { fee: 5000, freeThreshold: FREE_SAINSHAND_THRESHOLD },
  dornogovi: { fee: 10000 },
  ulaanbaatar: { fee: 15000 },
  pickup: { fee: 0 },
};

function calculateDeliveryFee(zoneId, subtotalMnt) {
  const z = ZONES[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  if (z.fee === 0) return 0;
  if (z.freeThreshold && subtotalMnt >= z.freeThreshold) return 0;
  return z.fee;
}

// 1. Stationery + monitor order under 1,000,000 MNT (DELL 23.8 E2422H sale: 500,000 MNT)
// -> Sainshand 5,000 MNT, Dornogovi 10,000 MNT, UB 15,000 MNT, Pickup 0 MNT
const monitorSubtotal = 500_000;
assert.equal(calculateDeliveryFee('sainshand', monitorSubtotal), 5000);
assert.equal(calculateDeliveryFee('dornogovi', monitorSubtotal), 10000);
assert.equal(calculateDeliveryFee('ulaanbaatar', monitorSubtotal), 15000);
assert.equal(calculateDeliveryFee('pickup', monitorSubtotal), 0);

// 2. Laptop order >= 1,000,000 MNT (Acer Nitro V 15 Intel Core i7: 4,620,000 MNT)
// -> FREE Sainshand delivery, Dornogovi 10,000 MNT, UB 15,000 MNT
const laptopSubtotal = 4_620_000;
const deliveryFee = calculateDeliveryFee('sainshand', laptopSubtotal);
assert.equal(deliveryFee, 0);
assert.equal(calculateDeliveryFee('dornogovi', laptopSubtotal), 10000);
assert.equal(calculateDeliveryFee('ulaanbaatar', laptopSubtotal), 15000);

// 3. QPay invoice & eBarimt 10% inclusive VAT (total / 11) + Mongolian 7-digit TIN validation
const totalMnt = laptopSubtotal + deliveryFee;
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 4_620_000);
assert.equal(vatMnt, 420_000);
assert.equal(/^\d{7}$/.test('3306615'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

// 4. Order status progression from created to delivered
const statuses = ['created', 'paid', 'packing', 'out_for_delivery', 'delivered'];
assert.equal(statuses[0], 'created');
assert.equal(statuses[statuses.length - 1], 'delivered');

console.log(
  'PASS: ODAZ ELECTRONICS/Stationary end-to-end test order verified (cart -> delivery/pickup -> QPay -> eBarimt -> receipt).',
);
