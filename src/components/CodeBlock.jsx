import { CopyOutlined } from "@ant-design/icons";
import { Button, Segmented, Space, message } from "antd";
import { useEffect, useMemo, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeBlock({
  code,
  alternateCode,
  language = "java",
  alternateLanguage = "text",
  darkMode = false,
  primaryLabel = "Java",
  alternateLabel = "Pseudo Code"
}) {
  const [activeView, setActiveView] = useState("primary");
  const [messageApi, contextHolder] = message.useMessage();
  const hasAlternate = Boolean(alternateCode);

  useEffect(() => {
    setActiveView("primary");
  }, [alternateCode, code]);

  const codeOptions = useMemo(() => {
    const options = [{ label: primaryLabel, value: "primary" }];

    if (hasAlternate) {
      options.push({ label: alternateLabel, value: "alternate" });
    }

    return options;
  }, [alternateLabel, hasAlternate, primaryLabel]);

  const displayedCode = activeView === "alternate" && hasAlternate ? alternateCode : code;
  const displayedLanguage = activeView === "alternate" && hasAlternate ? alternateLanguage : language;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayedCode ?? "");
      messageApi.success("Code copied");
    } catch {
      messageApi.error("Copy failed");
    }
  };

  return (
    <div className="info-code-block">
      {contextHolder}
      <div className="info-code-toolbar">
        {hasAlternate ? (
          <Segmented
            size="small"
            options={codeOptions}
            value={activeView}
            onChange={setActiveView}
          />
        ) : (
          <span className="code-language-pill">{primaryLabel}</span>
        )}

        <Space size="small">
          <span className="code-language-pill">{displayedLanguage.toUpperCase()}</span>
          <Button icon={<CopyOutlined />} size="small" onClick={handleCopy}>
            Copy
          </Button>
        </Space>
      </div>

      <SyntaxHighlighter
        language={displayedLanguage}
        style={darkMode ? oneDark : oneLight}
        customStyle={{
          margin: 0,
          borderRadius: 20,
          padding: "18px",
          fontSize: "13px",
          lineHeight: 1.65,
          background: darkMode ? "rgba(15, 23, 42, 0.94)" : "rgba(250, 250, 252, 0.98)"
        }}
        wrapLongLines
      >
        {displayedCode ?? "// No code available."}
      </SyntaxHighlighter>
    </div>
  );
}
