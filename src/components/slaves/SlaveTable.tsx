import { Table, Button, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import { SlaveDevice, ALState } from '../../types/ethercat';
import SlaveStateTag from './SlaveStateTag';
import SlaveStatusBadge from './SlaveStatusBadge';
import { formatHex } from '../../utils/formatters';

interface Props {
  slaves: SlaveDevice[];
}

export default function SlaveTable({ slaves }: Props) {
  const navigate = useNavigate();

  return (
    <Table
      dataSource={slaves}
      rowKey="id"
      columns={[
        { title: '位置', dataIndex: 'id', key: 'id', width: 70, sorter: (a, b) => a.id - b.id },
        { title: '设备名', dataIndex: 'name', key: 'name' },
        { title: '产品名', key: 'productName', render: (_, r) => r.identity.productName },
        {
          title: '厂商',
          key: 'vendor',
          render: (_, r) => r.identity.vendorName,
          filters: [...new Set(slaves.map(s => s.identity.vendorName))].map(v => ({ text: v, value: v })),
          onFilter: (value, record) => record.identity.vendorName === value,
        },
        {
          title: 'AL 状态',
          dataIndex: 'alState',
          key: 'alState',
          render: (state: ALState) => <SlaveStateTag state={state} />,
          filters: Object.values(ALState).map(s => ({ text: s, value: s })),
          onFilter: (value, record) => record.alState === value,
        },
        {
          title: '在线',
          dataIndex: 'online',
          key: 'online',
          render: (online: boolean) => <SlaveStatusBadge online={online} />,
        },
        { title: '输入字节', dataIndex: 'inputBytes', key: 'inputBytes', width: 90 },
        { title: '输出字节', dataIndex: 'outputBytes', key: 'outputBytes', width: 90 },
        {
          title: '错误码',
          dataIndex: 'errorCode',
          key: 'errorCode',
          render: (code: number) => code === 0 ? '-' : <Tag color="red">{formatHex(code)}</Tag>,
          width: 100,
        },
        {
          title: '操作',
          key: 'action',
          width: 80,
          render: (_, record) => (
            <Button type="link" size="small" onClick={() => navigate(`/slaves/${record.id}`)}>
              详情
            </Button>
          ),
        },
      ]}
    />
  );
}
