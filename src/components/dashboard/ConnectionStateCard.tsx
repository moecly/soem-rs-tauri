import { ClockCircleOutlined } from '@ant-design/icons';
import { NetworkStatus } from '../../types/ethercat';

export default function ConnectionStateCard({ status }: { status: NetworkStatus }) {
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
            周期时间
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2 }}>
            {status.cycleTimeUs}
            <span style={{ fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.45)', marginLeft: 4 }}>
              μs
            </span>
          </div>
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            background: 'rgba(255, 171, 0, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ClockCircleOutlined style={{ fontSize: 22, color: '#ffab00' }} />
        </div>
      </div>
    </div>
  );
}
