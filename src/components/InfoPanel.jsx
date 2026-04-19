import { Card, Empty, List, Space, Tabs, Tag, Typography } from "antd";
import { useMemo } from "react";
import ComplexityTable from "./ComplexityTable";
import CodeBlock from "./CodeBlock";

const { Paragraph, Text, Title } = Typography;

export default function InfoPanel({ info, structureLabel, categoryLabel, darkMode }) {
  const tabItems = useMemo(() => {
    if (!info) {
      return [
        {
          key: "empty",
          label: "Overview",
          children: <Empty description="Information is not available for this structure yet." />
        }
      ];
    }

    return [
      {
        key: "overview",
        label: "Overview",
        children: (
          <Space direction="vertical" size="large" style={{ width: "100%" }}>
            <div>
              <Paragraph className="info-intro">{info.overview}</Paragraph>
              <Paragraph type="secondary" style={{ marginBottom: 0 }}>
                {info.explanation}
              </Paragraph>
            </div>

            <div>
              <Text strong>Key Characteristics</Text>
              <div className="info-tag-grid">
                {info.characteristics?.map((item) => (
                  <Tag key={item} className="info-tag">
                    {item}
                  </Tag>
                ))}
              </div>
            </div>

            <div className="info-two-column">
              <div className="info-list-card">
                <Text strong>Advantages</Text>
                <List
                  size="small"
                  dataSource={info.advantages ?? []}
                  renderItem={(item) => <List.Item>{item}</List.Item>}
                />
              </div>
              <div className="info-list-card">
                <Text strong>Disadvantages</Text>
                <List
                  size="small"
                  dataSource={info.disadvantages ?? []}
                  renderItem={(item) => <List.Item>{item}</List.Item>}
                />
              </div>
            </div>
          </Space>
        )
      },
      {
        key: "java-code",
        label: "Java Code",
        children: (
          <CodeBlock
            code={info.javaCode}
            alternateCode={info.pseudoCode}
            language="java"
            alternateLanguage="text"
            darkMode={darkMode}
          />
        )
      },
      {
        key: "complexity",
        label: "Complexity",
        children: <ComplexityTable data={info.complexity} />
      },
      {
        key: "use-cases",
        label: "Use Cases",
        children: (
          <List
            className="use-case-list"
            size="small"
            dataSource={info.useCases ?? []}
            renderItem={(item) => <List.Item>{item}</List.Item>}
          />
        )
      }
    ];
  }, [darkMode, info]);

  return (
    <Card
      className="card-glass info-panel-card"
      title={
        <Space direction="vertical" size={2}>
          <Text className="eyebrow" style={{ marginBottom: 0 }}>
            {categoryLabel ?? "Reference"}
          </Text>
          <Title level={4} style={{ margin: 0 }}>
            {structureLabel}
          </Title>
          <Paragraph type="secondary" style={{ margin: 0 }}>
            {info?.interfaceName
              ? `${info.interfaceName} perspective with Java-focused guidance.`
              : "Java structure notes and implementation guidance."}
          </Paragraph>
        </Space>
      }
    >
      <Tabs className="info-tabs" defaultActiveKey="overview" items={tabItems} />
    </Card>
  );
}
