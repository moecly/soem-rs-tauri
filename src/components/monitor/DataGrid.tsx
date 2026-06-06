import { Table } from 'antd';
import { RealtimeSeries } from '../../types/ethercat';

interface Props {
  series: RealtimeSeries[];
}

export default function DataGrid({ series }: Props) {
  const rows = series.map(s => {
    const latest = s.data.length > 0 ? s.data[s.data.length - 1] : null;
    return {
      key: `${s.slaveId}-${s.pdoIndex}-${s.subIndex}`,
      slaveId: s.slaveId,
      entryName: s.entryName,
      value: latest?.value ?? '-',
      min: s.data.length > 0 ? Math.min(...s.data.map(d => d.value)) : '-',
      max: s.data.length > 0 ? Math.max(...s.data.map(d => d.value)) : '-',
      points: s.data.length,
    };
  });

  return (
    <Table
      dataSource={rows}
      pagination={false}
      size="small"
      columns={[
        { title: '从站', dataIndex: 'slaveId', key: 'slaveId', width: 60 },
        { title: '条目', dataIndex: 'entryName', key: 'entryName' },
        { title: '当前值', dataIndex: 'value', key: 'value', width: 100 },
        { title: '最小值', dataIndex: 'min', key: 'min', width: 100 },
        { title: '最大值', dataIndex: 'max', key: 'max', width: 100 },
        { title: '数据点', dataIndex: 'points', key: 'points', width: 80 },
      ]}
    />
  );
}
