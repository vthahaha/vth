import { Table } from "antd"
import { usePosts } from "../hooks/usePosts"

const columns = [
  {
    title: "ID",
    dataIndex: "id"
  },
  {
    title: "Title",
    dataIndex: "title"
  },
  {
    title: "Body",
    dataIndex: "body"
  }
]

const PostPage = () => {
  const { data, isLoading, isError, error, refetch } = usePosts()

  if (isError) {
    return <p>{error.message}</p>
  }

  return (
    <div style={{ padding: 20 }}>
      <button 
        onClick={() => refetch()} 
        style={{ marginBottom: 16, padding: "8px 16px", cursor: "pointer" }}
      >
        Reload
      </button>
      
      <Table
        columns={columns}
        dataSource={data}
        loading={isLoading}
        rowKey="id"
      />
    </div>
  )
}

export default PostPage