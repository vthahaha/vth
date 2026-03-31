import { useState } from 'react';
import { Card, Avatar, Typography, Descriptions, Button, Modal, Form, Input, Space } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useGetMe, useChangePassword } from '../../hooks/userHooks';

const { Title, Text } = Typography;

const ProfilePage = () => {
  const [pwOpen, setPwOpen] = useState(false);
  const [form] = Form.useForm();

  const { data: meData, isLoading } = useGetMe();
  const changePassword = useChangePassword();

  const user = meData?.data ?? meData ?? {};

  const handleChangePw = () => {
    form.validateFields().then(({ currentPassword, newPassword }) => {
      changePassword.mutate(
        { currentPassword, newPassword },
        { onSuccess: () => { setPwOpen(false); form.resetFields(); } },
      );
    }).catch(() => {});
  };

  const infoItems = [
    { label: 'Họ tên',         value: user.fullName },
    { label: 'Email',          value: user.email },
    { label: 'Vai trò',        value: user.systemRole ?? user.role },
    { label: 'Số điện thoại',  value: user.phoneNumber },
    { label: 'Khoa / Bộ môn',  value: user.department },
    { label: 'Mã số',          value: user.identityCode },
  ].filter(item => item.value);

  return (
    <>
      <Title level={4} style={{ marginTop: 0, marginBottom: 24 }}>Thông tin cá nhân</Title>

      <Card loading={isLoading} style={{ maxWidth: 640 }}>
        <Space direction="vertical" size={24} style={{ width: '100%' }}>
          <Space size={16} align="center">
            <Avatar size={72} icon={<UserOutlined />} style={{ backgroundColor: '#1677ff', flexShrink: 0 }} />
            <div>
              <Title level={4} style={{ margin: 0 }}>{user.fullName ?? '—'}</Title>
              <Text type="secondary">{user.email}</Text>
            </div>
          </Space>

          <Descriptions column={1} bordered size="middle">
            {infoItems.map(({ label, value }) => (
              <Descriptions.Item key={label} label={label}>{value}</Descriptions.Item>
            ))}
          </Descriptions>

          <Button icon={<LockOutlined />} onClick={() => { form.resetFields(); setPwOpen(true); }}>
            Đổi mật khẩu
          </Button>
        </Space>
      </Card>

      <Modal
        title="Đổi mật khẩu"
        open={pwOpen}
        onOk={handleChangePw}
        onCancel={() => setPwOpen(false)}
        okText="Xác nhận"
        cancelText="Hủy"
        confirmLoading={changePassword.isPending}
        destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="currentPassword" label="Mật khẩu hiện tại" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="newPassword" label="Mật khẩu mới" rules={[{ required: true }, { min: 6, message: 'Tối thiểu 6 ký tự' }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item
            name="confirmPassword"
            label="Xác nhận mật khẩu mới"
            dependencies={['newPassword']}
            rules={[
              { required: true },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  return !value || getFieldValue('newPassword') === value
                    ? Promise.resolve()
                    : Promise.reject('Mật khẩu xác nhận không khớp!');
                },
              }),
            ]}
          >
            <Input.Password />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ProfilePage;
