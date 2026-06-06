import { Descriptions } from 'antd';
import { useEtherCAT } from '../contexts/EtherCATContext';
import TopologyDiagram from '../components/topology/TopologyDiagram';
import GlassCard from '../components/GlassCard';

export default function TopologyPage() {
  const { topology } = useEtherCAT();

  return (
    <div>
      <h2 style={{ margin: '0 0 20px 0', fontWeight: 600 }}>总线拓扑</h2>
      <GlassCard title="EtherCAT 总线拓扑">
        <TopologyDiagram topology={topology} />
      </GlassCard>
      <GlassCard title="拓扑信息" style={{ marginTop: 16 }}>
        <Descriptions bordered size="small" column={3}>
          <Descriptions.Item label="节点数">{topology.nodes.length}</Descriptions.Item>
          <Descriptions.Item label="连接数">{topology.links.length}</Descriptions.Item>
          <Descriptions.Item label="类型">
            {topology.isLinear ? '线性菊花链' : '分支拓扑'}
          </Descriptions.Item>
        </Descriptions>
      </GlassCard>
    </div>
  );
}
