import { Descriptions, Tag } from 'antd';
import { SlaveDevice } from '../../types/ethercat';
import SlaveStateTag from '../slaves/SlaveStateTag';
import SlaveStatusBadge from '../slaves/SlaveStatusBadge';
import { formatHex } from '../../utils/formatters';
import GlassCard from '../GlassCard';

export default function SlaveInfoCard({ slave }: { slave: SlaveDevice }) {
  return (
    <GlassCard noPadding>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(79, 124, 255, 0.1)' }}>
        <h3 style={{ margin: 0, fontWeight: 600 }}>
          从站信息
        </h3>
      </div>
      <div style={{ padding: 20 }}>
        <Descriptions bordered size="small" column={3}>
          <Descriptions.Item label="设备名">{slave.name}</Descriptions.Item>
          <Descriptions.Item label="产品名">{slave.identity.productName}</Descriptions.Item>
          <Descriptions.Item label="厂商">{slave.identity.vendorName}</Descriptions.Item>
          <Descriptions.Item label="Vendor ID">{formatHex(slave.identity.vendorId)}</Descriptions.Item>
          <Descriptions.Item label="Product Code">{formatHex(slave.identity.productCode)}</Descriptions.Item>
          <Descriptions.Item label="Revision">{formatHex(slave.identity.revisionNumber)}</Descriptions.Item>
          <Descriptions.Item label="Serial">{formatHex(slave.identity.serialNumber)}</Descriptions.Item>
          <Descriptions.Item label="AL 状态"><SlaveStateTag state={slave.alState} /></Descriptions.Item>
          <Descriptions.Item label="在线"><SlaveStatusBadge online={slave.online} /></Descriptions.Item>
          <Descriptions.Item label="输入字节">{slave.inputBytes}</Descriptions.Item>
          <Descriptions.Item label="输出字节">{slave.outputBytes}</Descriptions.Item>
          <Descriptions.Item label="错误码">
            {slave.errorCode === 0 ? '-' : <Tag color="red">{formatHex(slave.errorCode)}</Tag>}
          </Descriptions.Item>
        </Descriptions>
      </div>
    </GlassCard>
  );
}
