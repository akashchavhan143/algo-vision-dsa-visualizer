import { Form, Input, InputNumber, Button, Card, Select, Space, Typography } from "antd";
import { useEffect, useMemo, useState } from "react";

const { Paragraph, Text } = Typography;

export default function ControlPanel({ structure, onExecute, onResetData, onOperationChange }) {
  const [form] = Form.useForm();
  const [selectedOperationKey, setSelectedOperationKey] = useState(structure.operations[0]?.key);

  useEffect(() => {
    const firstOperation = structure.operations[0]?.key;
    setSelectedOperationKey(firstOperation);
    form.resetFields();
    onOperationChange(firstOperation);
  }, [form, onOperationChange, structure]);

  const selectedOperation = useMemo(
    () => structure.operations.find((operation) => operation.key === selectedOperationKey) ?? structure.operations[0],
    [selectedOperationKey, structure.operations]
  );

  useEffect(() => {
    if (selectedOperation?.fields.some((field) => field.type === "select")) {
      const defaults = Object.fromEntries(
        selectedOperation.fields
          .filter((field) => field.type === "select" && field.options?.length)
          .map((field) => [field.name, field.options[0].value])
      );
      form.setFieldsValue(defaults);
    }
  }, [form, selectedOperation]);

  return (
    <Card className="card-glass" title="Operations">
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <div>
          <Text strong>{structure.label}</Text>
          <Paragraph type="secondary" style={{ marginBottom: 0, marginTop: 6 }}>
            {structure.description}
          </Paragraph>
        </div>

        <div>
          <Text className="mono">Choose Operation</Text>
          <Select
            style={{ width: "100%", marginTop: 8 }}
            value={selectedOperationKey}
            options={structure.operations.map((operation) => ({
              label: operation.label,
              value: operation.key
            }))}
            onChange={(value) => {
              setSelectedOperationKey(value);
              form.resetFields();
              onOperationChange(value);
            }}
          />
        </div>

        <Paragraph style={{ margin: 0 }}>{selectedOperation?.description}</Paragraph>

        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => {
            onExecute(selectedOperation, values);
          }}
        >
          {selectedOperation?.fields.map((field) => (
            <Form.Item key={field.name} name={field.name} label={field.label}>
              {field.type === "number" ? (
                <InputNumber style={{ width: "100%" }} placeholder={field.placeholder} />
              ) : field.type === "select" ? (
                <Select options={field.options} />
              ) : (
                <Input placeholder={field.placeholder} />
              )}
            </Form.Item>
          ))}

          <Space wrap>
            <Button type="primary" htmlType="submit">
              Run Operation
            </Button>
            <Button onClick={onResetData}>Reset Sample Data</Button>
          </Space>
        </Form>
      </Space>
    </Card>
  );
}
