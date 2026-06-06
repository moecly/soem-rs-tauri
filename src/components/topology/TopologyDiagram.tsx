import { useNavigate } from 'react-router-dom';
import { NetworkTopology } from '../../types/ethercat';
import SlaveNode from './SlaveNode';

interface Props {
  topology: NetworkTopology;
}

export default function TopologyDiagram({ topology }: Props) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        overflowX: 'auto',
        padding: '32px 16px',
      }}
    >
      {topology.nodes.map((node, i) => (
        <div key={node.id} style={{ display: 'flex', alignItems: 'center' }}>
          {i > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', margin: '0 4px' }}>
              <div
                style={{
                  width: 36,
                  height: 2,
                  background: 'linear-gradient(90deg, rgba(79,124,255,0.5), rgba(79,124,255,0.2))',
                }}
              />
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderTop: '5px solid transparent',
                  borderBottom: '5px solid transparent',
                  borderLeft: '7px solid rgba(79,124,255,0.5)',
                }}
              />
            </div>
          )}
          <SlaveNode
            node={node}
            onClick={node.slaveId ? () => navigate(`/slaves/${node.slaveId}`) : undefined}
          />
        </div>
      ))}
    </div>
  );
}
