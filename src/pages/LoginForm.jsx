import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/loginSchema";
import axiosClient from "../api/axiosClient";
import { useNavigate } from "react-router-dom";
import { Card, Form, Input, Button, Typography, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";

const { Title } = Typography;

function LoginForm() {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data) => {
        try {
            const res = await axiosClient.post("/user/login", data);
            const token = res?.data?.access_token || res?.access_token;
            if (token) {
                localStorage.setItem("access_token", token);
                message.success("Đăng nhập thành công!");
                navigate("/profile");
            } else {
                message.error("Không nhận được token từ server!");
            }
        } catch (error) {
            const errMsg = error?.response?.data?.message || "Đăng nhập thất bại!";
            message.error(errMsg);
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
        >
            <Card
                style={{
                    width: 400,
                    borderRadius: 12,
                    boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
                }}
            >
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <Title level={3} style={{ margin: 0, color: "#4a4a8a" }}>
                        🔐 Đăng nhập
                    </Title>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Form.Item
                        validateStatus={errors.email ? "error" : ""}
                        help={errors.email?.message}
                        style={{ marginBottom: 16 }}
                    >
                        <Input
                            prefix={<UserOutlined />}
                            placeholder="Email"
                            size="large"
                            {...register("email")}
                        />
                    </Form.Item>

                    <Form.Item
                        validateStatus={errors.password ? "error" : ""}
                        help={errors.password?.message}
                        style={{ marginBottom: 24 }}
                    >
                        <Input.Password
                            prefix={<LockOutlined />}
                            placeholder="Mật khẩu"
                            size="large"
                            {...register("password")}
                        />
                    </Form.Item>

                    <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        loading={isSubmitting}
                        block
                        style={{
                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            border: "none",
                            borderRadius: 8,
                            height: 48,
                            fontSize: 16,
                        }}
                    >
                        Đăng nhập
                    </Button>
                </form>
            </Card>
        </div>
    );
}

export default LoginForm;
