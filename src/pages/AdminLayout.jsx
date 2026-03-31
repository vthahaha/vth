import { Layout, Menu, Avatar, Typography, theme, Dropdown, Modal } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  TeamOutlined, UserOutlined, BookOutlined, UnorderedListOutlined,
  InfoCircleOutlined, LogoutOutlined,
} from '@ant-design/icons';
import { useGetMe, useLogout } from '../hooks/userHooks';

const { Header, Content, Sider } = Layout;
const { Text } = Typography;

const menuItems = [
  { key: '/admin/teachers', icon: <TeamOutlined />,         label: 'Quản lý giảng viên' },
  { key: '/admin/students', icon: <UserOutlined />,          label: 'Quản lý sinh viên' },
  { key: '/admin/subjects', icon: <BookOutlined />,          label: 'Quản lý môn học' },
  { key: '/admin/chapters', icon: <UnorderedListOutlined />, label: 'Quản lý chương' },
];

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();

  const { data: meData } = useGetMe();
  const logout = useLogout();

  const user     = meData?.data ?? meData ?? {};
  const userName = user.fullName ?? 'Admin';

  const handleLogout = () => {
    Modal.confirm({
      title: 'Đăng xuất',
      content: 'Bạn có chắc chắn muốn đăng xuất?',
      okText: 'Đăng xuất',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },
      onOk: async () => {
        try { await logout.mutateAsync(); } catch (_) {}
        localStorage.removeItem('access_token');
        navigate('/login', { replace: true });
      },
    });
  };

  const userDropdown = {
    items: [
      { key: 'info',   icon: <InfoCircleOutlined />, label: 'Thông tin cá nhân', onClick: () => navigate('/admin/profile') },
      { type: 'divider' },
      { key: 'logout', icon: <LogoutOutlined />,      label: 'Đăng xuất', danger: true, onClick: handleLogout },
    ],
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth="0" style={{ background: '#1a1f36', position: 'sticky', top: 0, height: '100vh' }}>
        <div style={{ padding: '16px 12px', color: 'white', fontWeight: 'bold', fontSize: 13 }}>
          VIRTUAL ELECTRONICS LABS
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          style={{ background: '#1a1f36', borderRight: 0 }}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>

      <Layout>
        <Header style={{
          padding: '0 24px', background: colorBgContainer,
          display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        }}>
          <Dropdown menu={userDropdown} placement="bottomRight">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', padding: '4px 8px', borderRadius: 8 }}
              onClick={(e) => e.preventDefault()}
            >
              <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#1677ff' }} />
              <Text strong>{userName}</Text>
            </div>
          </Dropdown>
        </Header>

        <Content style={{ margin: '24px 16px 0' }}>
          <div style={{ padding: 24, minHeight: 360, background: colorBgContainer, borderRadius: borderRadiusLG }}>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
