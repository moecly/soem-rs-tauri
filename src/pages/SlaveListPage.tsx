import { useEtherCAT } from '../contexts/EtherCATContext';
import SlaveTable from '../components/slaves/SlaveTable';
import GlassCard from '../components/GlassCard';

export default function SlaveListPage() {
  const { slaves } = useEtherCAT();

  return (
    <div>
      <h2 style={{ margin: '0 0 20px 0', fontWeight: 600 }}>从站列表</h2>
      <GlassCard noPadding>
        <div style={{ padding: '4px 4px 0' }}>
          <SlaveTable slaves={slaves} />
        </div>
      </GlassCard>
    </div>
  );
}
