import React from "react";
import { Form, Input, Button, Card, message } from "antd";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom"; 
import axiosClient from "../api/axiosClient";
import { loginSchema } from "../schemas/LoginSchema";

const LoginForm = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate(); 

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
      const token = res?.data?.token || res?.token || res?.data?.accessToken || res?.accessToken;

      if (token) {
        localStorage.setItem("access_token", token);
        message.success("Đăng nhập thành công!");
        
        navigate("/admin", { replace: true }); 
      } else {
        message.error("Lỗi: Không tìm thấy token từ server!");
      }
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Đăng nhập thất bại");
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