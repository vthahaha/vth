import { Button, Popconfirm, Space } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const ActionCol = ({ record, onView, onEdit, onDelete }) => (
  <Space>
    {onView && (
      <Button type="text" icon={<EyeOutlined style={{ color: '#1677ff' }} />} onClick={() => onView(record)} />
    )}
    <Button type="text" icon={<EditOutlined style={{ color: '#faad14' }} />} onClick={() => onEdit(record)} />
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
);

export default ActionCol;
