export function formatHex(value: number, width: number = 8): string {
  return '0x' + value.toString(16).toUpperCase().padStart(width, '0');
}

export function formatBytes(bytes: number): string {
  return `${bytes} B`;
}

export function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString();
}
