import { NetworkTopology } from '../types/ethercat';

export const mockTopology: NetworkTopology = {
  nodes: [
    { id: 'master', type: 'master', label: 'Master', ports: 1, activePorts: [0] },
    { id: 'slave-1', type: 'slave', label: 'EK1100', slaveId: 1, ports: 2, activePorts: [0, 1] },
    { id: 'slave-2', type: 'slave', label: 'EL1004', slaveId: 2, ports: 2, activePorts: [0, 1] },
    { id: 'slave-3', type: 'slave', label: 'EL2004', slaveId: 3, ports: 2, activePorts: [0, 1] },
    { id: 'slave-4', type: 'slave', label: 'EL3002', slaveId: 4, ports: 2, activePorts: [0, 1] },
    { id: 'slave-5', type: 'slave', label: 'EL4002', slaveId: 5, ports: 2, activePorts: [0, 1] },
    { id: 'slave-6', type: 'slave', label: 'EP2308', slaveId: 6, ports: 2, activePorts: [0] },
  ],
  links: [
    { from: 'master', to: 'slave-1', portFrom: 0, portTo: 0 },
    { from: 'slave-1', to: 'slave-2', portFrom: 1, portTo: 0 },
    { from: 'slave-2', to: 'slave-3', portFrom: 1, portTo: 0 },
    { from: 'slave-3', to: 'slave-4', portFrom: 1, portTo: 0 },
    { from: 'slave-4', to: 'slave-5', portFrom: 1, portTo: 0 },
    { from: 'slave-5', to: 'slave-6', portFrom: 1, portTo: 0 },
  ],
  isLinear: true,
};
