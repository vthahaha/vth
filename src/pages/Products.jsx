import React, { useState } from "react";
import { Table, Input, Space, Typography, Tag } from "antd";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productServices";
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
    title: "Tên sản phẩm",
    dataIndex: "title",
    key: "title",
  },
  {
    title: "Danh mục",
    dataIndex: "category",
    key: "category",
    render: (cat) => <Tag color="blue">{cat}</Tag>,
  },
  {
    title: "Giá",
    dataIndex: "price",
    key: "price",
    render: (price) => `$${price}`,
  },
];

const Products = () => {
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const debouncedSearchText = useDebounce(searchText, 500);

  const { data, isLoading } = useQuery({
    queryKey: ["products", page, debouncedSearchText],
    queryFn: () => getProducts({ params: { limit: pageSize } }),
  });

  const filteredData = data?.filter(item => 
    item.title.toLowerCase().includes(debouncedSearchText.toLowerCase())
  ) || [];

  return (
    <div style={{ padding: "24px" }}>
      <Space direction="vertical" style={{ width: "100%" }} size="middle">
        <Title level={2}>Danh sách sản phẩm</Title>
        
        <Input.Search
          placeholder="Tìm kiếm sản phẩm..."
          allowClear
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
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
            total: filteredData.length,
            onChange: (p) => setPage(p),
            showSizeChanger: false,
          }}
        />
      </Space>
    </div>
  );
};

export default Products;
