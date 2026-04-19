import { ArrowRightOutlined } from "@ant-design/icons";
import { Button, Card, Col, Row, Space, Tag, Typography } from "antd";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { structureDefinitions } from "../data/structures";
import { structureRouteMap } from "../data/sidebarMenu";

const { Paragraph, Title, Text } = Typography;

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-grid">
      <motion.section
        className="dashboard-hero"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <Space direction="vertical" size="middle" style={{ maxWidth: 720 }}>
          <Tag color="gold">Java Collections Learning Workspace</Tag>
          <Title style={{ color: "white", margin: 0 }}>
            Explore Java data structures and collections with animated states, traversal playback, and code side by side.
          </Title>
          <Paragraph style={{ color: "rgba(255,255,255,0.82)", margin: 0, fontSize: 16 }}>
            This dashboard now highlights Java-focused structures like arrays, linked lists, trees, heaps, graphs, and the Map family including HashMap, LinkedHashMap, and TreeMap.
          </Paragraph>
          <div className="stat-grid">
            <div className="stat-card">
              <Text style={{ color: "rgba(255,255,255,0.74)" }}>Structures</Text>
              <Title level={3} style={{ color: "white", margin: 0 }}>
                13
              </Title>
            </div>
            <div className="stat-card">
              <Text style={{ color: "rgba(255,255,255,0.74)" }}>Operation Families</Text>
              <Title level={3} style={{ color: "white", margin: 0 }}>
                30+
              </Title>
            </div>
            <div className="stat-card">
              <Text style={{ color: "rgba(255,255,255,0.74)" }}>Playback Controls</Text>
              <Title level={3} style={{ color: "white", margin: 0 }}>
                6
              </Title>
            </div>
          </div>
        </Space>
      </motion.section>

      <Row gutter={[18, 18]}>
        {structureDefinitions.map((structure, index) => (
          <Col xs={24} md={12} xl={8} key={structure.id}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
              <Card className="card-glass" hoverable>
                <Space direction="vertical" size="middle">
                  <Tag>{structure.group}</Tag>
                  <Title level={4} style={{ margin: 0 }}>
                    {structure.label}
                  </Title>
                  <Paragraph style={{ margin: 0 }}>{structure.description}</Paragraph>
                  <Button
                    type="primary"
                    icon={<ArrowRightOutlined />}
                    onClick={() => navigate(structureRouteMap[structure.id] ?? `/visualizer/${structure.id}`)}
                  >
                    Open Visualizer
                  </Button>
                </Space>
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>
    </div>
  );
}
