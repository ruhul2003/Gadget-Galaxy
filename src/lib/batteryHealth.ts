export function getBatteryGrade(percentage: number): { grade: 'A+' | 'A' | 'B' | 'Service'; description: string } {
  const safePercentage = Number.isFinite(percentage) ? Math.max(0, Math.min(100, percentage)) : 0;
  if (safePercentage >= 95) return { grade: 'A+', description: 'Like New Capacity' };
  if (safePercentage >= 85) return { grade: 'A', description: 'Excellent Performance' };
  if (safePercentage >= 80) return { grade: 'B', description: 'Good Everyday Use' };
  return { grade: 'Service', description: 'Battery Service Recommended' };
}