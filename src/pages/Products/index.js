import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Popconfirm, Space } from 'antd';
import apiClient from '../../services/api';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [editingId, setEditingId] = useState(null);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get('/products');
            setProducts(response.data);
        } catch (error) {
            message.error('Không thể tải sản phẩm. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        try {
            await apiClient.delete(`/products/${id}`);
            setProducts(products.filter(product => product.id !== id));
            form.resetFields();
            message.success('Sản phẩm đã được xóa');
        } catch (error) {
            message.error('Không thể xóa sản phẩm. Vui lòng thử lại sau.');
        }
    };

    const openModal = (record = null) => {
        setEditingId(record ? record.id : null);
        if (record) {
            form.setFieldsValue(record);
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

        await apiClient.put(`/products/${editingId}`, values);
        
        setProducts(products.map(item => 
          item.id === editingId ? { ...item, ...values } : item
        ));
        
        message.success('Cập nhật thành công');
      } else {
        const res = await apiClient.post('/products', values);
        const newProduct = { ...values, id: res.data.id || Date.now() }; 
        setProducts([newProduct, ...products]);
        
        message.success('Thêm mới thành công');
      }
      setIsModalVisible(false);
    } catch (error) {
      console.error(error);
      message.error('Có lỗi xảy ra!');
    } finally {
      setLoading(false);
    }
  };

    const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
    { title: 'Tên Sản Phẩm', dataIndex: 'title', key: 'title' },
    { title: 'Giá ($)', dataIndex: 'price', key: 'price' },
    { title: 'Danh mục', dataIndex: 'category', key: 'category' },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button onClick={() => openModal(record)}>Sửa</Button>
          <Popconfirm title="Bạn có chắc muốn xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <h2>Quản lý Sản Phẩm</h2>
        <Button type="primary" onClick={() => openModal()}>Thêm Mới</Button>
      </div>
      
      <Table 
        columns={columns} 
        dataSource={products} 
        rowKey="id" 
        loading={loading}
        pagination={{ pageSize: 5 }} 
      />

      <Modal 
        title={editingId ? "Sửa Sản Phẩm" : "Thêm Sản Phẩm"} 
        open={isModalVisible} 
        onOk={handleSave} 
        onCancel={() => setIsModalVisible(false)}
        confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="price" label="Giá ($)" rules={[{ required: true }]}><Input type="number" /></Form.Item>
          <Form.Item name="category" label="Danh mục" rules={[{ required: true }]}><Input /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Products;