import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axiosClient from '../api/axiosClient';
import {
  BarChartOutlined,
  TeamOutlined,
  UserOutlined,
  BookOutlined,
  QuestionCircleOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusCircleOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import {
  Layout, Menu, theme, Table, Button, Space,
  Typography, Avatar, Modal, Form, Input, Popconfirm, message,
} from 'antd';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

// ── API hooks ──────────────────────────────────────────────────────────────────
const useGetMe = () =>
  useQuery({
    queryKey: ['user-me'],
    queryFn: async () => {
      const res = await axiosClient.get('/user/info/me');
      return res.data;
    },
    enabled: !!localStorage.getItem('access_token'),
  });

const useGetTeachers = (page = 1, limit = 10) =>
  useQuery({
    queryKey: ['teachers', page, limit],
    queryFn: async () => {
      const res = await axiosClient.get(`/teacher/pageable?page=${page}&limit=${limit}`);
      return res.data;
    },
    enabled: !!localStorage.getItem('access_token'),
  });

const useGetStudents = (page = 1, limit = 10) =>
  useQuery({
    queryKey: ['students', page, limit],
    queryFn: async () => {
      const res = await axiosClient.get(`/student/pageable?page=${page}&limit=${limit}`);
      return res.data;
    },
    enabled: !!localStorage.getItem('access_token'),
  });

// ── Mutation hooks ─────────────────────────────────────────────────────────────
const useAddStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const res = await axiosClient.post('/student', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      message.success('Thêm sinh viên thành công!');
    },
    onError: () => message.error('Thêm sinh viên thất bại!'),
  });
};

const useDeleteStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await axiosClient.delete(`/student/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      message.success('Xóa sinh viên thành công!');
    },
    onError: () => message.error('Xóa sinh viên thất bại!'),
  });
};

const useAddTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const res = await axiosClient.post('/teacher', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      message.success('Thêm giảng viên thành công!');
    },
    onError: () => message.error('Thêm giảng viên thất bại!'),
  });
};

const useDeleteTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      const res = await axiosClient.delete(`/teacher/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      message.success('Xóa giảng viên thành công!');
    },
    onError: () => message.error('Xóa giảng viên thất bại!'),
  });
};

// ── Sidebar menu ───────────────────────────────────────────────────────────────
const menuItems = [
  { key: 'teachers', icon: <TeamOutlined />,           label: 'Quản lý giảng viên' },
  { key: 'students', icon: <UserOutlined />,            label: 'Quản lý sinh viên' },
];

// ── Build action column (needs onDelete callback) ──────────────────────────────
const makeActionColumn = (onDelete) => ({
  title: 'Thao tác',
  key: 'actions',
  align: 'center',
  render: (_, record) => (
    <Space>
      <Button type="text" icon={<EyeOutlined   style={{ color: '#1677ff' }} />} />
      <Button type="text" icon={<EditOutlined   style={{ color: '#faad14' }} />} />
      <Popconfirm
        title="Xác nhận xóa"
        description="Bạn có chắc chắn muốn xóa không?"
        okText="Xóa"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
        onConfirm={() => onDelete(record._id)}
      >
        <Button type="text" icon={<DeleteOutlined style={{ color: '#ff4d4f' }} />} />
      </Popconfirm>
    </Space>
  ),
});


const AdminPage = () => {
  const [activeMenu, setActiveMenu]   = useState('students');
  const [studentPage, setStudentPage] = useState(1);
  const [teacherPage, setTeacherPage] = useState(1);
  const [modalOpen, setModalOpen]     = useState(false);

  const [form] = Form.useForm();
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();

  const { data: meData } = useGetMe();
  const { data: studentsData, isLoading: loadingStudents, refetch: refetchStudents } = useGetStudents(studentPage);
  const { data: teachersData, isLoading: loadingTeachers, refetch: refetchTeachers } = useGetTeachers(teacherPage);

  const addStudent    = useAddStudent();
  const deleteStudent = useDeleteStudent();
  const addTeacher    = useAddTeacher();
  const deleteTeacher = useDeleteTeacher();

  const userName = meData?.data?.fullName ?? meData?.fullName ?? 'Admin';

  // ── Handlers ─────────────────────────────────────────────────────────────────
  const handleAdd = () => {
    form.resetFields();
    setModalOpen(true);
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      if (activeMenu === 'students') {
        addStudent.mutate(values, { onSuccess: () => setModalOpen(false) });
      } else {
        addTeacher.mutate(values, { onSuccess: () => setModalOpen(false) });
      }
    });
  };

  const handleDelete = (id) => {
    if (activeMenu === 'students') {
      deleteStudent.mutate(id);
    } else {
      deleteTeacher.mutate(id);
    }
  };


  const studentColumns = [
    { title: 'STT',            key: 'stt',           width: 60, render: (_, __, i) => i + 1 },
    { title: 'Họ tên',         dataIndex: 'fullName',     key: 'fullName' },
    { title: 'Email',          dataIndex: 'email',         key: 'email' },
    { title: 'Lớp hành chính', dataIndex: 'department',   key: 'department' },
    { title: 'Mã sinh viên',   dataIndex: 'identityCode', key: 'identityCode' },
    { title: 'Số điện thoại',  dataIndex: 'phoneNumber',  key: 'phoneNumber' },
    makeActionColumn(handleDelete),
  ];

  const teacherColumns = [
    { title: 'STT',            key: 'stt',           width: 60, render: (_, __, i) => i + 1 },
    { title: 'Họ tên',         dataIndex: 'fullName',     key: 'fullName' },
    { title: 'Email',          dataIndex: 'email',         key: 'email' },
    { title: 'Khoa / Bộ môn',  dataIndex: 'department',   key: 'department' },
    { title: 'Mã giảng viên',  dataIndex: 'identityCode', key: 'identityCode' },
    { title: 'Số điện thoại',  dataIndex: 'phoneNumber',  key: 'phoneNumber' },
    makeActionColumn(handleDelete),
  ];

  const renderSection = (title, columns, data, total, loading, page, setPage, refetch) => (
    <>
      <Title level={4} style={{ marginTop: 0, marginBottom: 16 }}>{title}</Title>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Button type="primary" icon={<PlusCircleOutlined />} onClick={handleAdd}>
          Thêm mới
        </Button>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={() => refetch()}>Tải lại</Button>
          <Text>Tổng số: <strong>{total}</strong></Text>
        </Space>
      </div>

      <Table
        dataSource={data}
        columns={columns}
        rowKey="_id"
        loading={loading}
        pagination={{ current: page, pageSize: 10, total, onChange: (p) => setPage(p) }}
      />
    </>
  );

  const renderContent = () => {
    if (activeMenu === 'students') {
      return renderSection(
        'Quản lý sinh viên', studentColumns,
        studentsData?.data ?? [], studentsData?.total ?? 0,
        loadingStudents, studentPage, setStudentPage, refetchStudents,
      );
    }
    if (activeMenu === 'teachers') {
      return renderSection(
        'Quản lý giảng viên', teacherColumns,
        teachersData?.data ?? [], teachersData?.total ?? 0,
        loadingTeachers, teacherPage, setTeacherPage, refetchTeachers,
      );
    }
    return <Text type="secondary">Chọn mục từ menu bên trái</Text>;
  };


  const isStudent  = activeMenu === 'students';
  const modalTitle = isStudent ? 'Thêm sinh viên mới' : 'Thêm giảng viên mới';
  const codeLabel  = isStudent ? 'Mã sinh viên'       : 'Mã giảng viên';
  const deptLabel  = isStudent ? 'Lớp hành chính'     : 'Khoa / Bộ môn';
  const isSaving   = addStudent.isPending || addTeacher.isPending;


  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth="0" style={{ background: '#1a1f36' }}>
        <div style={{
          padding: '16px 12px', color: 'white',
          fontWeight: 'bold', fontSize: 13,
        }}>
          VIRTUAL ELECTRONICS LABS
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeMenu]}
          style={{ background: '#1a1f36', borderRight: 0 }}
          items={menuItems}
          onClick={({ key }) => setActiveMenu(key)}
        />
      </Sider>

      <Layout>
        <Header style={{
          padding: '0 24px', background: colorBgContainer,
          display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        }}>
          <Space>
            <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#1677ff' }} />
            <Text strong>{userName}</Text>
          </Space>
        </Header>

        <Content style={{ margin: '24px 16px 0' }}>
          <div style={{
            padding: 24, minHeight: 360,
            background: colorBgContainer, borderRadius: borderRadiusLG,
          }}>
            {renderContent()}
          </div>
        </Content>
      </Layout>

      {/* ── Add Modal ──────────────────────────────────────────────────────────── */}
      <Modal
        title={modalTitle}
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={() => setModalOpen(false)}
        okText="Lưu"
        cancelText="Hủy"
        confirmLoading={isSaving}
        destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item
            name="fullName" label="Họ tên"
            rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email" label="Email"
            rules={[
              { required: true, message: 'Vui lòng nhập email' },
              { type: 'email', message: 'Email không hợp lệ' },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="identityCode" label={codeLabel}
            rules={[{ required: true, message: `Vui lòng nhập ${codeLabel.toLowerCase()}` }]}
          >
            <Input/>
          </Form.Item>

          <Form.Item
            name="department" label={deptLabel}
            rules={[{ required: true, message: `Vui lòng nhập ${deptLabel.toLowerCase()}` }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="phoneNumber" label="Số điện thoại">
            <Input/>
          </Form.Item>

          <Form.Item
            name="password" label="Mật khẩu"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
          >
            <Input.Password/>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default AdminPage;