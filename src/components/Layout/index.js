import { Layout, Menu, Button } from 'antd'
import { useLocation, Outlet, useNavigate } from 'react-router-dom';
import { DashboardOutlined, ShoppingOutlined, UserOutlined } from '@ant-design/icons';
import { LogoutOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const AdminLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        navigate('/login');
    };

    const menuItems = [
        { key: 'dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },      
        { key: 'products', icon: <ShoppingOutlined />, label: 'Products' },
        { key: 'users', icon: <UserOutlined />, label: 'Users' },
    ];

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider> 
                <div style={{ height: '32px', margin: '16px', background: 'rgba(255, 255, 255, 0.2)' }} />
                <Menu theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname.split('/')[1]]}
                    items={menuItems}
                    onClick={(e) => navigate(`/${e.key}`)}
                />
            </Sider>
            <Layout>
                <Header style={{ padding: '0 24px', background: 'rgba(255, 255, 255, 0.2)' }}>
                    <Button type="primary" danger icon={<LogoutOutlined />} onClick={handleLogout}>
            Đăng xuất
          </Button>
                </Header>
            <Content style={{ margin: '24px 16px', padding: '24px', background: '#fff', minHeight: 280 }}>
                <Outlet />
            </Content>
        </Layout>
    </Layout>
    );
};

export default AdminLayout;
