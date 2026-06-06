import { useState, useCallback } from 'react';
import { SlaveDevice, RealtimeSeries, RealtimeDataPoint } from '../types/ethercat';
import { generateAnalogValue } from '../mock/realtime';
import { usePolling } from './usePolling';

const MAX_POINTS = 150;

interface MonitoredEntry {
  slaveId: number;
  pdoIndex: number;
  subIndex: number;
  entryName: string;
  dataType: string;
  baseValue: number;
}

export function useMockRealtimeData(
  monitored: MonitoredEntry[],
  intervalMs: number = 200,
) {
  const [series, setSeries] = useState<RealtimeSeries[]>([]);
  const [running, setRunning] = useState(true);

  const tick = useCallback(() => {
    const now = Date.now();
    setSeries(prev => {
      const map = new Map<string, RealtimeDataPoint[]>();
      for (const s of prev) {
        map.set(`${s.slaveId}-${s.pdoIndex}-${s.subIndex}`, s.data);
      }

      return monitored.map(entry => {
        const key = `${entry.slaveId}-${entry.pdoIndex}-${entry.subIndex}`;
        const prevData = map.get(key) || [];
        const value = entry.dataType === 'BOOL'
          ? (Math.random() > 0.5 ? 1 : 0)
          : generateAnalogValue(entry.baseValue, 5000, 0.5 + entry.subIndex * 0.2, now);

        const newPoint: RealtimeDataPoint = { timestamp: now, value };
        const data = [...prevData, newPoint].slice(-MAX_POINTS);

        return {
          slaveId: entry.slaveId,
          entryName: entry.entryName,
          pdoIndex: entry.pdoIndex,
          subIndex: entry.subIndex,
          unit: '',
          data,
        };
      });
    });
  }, [monitored]);

  usePolling(tick, intervalMs, running && monitored.length > 0);

  return { series, running, start: () => setRunning(true), stop: () => setRunning(false) };
}

export function extractMonitoredEntries(slaves: SlaveDevice[], selectedIds: number[]): MonitoredEntry[] {
  const entries: MonitoredEntry[] = [];
  for (const slave of slaves) {
    if (!selectedIds.includes(slave.id)) continue;
    for (const pdo of [...slave.pdos.tx, ...slave.pdos.rx]) {
      entries.push({
        slaveId: slave.id,
        pdoIndex: pdo.index,
        subIndex: pdo.subIndex,
        entryName: `${slave.name} / ${pdo.name}`,
        dataType: pdo.dataType,
        baseValue: typeof pdo.value === 'number' ? pdo.value : 0,
      });
    }
  }
  return entries;
}
