export function isValidIMEI(imei: string): boolean {
  const clean = imei.replace(/\s+/g, '');
  return /^[0-9]{15}$/.test(clean);
}

export function isValidSerialNumber(serial: string): boolean {
  const clean = serial.trim().toUpperCase();
  return /^[A-Z0-9]{8,18}$/.test(clean);
}

export function isWarrantyActive(purchaseDateStr: string, durationMonths = 12): boolean {
  const purchase = new Date(purchaseDateStr);
  const expiration = new Date(purchase);
  expiration.setMonth(expiration.getMonth() + durationMonths);
  return Date.now() < expiration.getTime();
}