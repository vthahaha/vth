import React from 'react';
import { Card, Typography, Row, Col, Statistic } from 'antd';
import { UserOutlined, ShoppingCartOutlined } from '@ant-design/icons';

const { Title } = Typography;

const Dashboard = () => {
  return (
    <div>
      <Title level={2}>Chào mừng đến với trang Quản trị</Title>
      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col span={8}>
          <Card>
            <Statistic title="Tổng số Users" value={10} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Tổng số Products" value={20} prefix={<ShoppingCartOutlined />} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;