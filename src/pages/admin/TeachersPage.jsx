import { useState } from 'react';
import { Table, Button, Space, Typography, Modal, Form, Input } from 'antd';
import { PlusCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import { useGetTeachers, useAddTeacher, useDeleteTeacher, useEditTeacher } from '../../hooks/teacherHooks';
import ActionCol from '../../components/ActionCol';

const { Title, Text } = Typography;

const TeachersPage = () => {
  const [page, setPage]       = useState(1);
  const [modalOpen, setOpen]  = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewRecord, setView] = useState(null);
  const [form] = Form.useForm();

  const { data, isLoading, refetch } = useGetTeachers(page);
  const add = useAddTeacher();
  const del = useDeleteTeacher();
  const ed  = useEditTeacher();

  const openAdd  = () => { setEditing(null); form.resetFields(); setOpen(true); };
  const openEdit = (r) => { setEditing(r); form.setFieldsValue(r); setOpen(true); };
  const handleOk = () => {
    form.validateFields().then((values) => {
      const onDone = () => { setOpen(false); setEditing(null); };
      editing ? ed.mutate({ id: editing._id, ...values }, { onSuccess: onDone })
              : add.mutate(values, { onSuccess: onDone });
    }).catch(() => {});
  };

  const columns = [
    { title: 'STT',            key: 'stt',           width: 60, render: (_, __, i) => i + 1 },
    { title: 'Họ tên',         dataIndex: 'fullName',     key: 'fullName' },
    { title: 'Email',          dataIndex: 'email',         key: 'email' },
    { title: 'Khoa / Bộ môn',  dataIndex: 'department',   key: 'department' },
    { title: 'Mã giảng viên',  dataIndex: 'identityCode', key: 'identityCode' },
    { title: 'Số điện thoại',  dataIndex: 'phoneNumber',  key: 'phoneNumber' },
    { title: 'Thao tác', key: 'actions', align: 'center',
      render: (_, r) => <ActionCol record={r} onView={setView} onEdit={openEdit} onDelete={(id) => del.mutate(id)} /> },
  ];

  return (
    <>
      <Title level={4} style={{ marginTop: 0, marginBottom: 16 }}>Quản lý giảng viên</Title>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Button type="primary" icon={<PlusCircleOutlined />} onClick={openAdd}>Thêm mới</Button>
        <Space>
          <Button icon={<ReloadOutlined />} onClick={() => refetch()}>Tải lại</Button>
          <Text>Tổng số: <strong>{data?.total ?? 0}</strong></Text>
        </Space>
      </div>

      <Table
        dataSource={data?.data ?? []} columns={columns} rowKey="_id" loading={isLoading}
        pagination={{ current: page, pageSize: 10, total: data?.total ?? 0, onChange: setPage }}
      />

      <Modal title="Thông tin giảng viên" open={!!viewRecord} onCancel={() => setView(null)} footer={null}>
        {viewRecord && (
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['Họ tên', viewRecord.fullName],
              ['Email', viewRecord.email],
              ['Mã giảng viên', viewRecord.identityCode],
              ['Khoa / Bộ môn', viewRecord.department],
              ['Số điện thoại', viewRecord.phoneNumber ?? 'Chưa cập nhật'],
            ].map(([label, value]) => (
              <div key={label}>
                <Text type="secondary" style={{ fontSize: 12 }}>{label}</Text>
                <div><Text strong>{value}</Text></div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      <Modal
        title={editing ? 'Chỉnh sửa giảng viên' : 'Thêm giảng viên mới'}
        open={modalOpen} onOk={handleOk} onCancel={() => setOpen(false)}
        okText="Lưu" cancelText="Hủy" confirmLoading={add.isPending || ed.isPending} destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="fullName" label="Họ tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }, { type: 'email' }]}><Input /></Form.Item>
          <Form.Item name="identityCode" label="Mã giảng viên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="department" label="Khoa / Bộ môn" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="phoneNumber" label="Số điện thoại"><Input /></Form.Item>
          {!editing && <Form.Item name="password" label="Mật khẩu" rules={[{ required: true }]}><Input.Password /></Form.Item>}
        </Form>
      </Modal>
    </>
  );
};

export default TeachersPage;
