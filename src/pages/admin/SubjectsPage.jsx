import { useState } from 'react';
import { Table, Button, Space, Typography, Modal, Form, Input } from 'antd';
import { PlusCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import { useGetSubjects, useAddSubject, useDeleteSubject, useEditSubject } from '../../hooks/subjectHooks';
import { fmtDate } from '../../hooks/adminHooks';
import ActionCol from '../../components/ActionCol';

const { Title, Text } = Typography;

const SubjectsPage = () => {
  const [page, setPage]       = useState(1);
  const [modalOpen, setOpen]  = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewRecord, setView] = useState(null);
  const [form] = Form.useForm();

  const { data, isLoading, refetch } = useGetSubjects(page);
  const add = useAddSubject();
  const del = useDeleteSubject();
  const ed  = useEditSubject();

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
    { title: 'STT',           key: 'stt',         width: 60, render: (_, __, i) => i + 1 },
    { title: 'Tên môn học',   dataIndex: 'name',         key: 'name' },
    { title: 'Mã môn học',    dataIndex: 'subjectCode',  key: 'subjectCode' },
    { title: 'Ngày cập nhật', dataIndex: 'updatedAt',    key: 'updatedAt', render: fmtDate },
    { title: 'Thao tác', key: 'actions', align: 'center',
      render: (_, r) => <ActionCol record={r} onView={setView} onEdit={openEdit} onDelete={(id) => del.mutate(id)} /> },
  ];

  return (
    <>
      <Title level={4} style={{ marginTop: 0, marginBottom: 16 }}>Quản lý môn học</Title>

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

      <Modal title="Thông tin môn học" open={!!viewRecord} onCancel={() => setView(null)} footer={null}>
        {viewRecord && (
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['Tên môn học', viewRecord.name],
              ['Mã môn học', viewRecord.subjectCode],
              ['Ngày cập nhật', fmtDate(viewRecord.updatedAt)],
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
        title={editing ? 'Chỉnh sửa môn học' : 'Thêm môn học mới'}
        open={modalOpen} onOk={handleOk} onCancel={() => setOpen(false)}
        okText="Lưu" cancelText="Hủy" confirmLoading={add.isPending || ed.isPending} destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="name" label="Tên môn học" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="subjectCode" label="Mã môn học" rules={[{ required: true }]}><Input /></Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default SubjectsPage;
