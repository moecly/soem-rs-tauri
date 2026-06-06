import { Table, Switch, InputNumber } from 'antd';
import { PdoEntry } from '../../types/ethercat';
import { formatHex } from '../../utils/formatters';

interface Props {
  entries: PdoEntry[];
  editable?: boolean;
  onChange?: (index: number, value: number | boolean) => void;
}

export default function PdoConfigTab({ entries, editable = false, onChange }: Props) {
  return (
    <Table
      dataSource={entries.map((e, i) => ({ ...e, key: i }))}
      pagination={false}
      size="small"
      columns={[
        {
          title: '索引',
          key: 'index',
          render: (_, r) => `${formatHex(r.index, 4)}:${r.subIndex}`,
          width: 120,
        },
        { title: '名称', dataIndex: 'name', key: 'name' },
        { title: '数据类型', dataIndex: 'dataType', key: 'dataType', width: 80 },
        { title: '位宽', dataIndex: 'bitLength', key: 'bitLength', width: 60 },
        {
          title: '值',
          dataIndex: 'value',
          key: 'value',
          width: 120,
          render: (val: number | boolean, _, idx) => {
            if (!editable) return String(val);
            if (typeof val === 'boolean') {
              return <Switch checked={val} onChange={v => onChange?.(idx, v)} />;
            }
            return (
              <InputNumber
                value={val}
                onChange={v => v !== null && onChange?.(idx, v)}
                size="small"
                style={{ width: '100%' }}
              />
            );
          },
        },
        {
          title: '方向',
          dataIndex: 'direction',
          key: 'direction',
          width: 70,
          render: (dir: string) => dir === 'RxPdo' ? '输出' : '输入',
        },
      ]}
    />
  );
}
