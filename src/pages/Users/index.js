import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Popconfirm, Space } from 'antd';
import apiClient from '../../services/api';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();


  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/users');
      setUsers(response.data);
    } catch (error) {
      message.error('Lỗi khi tải dữ liệu người dùng');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);


  const handleDelete = async (id) => {
    try {
      await apiClient.delete(`/users/${id}`);
      setUsers(users.filter(user => user.id !== id));
      message.success('Xóa người dùng thành công');
    } catch (error) {
      message.error('Lỗi khi xóa người dùng');
    }
  };


  const openModal = (record = null) => {
    setEditingId(record ? record.id : null);
    if (record) {
      form.setFieldsValue({
        username: record.username,
        email: record.email,
        phone: record.phone,
      });
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };


  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      if (editingId) {
        await apiClient.put(`/users/${editingId}`, values);
        setUsers(users.map(user => 
          user.id === editingId ? { ...user, ...values } : user
        ));
        
        message.success('Cập nhật người dùng thành công');
      } else {
        const res = await apiClient.post('/users', values);
        const newUser = { ...values, id: res.data.id || Date.now() };
        setUsers([newUser, ...users]);
        
        message.success('Thêm người dùng mới thành công');
      }
      setIsModalVisible(false);
    } catch (error) {
      console.error(error);
      message.error('Có lỗi xảy ra, vui lòng kiểm tra lại!');
    } finally {
      setLoading(false);
    }
  };


  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: 'Username', dataIndex: 'username', key: 'username' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Số điện thoại', dataIndex: 'phone', key: 'phone' },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button onClick={() => openModal(record)}>Sửa</Button>
          <Popconfirm title="Bạn có chắc chắn muốn xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Quản lý Người Dùng</h2>
        <Button type="primary" onClick={() => openModal()}>Thêm Người Dùng</Button>
      </div>
      
      <Table 
        columns={columns} 
        dataSource={users} 
        rowKey="id" 
        loading={loading}
        pagination={{ pageSize: 5 }} 
      />

      <Modal 
        title={editingId ? "Sửa thông tin" : "Thêm người dùng"} 
        open={isModalVisible} 
        onOk={handleSave} 
        onCancel={() => setIsModalVisible(false)}
        confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="Tên đăng nhập" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true, message: 'Vui lòng nhập số điện thoại!' }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Users;