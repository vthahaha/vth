import { useState } from "react";
import { Form, Input, Button, message, Card } from "antd";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
const onFinish = (values) => {
    setLoading(true);
    setTimeout(() => {
    setLoading(false);
      
      console.log("Dữ liệu bạn nhập:", values);
      
      if (values.email === 'example@gmail.com' && values.password === 'pass123aA@') {
        message.success('Đăng nhập thành công!');
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/dashboard'); 
      } else {
        message.error('Email hoặc mật khẩu không đúng!');
      }
    }, 1000);
  };

    return (
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f2f5'}}>
            <Card title="Admin Login" style={{ width: 400 }}>
                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Vui lòng nhập email!' }]}>
                        <Input/>
                        </Form.Item>
                    <Form.Item label="Mật khẩu" name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}>
                        <Input.Password/>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={loading} block>
                            Đăng nhập
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default Login;