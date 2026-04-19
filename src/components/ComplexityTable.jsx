import { Table } from "antd";

const columns = [
  {
    title: "Operation",
    dataIndex: "operation",
    key: "operation",
    width: "34%"
  },
  {
    title: "Complexity",
    dataIndex: "complexity",
    key: "complexity",
    width: "22%"
  },
  {
    title: "Notes",
    dataIndex: "notes",
    key: "notes"
  }
];

export default function ComplexityTable({ data }) {
  return (
    <Table
      className="complexity-table"
      columns={columns}
      dataSource={(data ?? []).map((item, index) => ({ key: `${item.operation}-${index}`, ...item }))}
      size="small"
      pagination={false}
      scroll={{ x: 640 }}
    />
  );
}
