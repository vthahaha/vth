import React, { useState } from "react";
import { Table, Input, Space, Typography } from "antd";
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../services/userService";
import useDebounce from "../hooks/useDebounce";

const { Title } = Typography;

const columns = [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
    width: 80,
  },
  {
    title: "Username",
    dataIndex: "username",
    key: "username",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Phone",
    dataIndex: "phone",
    key: "phone",
  },
];

const UserPage = () => {
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const debouncedSearchText = useDebounce(searchText, 500);

  const { data, isLoading } = useQuery({
    queryKey: ["users", page, debouncedSearchText],
    queryFn: () => getUsers({
      params: {
        limit: pageSize,
      }
    }),
  });


  const filteredData = data?.filter(user =>
    user.username.toLowerCase().includes(debouncedSearchText.toLowerCase()) ||
    user.email.toLowerCase().includes(debouncedSearchText.toLowerCase())
  ) || [];

  return (
    <div style={{ padding: "24px" }}>
      <Space direction="vertical" style={{ width: "100%" }} size="middle">
        <Title level={2}>Quản lý người dùng</Title>

        <Input.Search
          placeholder="Tìm kiếm người dùng (tên, email...)"
          allowClear
          enterButton
          size="large"
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setPage(1); // Reset to first page on search
          }}
          onSearch={(value) => {
            setSearchText(value);
            setPage(1);
          }}
          style={{ maxWidth: 400 }}
        />

        <Table
          columns={columns}
          dataSource={filteredData}
          loading={isLoading}
          rowKey="id"
          pagination={{
            current: page,
            pageSize: pageSize,
            total: filteredData.length, // In real API, this would be data.total
            onChange: (p) => setPage(p),
            showSizeChanger: false,
            position: ["bottomRight"],
          }}
        />
      </Space>
    </div>
  );
};

export default UserPage;
