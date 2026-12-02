export function formatStorageSize(gigabytes: number): string {
  if (gigabytes >= 1024) {
    const tb = gigabytes / 1024;
    return `${tb} TB`;
  }
  return `${gigabytes} GB`;
}
