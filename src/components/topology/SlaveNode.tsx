import { Tooltip } from 'antd';
import { TopologyNode } from '../../types/ethercat';
import { getAlStateColor } from '../../utils/colors';
import { useEtherCAT } from '../../contexts/EtherCATContext';

interface Props {
  node: TopologyNode;
  onClick?: () => void;
}

export default function SlaveNode({ node, onClick }: Props) {
  const { slaves } = useEtherCAT();
  const slave = node.slaveId ? slaves.find(s => s.id === node.slaveId) : undefined;

  const isMaster = node.type === 'master';
  const stateColor = slave ? getAlStateColor(slave.alState) : undefined;

  const tooltipContent = slave
    ? `${slave.name} — ${slave.alState} | 输入: ${slave.inputBytes}B 输出: ${slave.outputBytes}B`
    : isMaster
      ? 'EtherCAT 主站'
      : node.label;

  return (
    <Tooltip title={tooltipContent}>
      <div
        className="topology-node"
        onClick={onClick}
        style={{
          width: 130,
          padding: '14px 10px',
          background: isMaster
            ? 'linear-gradient(135deg, #4f7cff 0%, #7c3aed 100%)'
            : '#1a1a2e',
          border: isMaster ? 'none' : `2px solid ${stateColor || 'rgba(79, 124, 255, 0.3)'}`,
          borderRadius: 12,
          textAlign: 'center',
          cursor: onClick ? 'pointer' : 'default',
          boxShadow: isMaster
            ? '0 4px 12px rgba(79, 124, 255, 0.3)'
            : '0 2px 8px rgba(0, 0, 0, 0.3)',
        }}
      >
        <div
          style={{
            color: '#fff',
            fontWeight: 600,
            fontSize: 14,
            marginBottom: 4,
          }}
        >
          {node.label}
        </div>
        {isMaster ? (
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 11 }}>Master</div>
        ) : (
          <>
            <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11 }}>
              #{node.slaveId}
            </div>
            {slave && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  marginTop: 6,
                  padding: '1px 8px',
                  borderRadius: 4,
                  background: `${stateColor}22`,
                  fontSize: 10,
                  color: stateColor,
                  fontWeight: 600,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: stateColor,
                  }}
                />
                {slave.alState}
              </div>
            )}
          </>
        )}
      </div>
    </Tooltip>
  );
}
