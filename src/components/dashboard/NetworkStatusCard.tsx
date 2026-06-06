import { Badge } from 'antd';
import { ApiOutlined } from '@ant-design/icons';
import { NetworkStatus } from '../../types/ethercat';

export default function NetworkStatusCard({ status }: { status: NetworkStatus }) {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #1e1e3a 100%)',
        border: '1px solid rgba(79, 124, 255, 0.15)',
        borderRadius: 12,
        padding: 20,
        height: '100%',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, marginBottom: 8 }}>
            网络状态
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>
            {status.connected ? '已连接' : '未连接'}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, marginTop: 6 }}>
            {status.interfaceName}
          </div>
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            background: 'rgba(79, 124, 255, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ApiOutlined style={{ fontSize: 22, color: '#4f7cff' }} />
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <Badge
          status={status.connected ? 'success' : 'error'}
          text={
            <span style={{ color: status.connected ? '#36b37e' : '#ff5630', fontSize: 12 }}>
              {status.connected ? '通信正常' : '通信中断'}
            </span>
          }
        />
      </div>
    </div>
  );
}
