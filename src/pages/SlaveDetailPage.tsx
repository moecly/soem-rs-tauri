import { useParams, Navigate } from 'react-router-dom';
import { Tabs } from 'antd';
import { useEtherCAT } from '../contexts/EtherCATContext';
import SlaveInfoCard from '../components/detail/SlaveInfoCard';
import PdoConfigTab from '../components/detail/PdoConfigTab';
import SdoConfigTab from '../components/detail/SdoConfigTab';
import GlassCard from '../components/GlassCard';

export default function SlaveDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { slaves } = useEtherCAT();
  const slave = slaves.find(s => s.id === Number(id));

  if (!slave) return <Navigate to="/slaves" replace />;

  return (
    <div>
      <h2 style={{ margin: '0 0 20px 0', fontWeight: 600 }}>
        从站详情 — #{slave.id} {slave.name}
      </h2>
      <SlaveInfoCard slave={slave} />
      <GlassCard style={{ marginTop: 16 }} noPadding>
        <div style={{ padding: '4px 16px 16px' }}>
          <Tabs
            items={[
              {
                key: 'rxpdo',
                label: `RxPDO（输出） (${slave.pdos.rx.length})`,
                children: <PdoConfigTab entries={slave.pdos.rx} editable />,
              },
              {
                key: 'txpdo',
                label: `TxPDO（输入） (${slave.pdos.tx.length})`,
                children: <PdoConfigTab entries={slave.pdos.tx} />,
              },
              {
                key: 'sdo',
                label: `SDO 配置 (${slave.sdos.length})`,
                children: <SdoConfigTab entries={slave.sdos} />,
              },
            ]}
          />
        </div>
      </GlassCard>
    </div>
  );
}
