export function getBatteryGrade(percentage: number): { grade: 'A+' | 'A' | 'B' | 'Service'; description: string } {
  if (percentage >= 95) return { grade: 'A+', description: 'Like New Capacity' };
  if (percentage >= 85) return { grade: 'A', description: 'Excellent Performance' };
  if (percentage >= 80) return { grade: 'B', description: 'Good Everyday Use' };
  return { grade: 'Service', description: 'Battery Service Recommended' };
}