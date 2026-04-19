import {
  CaretRightOutlined,
  PauseOutlined,
  StepBackwardOutlined,
  StepForwardOutlined,
  ReloadOutlined
} from "@ant-design/icons";
import { Button, Card, Slider, Space, Tag, Typography } from "antd";

const { Text } = Typography;

export default function StepController({
  isPlaying,
  onPlay,
  onPause,
  onPrevious,
  onNext,
  onReset,
  speed,
  onSpeedChange,
  currentStepIndex,
  totalSteps
}) {
  return (
    <Card className="card-glass playback-toolbar-card" title="Playback Controls">
      <div className="playback-toolbar">
        <Space wrap className="playback-toolbar-buttons">
          <Button icon={<StepBackwardOutlined />} onClick={onPrevious}>
            Previous
          </Button>
          <Button type="primary" icon={isPlaying ? <PauseOutlined /> : <CaretRightOutlined />} onClick={isPlaying ? onPause : onPlay}>
            {isPlaying ? "Pause" : "Play"}
          </Button>
          <Button icon={<StepForwardOutlined />} onClick={onNext}>
            Next
          </Button>
          <Button icon={<ReloadOutlined />} onClick={onReset}>
            Reset
          </Button>
        </Space>

        <div className="playback-toolbar-speed">
          <Text>Speed</Text>
          <Slider min={0.5} max={2.5} step={0.25} value={speed} onChange={onSpeedChange} tooltip={{ open: false }} />
          <Tag>{speed.toFixed(2)}x</Tag>
        </div>

        <Tag color="processing" className="playback-toolbar-step">
          Step {Math.min(currentStepIndex + 1, Math.max(totalSteps, 1))} / {Math.max(totalSteps, 1)}
        </Tag>
      </div>
    </Card>
  );
}
