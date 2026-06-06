import { Menu } from 'antd';
import {
  DashboardOutlined,
  ApartmentOutlined,
  UnorderedListOutlined,
  LineChartOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: '仪表盘' },
  { key: '/topology', icon: <ApartmentOutlined />, label: '拓扑图' },
  { key: '/slaves', icon: <UnorderedListOutlined />, label: '从站列表' },
  { key: '/monitor', icon: <LineChartOutlined />, label: '实时监控' },
];

export default function SidebarMenu() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[location.pathname.startsWith('/slaves/') ? '/slaves' : location.pathname]}
      items={menuItems}
      onClick={({ key }) => navigate(key)}
      style={{
        borderRight: 'none',
        marginTop: 8,
        padding: '0 8px',
      }}
    />
  );
}
