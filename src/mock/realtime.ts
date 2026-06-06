import { PdoEntry, RealtimeDataPoint } from '../types/ethercat';

export function generateDigitalValue(): boolean {
  return Math.random() > 0.7;
}

export function generateAnalogValue(
  baseValue: number,
  amplitude: number,
  frequency: number,
  timestamp: number,
): number {
  const noise = (Math.random() - 0.5) * amplitude * 0.1;
  return Math.round(
    baseValue + amplitude * Math.sin(2 * Math.PI * frequency * timestamp / 1000) + noise,
  );
}

export function generateMockPdoValue(entry: PdoEntry, timestamp: number): number | boolean {
  if (entry.dataType === 'BOOL') {
    return generateDigitalValue();
  }
  return generateAnalogValue(
    typeof entry.value === 'number' ? entry.value : 0,
    5000,
    0.5 + entry.subIndex * 0.2,
    timestamp,
  );
}

export function generateRealtimePoint(
  _slaveId: number,
  entry: PdoEntry,
): RealtimeDataPoint {
  const now = Date.now();
  return {
    timestamp: now,
    value:
      typeof entry.value === 'boolean'
        ? (Math.random() > 0.5 ? 1 : 0)
        : generateAnalogValue(
            entry.value as number,
            5000,
            0.5 + entry.subIndex * 0.2,
            now,
          ),
  };
}
