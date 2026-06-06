import './App.css';
import { ConfigProvider, theme } from 'antd';
import { Routes, Route, Navigate } from 'react-router-dom';
import { EtherCATProvider } from './contexts/EtherCATContext';
import AppLayout from './components/layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import TopologyPage from './pages/TopologyPage';
import SlaveListPage from './pages/SlaveListPage';
import SlaveDetailPage from './pages/SlaveDetailPage';
import MonitorPage from './pages/MonitorPage';

const themeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#4f7cff',
    colorInfo: '#4f7cff',
    colorSuccess: '#36b37e',
    colorWarning: '#ffab00',
    colorError: '#ff5630',
    borderRadius: 8,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontSize: 14,
    colorBgContainer: '#1a1a2e',
    colorBgElevated: '#1e1e36',
    colorBgLayout: '#0f0f1e',
    colorBorderSecondary: '#2a2a4a',
    colorBorder: '#2a2a4a',
  },
  components: {
    Layout: {
      siderBg: '#12122a',
      headerBg: '#16162e',
    },
    Menu: {
      darkItemBg: '#12122a',
      darkItemSelectedBg: 'rgba(79, 124, 255, 0.2)',
      darkItemHoverBg: 'rgba(79, 124, 255, 0.1)',
    },
    Card: {
      colorBgContainer: '#1a1a2e',
    },
    Table: {
      colorBgContainer: '#1a1a2e',
      headerBg: '#1e1e36',
      rowHoverBg: 'rgba(79, 124, 255, 0.08)',
    },
    Input: {
      colorBgContainer: '#1e1e36',
    },
    Select: {
      colorBgContainer: '#1e1e36',
      optionSelectedBg: 'rgba(79, 124, 255, 0.2)',
    },
    InputNumber: {
      colorBgContainer: '#1e1e36',
    },
  },
};

export default function App() {
  return (
    <ConfigProvider theme={themeConfig}>
      <EtherCATProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/topology" element={<TopologyPage />} />
            <Route path="/slaves" element={<SlaveListPage />} />
            <Route path="/slaves/:id" element={<SlaveDetailPage />} />
            <Route path="/monitor" element={<MonitorPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </EtherCATProvider>
    </ConfigProvider>
  );
}
