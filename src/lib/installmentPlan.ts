export function calculateMonthlyInstallment(totalAmount: number, months: number = 12, apr: number = 0): number {
  if (totalAmount <= 0) return 0;
  if (months <= 0) return totalAmount;
  if (apr <= 0) {
    return Math.round((totalAmount / months) * 100) / 100;
  }
  const monthlyRate = apr / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, months);
  const payment = (totalAmount * monthlyRate * factor) / (factor - 1);
  return Math.round(payment * 100) / 100;
}