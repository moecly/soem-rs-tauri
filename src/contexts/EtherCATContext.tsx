import { createContext, useContext, ReactNode } from 'react';
import { SlaveDevice, NetworkTopology, NetworkStatus } from '../types/ethercat';
import { mockSlaves } from '../mock/slaves';
import { mockTopology } from '../mock/topology';

interface EtherCATContextValue {
  slaves: SlaveDevice[];
  topology: NetworkTopology;
  networkStatus: NetworkStatus;
}

const EtherCATContext = createContext<EtherCATContextValue | null>(null);

function getNetworkStatus(slaves: SlaveDevice[]): NetworkStatus {
  return {
    connected: true,
    interfaceName: 'eth0',
    slaveCount: slaves.length,
    cycleTimeUs: 1000,
    operationalSlaves: slaves.filter(s => s.alState === 'OP').length,
    safeOpSlaves: slaves.filter(s => s.alState === 'SAFEOP').length,
    preOpSlaves: slaves.filter(s => s.alState === 'PREOP').length,
    initSlaves: slaves.filter(s => s.alState === 'INIT').length,
    errorSlaves: slaves.filter(s => s.alState === 'ERROR' || s.errorCode !== 0).length,
    scanTimestamp: new Date().toISOString(),
  };
}

export function EtherCATProvider({ children }: { children: ReactNode }) {
  const slaves = mockSlaves;
  const topology = mockTopology;
  const networkStatus = getNetworkStatus(slaves);

  return (
    <EtherCATContext.Provider value={{ slaves, topology, networkStatus }}>
      {children}
    </EtherCATContext.Provider>
  );
}

export function useEtherCAT() {
  const ctx = useContext(EtherCATContext);
  if (!ctx) throw new Error('useEtherCAT must be used within EtherCATProvider');
  return ctx;
}
