import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Form, Input, Modal, message, Popconfirm, Space } from 'antd';

const App = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [form] = Form.useForm();

  const API_URL = 'https://jsonplaceholder.typicode.com/posts';


  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setPosts(res.data.slice(0, 10)); 
    } catch (error) {
      message.error('Lỗi khi tải danh sách bài viết!');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);


  const handleAdd = () => {
    setEditingPost(null);
    form.resetFields();
    setIsModalVisible(true);
  };


  const handleEdit = (record) => {
    setEditingPost(record);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };


  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setPosts(posts.filter(post => post.id !== id));
      message.success('Xóa bài viết thành công!');
    } catch (error) {
      message.error('Lỗi khi xóa bài viết!');
    }
  };

  const handleFormSubmit = async (values) => {
    try {
      if (editingPost) {
        const res = await axios.put(`${API_URL}/${editingPost.id}`, values);
        setPosts(posts.map(post => post.id === editingPost.id ? { ...post, ...res.data } : post));
        message.success('Cập nhật bài viết thành công!');
      } else {
        const res = await axios.post(API_URL, values);
        const newPost = { ...res.data, id: Date.now() }; 
        setPosts([newPost, ...posts]);
        message.success('Thêm bài viết thành công!');
      }
      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      message.error('Có lỗi xảy ra, vui lòng thử lại!');
    }
  };

  const handleDownloadCSV = () => {
    const headers = ['ID', 'Title', 'Body'];
    const csvRows = [headers.join(',')];

    posts.forEach(post => {
      const title = `"${post.title.replace(/"/g, '""').replace(/\n/g, ' ')}"`;
      const body = `"${post.body.replace(/"/g, '""').replace(/\n/g, ' ')}"`;
      csvRows.push(`${post.id},${title},${body}`);
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'posts_list.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    message.success('Đã tải xuống file CSV!');
  };


  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: '10%',
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      width: '30%',
    },
    {
      title: 'Nội dung',
      dataIndex: 'body',
      key: 'body',
      width: '40%',
    },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button type="primary" onClick={() => handleEdit(record)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa bài viết này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Đồng ý"
            cancelText="Hủy"
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <h2>Quản lý Bài Viết</h2>
      
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={handleAdd}>
          Thêm Bài Viết
        </Button>
        <Button onClick={handleDownloadCSV}>
          Download CSV
        </Button>
      </Space>

      <Table 
        dataSource={posts} 
        columns={columns} 
        rowKey="id" 
        loading={loading} 
        bordered
      />

      <Modal
        title={editingPost ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
          <Form.Item
            name="title"
            label="Tiêu đề"
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}
          >
            <Input placeholder="Nhập tiêu đề bài viết" />
          </Form.Item>
          
          <Form.Item
            name="body"
            label="Nội dung"
            rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}
          >
            <Input.TextArea rows={4} placeholder="Nhập nội dung bài viết" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default App;