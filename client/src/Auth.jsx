import { Card, Tabs, Form, Input, Button, message } from "antd";
import api from "./api";

export default function Auth({ onLogin }) {
  const [msg, holder] = message.useMessage();

  const submit = async (type, values) => {
    try {
      const { data } = await api.post(`/auth/${type}`, values);
      if (type === "signup") return msg.success("Account created. Now log in.");
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      onLogin();
    } catch (err) {
      msg.error(err.response?.data?.message || "Server not reachable");
    }
  };

  const form = (type, label) => (
    <Form layout="vertical" onFinish={(values) => submit(type, values)}>
      {type === "signup" && (
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      )}
      <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
        <Input />
      </Form.Item>
      <Form.Item name="password" label="Password" rules={[{ required: true, min: 6 }]}>
        <Input.Password />
      </Form.Item>
      <Button type="primary" htmlType="submit" block>{label}</Button>
    </Form>
  );

  return (
    <Card title="Help Desk" style={{ maxWidth: 380, margin: "60px auto" }}>
      {holder}
      <Tabs
        items={[
          { key: "login", label: "Log in", children: form("login", "Log in") },
          { key: "signup", label: "Sign up", children: form("signup", "Sign up") },
        ]}
      />
    </Card>
  );
}