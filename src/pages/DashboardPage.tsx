import { Row, Col, Tag } from 'antd';
import { useEtherCAT } from '../contexts/EtherCATContext';
import NetworkStatusCard from '../components/dashboard/NetworkStatusCard';
import { SlaveCountCard, OpStateCard, ErrorSlaveCard } from '../components/dashboard/SlaveSummaryCard';
import ConnectionStateCard from '../components/dashboard/ConnectionStateCard';
import SlaveTable from '../components/slaves/SlaveTable';
import { getAlStateColor } from '../utils/colors';
import { ALState } from '../types/ethercat';

export default function DashboardPage() {
  const { slaves, networkStatus } = useEtherCAT();

  return (
    <div>
      <h2 style={{ margin: '0 0 20px 0', fontWeight: 600 }}>仪表盘</h2>

      <Row gutter={[16, 16]}>
        <Col span={4}>
          <NetworkStatusCard status={networkStatus} />
        </Col>
        <Col span={4}>
          <SlaveCountCard status={networkStatus} />
        </Col>
        <Col span={4}>
          <OpStateCard status={networkStatus} />
        </Col>
        <Col span={4}>
          <ErrorSlaveCard status={networkStatus} />
        </Col>
        <Col span={4}>
          <ConnectionStateCard status={networkStatus} />
        </Col>
        <Col span={4}>
          <div
            style={{
              background: 'linear-gradient(135deg, #1a1a2e 0%, #1e1e3a 100%)',
              border: '1px solid rgba(79, 124, 255, 0.15)',
              borderRadius: 12,
              padding: 20,
              height: '100%',
            }}
          >
            <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, marginBottom: 12 }}>
              状态分布
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Tag color={getAlStateColor(ALState.OP)} style={{ margin: 0, borderRadius: 6, padding: '2px 10px' }}>
                OP: {networkStatus.operationalSlaves}
              </Tag>
              <Tag color={getAlStateColor(ALState.SAFEOP)} style={{ margin: 0, borderRadius: 6, padding: '2px 10px' }}>
                SAFEOP: {networkStatus.safeOpSlaves}
              </Tag>
              <Tag color={getAlStateColor(ALState.PREOP)} style={{ margin: 0, borderRadius: 6, padding: '2px 10px' }}>
                PREOP: {networkStatus.preOpSlaves}
              </Tag>
              <Tag color={getAlStateColor(ALState.INIT)} style={{ margin: 0, borderRadius: 6, padding: '2px 10px' }}>
                INIT: {networkStatus.initSlaves}
              </Tag>
            </div>
          </div>
        </Col>
      </Row>

      <div
        style={{
          marginTop: 20,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #1e1e3a 100%)',
          border: '1px solid rgba(79, 124, 255, 0.15)',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(79, 124, 255, 0.1)' }}>
          <h3 style={{ margin: 0, fontWeight: 600 }}>从站状态概览</h3>
        </div>
        <div style={{ padding: '0 4px' }}>
          <SlaveTable slaves={slaves} />
        </div>
      </div>
    </div>
  );
}
