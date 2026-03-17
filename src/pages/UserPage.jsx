import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, Avatar, Descriptions, Spin, Button, Typography, Tag, message } from "antd";
import { UserOutlined, LogoutOutlined, MailOutlined, IdcardOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../layouts/Admin";
import { getMyProfile } from "../services/userService";

const { Title, Text } = Typography;

const ProfilePage = () => {
    const navigate = useNavigate();

    const { data, isLoading, isError } = useQuery({
        queryKey: ["myProfile"],
        queryFn: getMyProfile,
        retry: 1,
    });

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        message.success("Đã đăng xuất!");
        navigate("/login");
    };

    const user = data?.data || data;

    return (
        <AdminLayout>
            <div style={{ maxWidth: 700, margin: "0 auto" }}>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 24,
                    }}
                >
                    <Title level={3} style={{ margin: 0 }}>
                        Thông tin tài khoản
                    </Title>
                    <Button
                        danger
                        icon={<LogoutOutlined />}
                        onClick={handleLogout}
                    >
                        Đăng xuất
                    </Button>
                </div>

                {isLoading && (
                    <div style={{ textAlign: "center", padding: 80 }}>
                        <Spin size="large" tip="Đang tải thông tin..." />
                    </div>
                )}

                {isError && (
                    <Card style={{ textAlign: "center", padding: 40 }}>
                        <Text type="danger">Không thể tải thông tin. Vui lòng thử lại.</Text>
                    </Card>
                )}

                {!isLoading && user && (
                    <Card
                        style={{ borderRadius: 12, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
                    >
                        {/* Avatar + tên */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 24,
                                padding: "16px 0 24px 0",
                                borderBottom: "1px solid #f0f0f0",
                                marginBottom: 24,
                            }}
                        >
                            <Avatar
                                size={80}
                                icon={<UserOutlined />}
                                src={user.avatar}
                                style={{
                                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    flexShrink: 0,
                                }}
                            />
                            <div>
                                <Title level={4} style={{ margin: 0 }}>
                                    {user.fullName || user.name || user.username || "Người dùng"}
                                </Title>
                                <Text type="secondary">
                                    <MailOutlined style={{ marginRight: 6 }} />
                                    {user.email}
                                </Text>
                                {user.role && (
                                    <div style={{ marginTop: 8 }}>
                                        <Tag color="purple">{user.role}</Tag>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Chi tiết */}
                        <Descriptions
                            column={1}
                            labelStyle={{ fontWeight: 600, width: 160 }}
                            bordered
                        >
                            {user.id && (
                                <Descriptions.Item label="ID">
                                    <Text copyable>{user.id}</Text>
                                </Descriptions.Item>
                            )}
                            {(user.fullName || user.name) && (
                                <Descriptions.Item label="Họ và tên">
                                    {user.fullName || user.name}
                                </Descriptions.Item>
                            )}
                            {user.username && (
                                <Descriptions.Item label="Tên đăng nhập">
                                    {user.username}
                                </Descriptions.Item>
                            )}
                            {user.email && (
                                <Descriptions.Item label="Email">
                                    <MailOutlined style={{ marginRight: 6 }} />
                                    {user.email}
                                </Descriptions.Item>
                            )}
                            {user.identityCode && (
                                <Descriptions.Item label="Mã định danh">
                                    <IdcardOutlined style={{ marginRight: 6 }} />
                                    {user.identityCode}
                                </Descriptions.Item>
                            )}
                            {user.phone && (
                                <Descriptions.Item label="Số điện thoại">
                                    {user.phone}
                                </Descriptions.Item>
                            )}
                            {user.role && (
                                <Descriptions.Item label="Vai trò">
                                    <Tag color="purple">{user.role}</Tag>
                                </Descriptions.Item>
                            )}
                            {user.createdAt && (
                                <Descriptions.Item label="Ngày tạo">
                                    {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                                </Descriptions.Item>
                            )}
                        </Descriptions>
                    </Card>
                )}
            </div>
        </AdminLayout>
    );
};

export default UserPage;
