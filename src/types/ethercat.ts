export enum ALState {
  INIT = 'INIT',
  PREOP = 'PREOP',
  SAFEOP = 'SAFEOP',
  OP = 'OP',
  BOOT = 'BOOT',
  ERROR = 'ERROR',
}

export interface SlaveIdentity {
  vendorId: number;
  productCode: number;
  revisionNumber: number;
  serialNumber: number;
  vendorName: string;
  productName: string;
}

export interface PdoEntry {
  index: number;
  subIndex: number;
  name: string;
  dataType: string;
  bitLength: number;
  value: number | boolean;
  direction: 'RxPdo' | 'TxPdo';
}

export interface SdoEntry {
  index: number;
  subIndex: number;
  name: string;
  dataType: string;
  access: 'ro' | 'wo' | 'rw';
  value: number | string;
  defaultValue: number | string;
  minValue: number;
  maxValue: number;
  description: string;
}

export interface SlaveDevice {
  id: number;
  name: string;
  identity: SlaveIdentity;
  alState: ALState;
  prevState: ALState;
  configured: boolean;
  online: boolean;
  errorCode: number;
  pdos: {
    rx: PdoEntry[];
    tx: PdoEntry[];
  };
  sdos: SdoEntry[];
  ports: number;
  inputBytes: number;
  outputBytes: number;
}

export interface TopologyLink {
  from: string;
  to: string;
  portFrom: number;
  portTo: number;
}

export interface TopologyNode {
  id: string;
  type: 'master' | 'slave';
  label: string;
  slaveId?: number;
  ports: number;
  activePorts: number[];
}

export interface NetworkTopology {
  nodes: TopologyNode[];
  links: TopologyLink[];
  isLinear: boolean;
}

export interface RealtimeDataPoint {
  timestamp: number;
  value: number;
}

export interface RealtimeSeries {
  slaveId: number;
  entryName: string;
  pdoIndex: number;
  subIndex: number;
  unit: string;
  data: RealtimeDataPoint[];
}

export interface NetworkStatus {
  connected: boolean;
  interfaceName: string;
  slaveCount: number;
  cycleTimeUs: number;
  operationalSlaves: number;
  safeOpSlaves: number;
  preOpSlaves: number;
  initSlaves: number;
  errorSlaves: number;
  scanTimestamp: string;
}
