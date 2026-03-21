import React from 'react';
import { Layout, Menu, Button, Table, Space, Avatar, Typography, Tooltip, Skeleton } from 'antd';
import {
  BarChartOutlined,
  TeamOutlined,
  BookOutlined,
  QuestionCircleOutlined,
  PlusOutlined,
  UploadOutlined,
  ReloadOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  UserOutlined
} from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import axiosClient from '../api/axiosClient';

const { Header, Sider, Content } = Layout;
const { Text, Title } = Typography;

const UserPage = () => {
  // 1. Gọi API lấy thông tin Quản trị viên (để hiển thị trên Header)
  const { data: currentUser, isLoading: isUserLoading } = useQuery({
    queryKey: ["userMe"],
    queryFn: async () => {
      const res = await axiosClient.get("/user/info/me");
      return res.data?.data || res.data;
    },
  });

  const { data: students, isLoading: isStudentsLoading, refetch } = useQuery({
    queryKey: ["studentList"],
    queryFn: async () => {
      try {
        const res = await axiosClient.get("/student/list");
        return res.data?.data || res.data || [];
      } catch (error) {
        console.error("Chưa có API List Sinh Viên hoặc lỗi:", error);
      }
    },
  });


  const columns = [
    {
      title: 'STT',
      dataIndex: 'stt',
      width: 60,
      align: 'center',
      render: (text, record, index) => index + 1 // Tự động đánh số thứ tự
    },
    { title: 'Họ tên', dataIndex: 'fullName', filterIcon: <SearchOutlined /> },
    { title: 'Email', dataIndex: 'email', filterIcon: <SearchOutlined /> },
    { title: 'Lớp hành chính', dataIndex: 'class', filterIcon: <SearchOutlined /> },
    { title: 'Mã sinh viên', dataIndex: 'studentCode', filterIcon: <SearchOutlined /> },
    { title: 'Số điện thoại', dataIndex: 'phone', filterIcon: <SearchOutlined /> },
    {
      title: 'Thao tác',
      key: 'action',
      align: 'center',
      render: () => (
        <Space size="middle">
          <Tooltip title="Xem chi tiết">
            <Button type="text" icon={<EyeOutlined style={{ color: '#1890ff' }} />} size="small" />
          </Tooltip>
          <Tooltip title="Chỉnh sửa">
            <Button type="text" icon={<EditOutlined style={{ color: '#595959' }} />} size="small" />
          </Tooltip>
          <Tooltip title="Xóa">
            <Button type="text" icon={<DeleteOutlined style={{ color: '#ff4d4f' }} />} size="small" />
          </Tooltip>
        </Space>
      )
    },
  ];


  const menuItems = [
    { key: 'dashboard', icon: <BarChartOutlined />, label: 'Thống kê' },
    { key: 'lecturers', icon: <TeamOutlined />, label: 'Quản lý giảng viên' },
    { key: 'students', icon: <TeamOutlined />, label: 'Quản lý sinh viên' },
    { key: 'subjects', icon: <BookOutlined />, label: 'Môn học' },
    { key: 'questions', icon: <QuestionCircleOutlined />, label: 'Quản lý câu hỏi' },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* HEADER */}
      <Header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#4b5563',
        padding: '0 24px',
        height: '64px'
      }}>
        <div style={{ color: '#fff', fontSize: '16px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: 28, height: 28, background: '#e53e3e', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 12 }}>⚡</span>
          </div>
          VIRTUAL ELECTRONICS LABS
        </div>
        <div style={{ color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
          {isUserLoading ? (
            <Skeleton.Avatar active size="small" />
          ) : (
            <>
              <Avatar icon={<UserOutlined />} src={currentUser?.avatar} />
              <span style={{ fontSize: '14px' }}>{currentUser?.fullName || currentUser?.email || "Lê Văn Quang"}</span>
            </>
          )}
        </div>
      </Header>

      <Layout>

        <Sider width={240} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['students']}
            style={{ height: '100%', borderRight: 0, paddingTop: 16 }}
            items={menuItems}
          />
        </Sider>


        <Layout style={{ padding: '24px', background: '#f5f7fa' }}>
          <Content style={{ background: '#fff', padding: 24, margin: 0, borderRadius: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>


            <Title level={4} style={{ marginTop: 0, marginBottom: 24 }}>Quản lý sinh viên</Title>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <Space>
                <Button type="primary" icon={<PlusOutlined />} style={{ background: '#4b5563' }}>
                  Thêm mới
                </Button>
                <Button type="link" icon={<UploadOutlined />}>
                  Import danh sách
                </Button>
              </Space>

              <Space>
                <Button icon={<ReloadOutlined />} onClick={() => refetch()}>Tải lại</Button>
                <Text style={{ fontWeight: 500, marginLeft: 8 }}>
                  <u>Tổng số: {students?.length || 0}</u>
                </Text>
              </Space>
            </div>

            {/* Bảng Dữ Liệu */}
            <Table
              columns={columns}
              dataSource={students}
              loading={isStudentsLoading}
              pagination={{ pageSize: 10, showSizeChanger: false }}
              bordered={true}
              size="middle"
              rowKey={(record) => record.studentCode || record.id || Math.random()}
            />

          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};


export default UserPage;