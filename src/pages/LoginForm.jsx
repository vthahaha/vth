import React from "react";
import { Form, Input, Button, Card, message } from "antd";
import { useMutation } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";
import { loginSchema } from "../schemas/LoginSchema";

const LoginForm = () => {
  const [form] = Form.useForm();
  const loginMutation = useMutation({
  mutationFn: async (values) => {
    loginSchema.parse(values); 
    const payload = {
      email: values.email.trim(),
      password: values.password.trim()
    };
    const response = await axiosClient.post("/user/login", payload);
    return response.data;
  },
onSuccess: (res) => {
  console.log("Full API Response:", res);
  const token = res?.data?.accessToken || 
                res?.accessToken || 
                res?.data?.token || 
                res?.token;

  if (token) {
    localStorage.setItem("token", token);
    message.success("Đăng nhập thành công!");
    window.location.href = "/users"; 
  } else {
    message.error("Đăng nhập thành công nhưng không tìm thấy Token trong phản hồi!");
  }
},
  onError: (error) => {
    const errorMsg = error.response?.data?.message || "Sai tài khoản hoặc mật khẩu (401)";
    message.error(errorMsg);
  },
});

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 100 }}>
      <Card title="Đăng nhập hệ thống" style={{ width: 400 }}>
        <Form form={form} layout="vertical" onFinish={(v) => loginMutation.mutate(v)}>
          <Form.Item label="Email" name="email">
            <Input />
          </Form.Item>
          <Form.Item label="Mật khẩu" name="password">
            <Input.Password />
          </Form.Item>
          <Button
            type="primary"
            block
            htmlType="submit"
            loading={loginMutation.isPending}
          >
            Đăng nhập
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default LoginForm;