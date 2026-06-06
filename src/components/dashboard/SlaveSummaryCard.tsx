import { AppstoreOutlined, CheckCircleOutlined, WarningOutlined } from '@ant-design/icons';
import { NetworkStatus } from '../../types/ethercat';

interface StatCardProps {
  title: string;
  value: string | number;
  suffix?: string;
  icon: React.ReactNode;
  iconColor: string;
  valueStyle?: React.CSSProperties;
}

export function StatCard({ title, value, suffix, icon, iconColor, valueStyle }: StatCardProps) {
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
            {title}
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2, ...valueStyle }}>
            {value}
            {suffix && (
              <span style={{ fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.45)', marginLeft: 4 }}>
                {suffix}
              </span>
            )}
          </div>
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            background: `rgba(${iconColor}, 0.15)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export function SlaveCountCard({ status }: { status: NetworkStatus }) {
  return (
    <StatCard
      title="从站总数"
      value={status.slaveCount}
      suffix="台"
      icon={<AppstoreOutlined style={{ fontSize: 22, color: '#4f7cff' }} />}
      iconColor="79, 124, 255"
    />
  );
}

export function OpStateCard({ status }: { status: NetworkStatus }) {
  return (
    <StatCard
      title="OP 状态"
      value={`${status.operationalSlaves} / ${status.slaveCount}`}
      icon={<CheckCircleOutlined style={{ fontSize: 22, color: '#36b37e' }} />}
      iconColor="54, 179, 126"
      valueStyle={{ color: '#36b37e' }}
    />
  );
}

export function ErrorSlaveCard({ status }: { status: NetworkStatus }) {
  return (
    <StatCard
      title="异常从站"
      value={status.errorSlaves}
      suffix="台"
      icon={<WarningOutlined style={{ fontSize: 22, color: '#ff5630' }} />}
      iconColor="255, 86, 48"
      valueStyle={status.errorSlaves > 0 ? { color: '#ff5630' } : undefined}
    />
  );
}
