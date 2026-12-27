import { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input, Select, Tag, Space, message } from "antd";
import api from "./api";

const statuses = ["Open", "In Progress", "Resolved"];
const colors = { Open: "blue", "In Progress": "orange", Resolved: "green" };

export default function Tickets({ onLogout }) {
  const [tickets, setTickets] = useState([]);
  const [creating, setCreating] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [comment, setComment] = useState("");
  const isAdmin = localStorage.getItem("role") === "admin";
  const selected = tickets.find((t) => t._id === selectedId);

  const load = () =>
    api.get("/tickets")
      .then((res) => setTickets(res.data))
      .catch((err) => (err.response?.status === 401 ? onLogout() : message.error("Could not load tickets")));

  useEffect(() => { load(); }, []);

  const run = async (request) => {
    try {
      await request;
      await load();
      return true;
    } catch (err) {
      message.error(err.response?.data?.message || "Something went wrong");
      return false;
    }
  };

  const columns = [
    { title: "Title", dataIndex: "title" },
    { title: "Status", dataIndex: "status", render: (s) => <Tag color={colors[s]}>{s}</Tag> },
    { title: "", render: (_, t) => <Button onClick={() => { setSelectedId(t._id); setComment(""); }}>View</Button> },
  ];

  return (
    <div style={{ maxWidth: 800, margin: "24px auto", padding: 16 }}>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setCreating(true)}>New ticket</Button>
        <Button onClick={onLogout}>Log out</Button>
      </Space>
      <Table rowKey="_id" dataSource={tickets} columns={columns} />

      <Modal title="New ticket" open={creating} onCancel={() => setCreating(false)} footer={null} destroyOnHidden>
        <Form layout="vertical" onFinish={async (v) => (await run(api.post("/tickets", v))) && setCreating(false)}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}><Input.TextArea /></Form.Item>
          <Button type="primary" htmlType="submit">Create</Button>
        </Form>
      </Modal>

      <Modal title={selected?.title} open={!!selected} onCancel={() => setSelectedId(null)} footer={null}>
        <p>{selected?.description}</p>
        {isAdmin && (
          <Select value={selected?.status} style={{ width: 160 }}
            options={statuses.map((s) => ({ value: s, label: s }))}
            onChange={(status) => run(api.patch(`/tickets/${selectedId}`, { status }))} />
        )}
        <h4>Comments</h4>
        {selected?.comments?.map((c) => <p key={c._id}><b>{c.by}:</b> {c.text}</p>)}
        <Input.Search value={comment} enterButton="Add" onChange={(e) => setComment(e.target.value)}
          onSearch={async () => comment.trim() && (await run(api.post(`/tickets/${selectedId}/comments`, { text: comment }))) && setComment("")} />
      </Modal>
    </div>
  );
}