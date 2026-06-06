import { Table, InputNumber, Tag, Button, message } from 'antd';
import { useState } from 'react';
import { SdoEntry } from '../../types/ethercat';
import { formatHex } from '../../utils/formatters';

interface Props {
  entries: SdoEntry[];
}

export default function SdoConfigTab({ entries }: Props) {
  const [values, setValues] = useState<Record<string, number | string>>(
    Object.fromEntries(entries.map(e => [`${e.index}-${e.subIndex}`, e.value])),
  );

  const handleChange = (key: string, val: number | string | null) => {
    if (val !== null) {
      setValues(prev => ({ ...prev, [key]: val }));
    }
  };

  const handleWrite = () => {
    message.success('配置已写入（模拟）');
  };

  return (
    <div>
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
          {
            title: '访问',
            dataIndex: 'access',
            key: 'access',
            width: 60,
            render: (a: string) => {
              const color = a === 'rw' ? 'green' : a === 'wo' ? 'orange' : 'default';
              return <Tag color={color}>{a.toUpperCase()}</Tag>;
            },
          },
          {
            title: '当前值',
            key: 'value',
            width: 120,
            render: (_, r) => {
              const key = `${r.index}-${r.subIndex}`;
              const val = values[key] ?? r.value;
              if (r.access === 'ro') return String(val);
              return (
                <InputNumber
                  value={typeof val === 'number' ? val : Number(val)}
                  onChange={v => handleChange(key, v)}
                  size="small"
                  style={{ width: '100%' }}
                />
              );
            },
          },
          { title: '默认值', key: 'default', width: 90, render: (_, r) => String(r.defaultValue) },
          { title: '最小值', dataIndex: 'minValue', key: 'minValue', width: 80 },
          { title: '最大值', dataIndex: 'maxValue', key: 'maxValue', width: 80 },
          { title: '描述', dataIndex: 'description', key: 'description', ellipsis: true },
        ]}
      />
      <div style={{ marginTop: 16, textAlign: 'right' }}>
        <Button type="primary" onClick={handleWrite}>
          写入配置
        </Button>
      </div>
    </div>
  );
}
