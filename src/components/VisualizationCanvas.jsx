import { Card, Progress, Space, Tag, Typography } from "antd";

const { Paragraph, Title } = Typography;

export default function VisualizationCanvas({
  title,
  subtitle,
  message,
  currentStepIndex,
  totalSteps,
  children,
  extra
}) {
  const progress = totalSteps > 1 ? (currentStepIndex / (totalSteps - 1)) * 100 : 0;

  return (
    <Card
      className="card-glass"
      title={
        <Space direction="vertical" size={2}>
          <Title level={4} style={{ margin: 0 }}>
            {title}
          </Title>
          <Paragraph type="secondary" style={{ margin: 0 }}>
            {subtitle}
          </Paragraph>
        </Space>
      }
      extra={
        <Space wrap>
          <Tag color="orange">Animated Steps</Tag>
          {extra}
        </Space>
      }
    >
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <div className="visualization-stage">{children}</div>
        <Progress percent={Number(progress.toFixed(0))} showInfo={false} strokeColor="#ff6b3d" />
        <Paragraph style={{ margin: 0 }}>{message}</Paragraph>
      </Space>
    </Card>
  );
}
