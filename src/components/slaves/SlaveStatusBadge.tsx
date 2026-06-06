import { Badge } from 'antd';

export default function SlaveStatusBadge({ online }: { online: boolean }) {
  return (
    <Badge
      status={online ? 'success' : 'error'}
      text={online ? '在线' : '离线'}
    />
  );
}
