export type DeviceCondition = 'flawless' | 'good' | 'fair' | 'broken';

const CONDITION_MULTIPLIERS: Record<DeviceCondition, number> = {
  flawless: 0.85,
  good: 0.70,
  fair: 0.50,
  broken: 0.20,
};

export function estimateTradeInValue(originalMSRP: number, condition: DeviceCondition, ageInMonths = 12): number {
  const depreciationFactor = Math.max(0.3, 1 - ageInMonths * 0.02);
  const baseValue = originalMSRP * depreciationFactor;
  const conditionFactor = CONDITION_MULTIPLIERS[condition] || 0.5;
  return Math.round(baseValue * conditionFactor);
}