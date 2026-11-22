export interface DeviceSpecItem {
  name: string;
  value: string;
  category: 'Display' | 'Processor' | 'Memory' | 'Battery' | 'Camera' | 'General';
}

export function parseDeviceSpecs(rawSpecs: Record<string, string>): DeviceSpecItem[] {
  return Object.entries(rawSpecs).map(([name, value]) => ({
    name,
    value,
    category: 'General',
  }));
}

export function compareSpecValues(val1: string, val2: string): number {
  const num1 = parseFloat(val1);
  const num2 = parseFloat(val2);
  if (!isNaN(num1) && !isNaN(num2)) {
    return num1 - num2;
  }
  return val1.localeCompare(val2);
}