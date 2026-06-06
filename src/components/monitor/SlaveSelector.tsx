import { Select } from 'antd';
import { SlaveDevice } from '../../types/ethercat';

interface Props {
  slaves: SlaveDevice[];
  selectedIds: number[];
  onChange: (ids: number[]) => void;
}

export default function SlaveSelector({ slaves, selectedIds, onChange }: Props) {
  return (
    <Select
      mode="multiple"
      placeholder="选择要监控的从站"
      value={selectedIds}
      onChange={onChange}
      style={{ minWidth: 300 }}
      options={slaves.map(s => ({
        label: `#${s.id} ${s.name} (${s.identity.productName})`,
        value: s.id,
      }))}
    />
  );
}
