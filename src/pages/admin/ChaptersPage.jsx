import { useState } from 'react';
import { Table, Button, Space, Typography, Modal, Form, Input, Select, InputNumber } from 'antd';
import { PlusCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import { useGetChapters, useAddChapter, useDeleteChapter, useEditChapter } from '../../hooks/chapterHooks';
import { useGetAllSubjects } from '../../hooks/subjectHooks';
import { fmtDate } from '../../hooks/adminHooks';
import ActionCol from '../../components/ActionCol';

const { Title, Text } = Typography;

const ChaptersPage = () => {
  const [page, setPage]       = useState(1);
  const [modalOpen, setOpen]  = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const { data, isLoading, refetch }  = useGetChapters(page);
  const { data: allSubjects }         = useGetAllSubjects();
  const add = useAddChapter();
  const del = useDeleteChapter();
  const ed  = useEditChapter();

  const subjectOptions = (allSubjects?.data ?? []).map(s => ({
    value: s._id,
    label: `${s.name} (${s.subjectCode ?? ''})`,
  }));

  const openAdd  = () => { setEditing(null); form.resetFields(); setOpen(true); };
  const openEdit = (r) => {
    setEditing(r);
    form.setFieldsValue({ ...r, subjectId: r.subjectId?._id ?? r.subjectId });
    setOpen(true);
  };
  const handleOk = () => {
    form.validateFields().then((values) => {
      const onDone = () => { setOpen(false); setEditing(null); };
      editing ? ed.mutate({ id: editing._id, ...values }, { onSuccess: onDone })
              : add.mutate(values, { onSuccess: onDone });
    }).catch(() => {});
  };

  const columns = [
    { title: 'STT',           key: 'stt',              width: 60, render: (_, __, i) => i + 1 },
    { title: 'Tên chapter',   dataIndex: 'name',           key: 'name' },
    { title: 'Số chương',     dataIndex: 'chapterNumber',  key: 'chapterNumber' },
    { title: 'Môn học', key: 'subject', render: (_, r) => {
      const s = r.subjectId && typeof r.subjectId === 'object' ? r.subjectId : null;
      return s ? `${s.name} (${s.subjectCode ?? ''})` : '';
    }},
    { title: 'Ngày cập nhật', dataIndex: 'updatedAt', key: 'updatedAt', render: fmtDate },
    { title: 'Thao tác', key: 'actions', align: 'center',
      render: (_, r) => <ActionCol record={r} onView={null} onEdit={openEdit} onDelete={(id) => del.mutate(id)} /> },
  ];

  return (
    <>
      <Title level={4} style={{ marginTop: 0, marginBottom: 16 }}>Quản lý chương</Title>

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

      <Modal
        title={editing ? 'Chỉnh sửa chương' : 'Thêm chương mới'}
        open={modalOpen} onOk={handleOk} onCancel={() => setOpen(false)}
        okText="Lưu" cancelText="Hủy" confirmLoading={add.isPending || ed.isPending} destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="name" label="Tên chapter" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="chapterNumber" label="Số chương" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>
          <Form.Item name="subjectId" label="Môn học" rules={[{ required: true }]}>
            <Select
              options={subjectOptions}
              placeholder="Chọn môn học"
              showSearch
              filterOption={(input, opt) => opt.label.toLowerCase().includes(input.toLowerCase())}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ChaptersPage;
