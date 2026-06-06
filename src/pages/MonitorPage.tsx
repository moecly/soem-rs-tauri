import { useState } from 'react';
import { Button, Space } from 'antd';
import { PlayCircleOutlined, PauseCircleOutlined } from '@ant-design/icons';
import { useEtherCAT } from '../contexts/EtherCATContext';
import { useMockRealtimeData, extractMonitoredEntries } from '../hooks/useMockRealtimeData';
import SlaveSelector from '../components/monitor/SlaveSelector';
import RealtimeChart from '../components/monitor/RealtimeChart';
import DataGrid from '../components/monitor/DataGrid';
import GlassCard from '../components/GlassCard';

export default function MonitorPage() {
  const { slaves } = useEtherCAT();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const monitored = extractMonitoredEntries(slaves, selectedIds);
  const { series, running, start, stop } = useMockRealtimeData(monitored);

  return (
    <div>
      <h2 style={{ margin: '0 0 20px 0', fontWeight: 600 }}>实时监控</h2>
      <GlassCard>
        <Space wrap size="middle">
          <SlaveSelector
            slaves={slaves}
            selectedIds={selectedIds}
            onChange={setSelectedIds}
          />
          <Button
            type="primary"
            shape="round"
            icon={running ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
            onClick={running ? stop : start}
            style={{ fontWeight: 500 }}
          >
            {running ? '暂停' : '开始'}
          </Button>
        </Space>
      </GlassCard>

      <GlassCard title="实时波形" style={{ marginTop: 16 }}>
        <RealtimeChart series={series} />
      </GlassCard>

      <GlassCard title="数据表" style={{ marginTop: 16 }} noPadding>
        <div style={{ padding: '4px 4px 0' }}>
          <DataGrid series={series} />
        </div>
      </GlassCard>
    </div>
  );
}
