import { BulbOutlined, MenuFoldOutlined, MenuOutlined, MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Button, ConfigProvider, Drawer, Grid, Layout, Switch, Typography, theme } from "antd";
import { useMemo, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import SidebarMenu from "./components/SidebarMenu";
import { sidebarRouteMap } from "./data/sidebarMenu";
import { structureMap } from "./data/structures";
import Home from "./pages/Home";
import Visualizer from "./pages/Visualizer";

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

function AppShell() {
  const desktopSiderWidth = 236;
  const screens = Grid.useBreakpoint();
  const navigate = useNavigate();
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const isDesktop = Boolean(screens.lg);
  const siderCollapsedWidth = screens.lg ? 76 : 0;
  const activeDesktopSiderWidth = collapsed ? siderCollapsedWidth : desktopSiderWidth;
  const routeMeta = sidebarRouteMap[location.pathname];
  const directStructureId = location.pathname.startsWith("/visualizer/")
    ? location.pathname.split("/").at(-1)
    : null;
  const directStructure = directStructureId ? structureMap[directStructureId] : null;

  const headerMeta = location.pathname === "/"
    ? {
        eyebrow: "Java Data Structure Visualization Lab",
        title: "Dashboard"
      }
    : routeMeta
      ? {
          eyebrow: routeMeta.sectionLabel,
          title: routeMeta.label
        }
      : directStructure
        ? {
            eyebrow: directStructure.group,
            title: directStructure.label
          }
        : {
            eyebrow: "Java Data Structure Visualization Lab",
            title: "Interactive Visualizer"
          };

  const currentAlgorithm = darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm;

  const themeConfig = useMemo(
    () => ({
      algorithm: currentAlgorithm,
      token: {
        colorPrimary: "#ff6b3d",
        colorInfo: "#ff6b3d",
        borderRadius: 18,
        fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif"
      },
      components: {
        Layout: {
          bodyBg: darkMode ? "#06131b" : "#f4efe6",
          siderBg: darkMode ? "#071923" : "#102a43",
          headerBg: darkMode ? "#07131c" : "#fff8ef"
        },
        Card: {
          colorBgContainer: darkMode ? "rgba(8, 24, 34, 0.84)" : "rgba(255, 251, 245, 0.9)"
        }
      }
    }),
    [currentAlgorithm, darkMode]
  );

  return (
    <ConfigProvider theme={themeConfig}>
      <Layout className={`app-shell ${darkMode ? "theme-dark" : "theme-light"}`}>
        {isDesktop && (
          <Sider
            breakpoint="lg"
            collapsedWidth={siderCollapsedWidth}
            collapsed={collapsed}
            onBreakpoint={(broken) => setCollapsed(broken)}
            width={desktopSiderWidth}
            className="app-sider"
            trigger={null}
          >
            <div className="brand-panel">
              <div className="brand-mark">
                <BulbOutlined />
              </div>
              {!collapsed && (
                <div>
                  <Title level={3} className="brand-title">
                    Algo Vision
                  </Title>
                  <Text className="brand-copy">
                    Interactive Java data structures and collections storytelling.
                  </Text>
                </div>
              )}
            </div>

            <SidebarMenu
              collapsed={collapsed}
              locationPath={location.pathname}
              onNavigate={navigate}
            />
          </Sider>
        )}

        <Layout
          className="app-main-layout"
          style={
            isDesktop
              ? {
                  marginInlineStart: `${activeDesktopSiderWidth}px`,
                  width: `calc(100vw - ${activeDesktopSiderWidth}px)`
                }
              : undefined
          }
        >
          <Header className="app-header">
            <div className="header-start">
              {isDesktop ? (
                <Button
                  type="text"
                  icon={<MenuFoldOutlined />}
                  className="desktop-menu-button"
                  onClick={() => setCollapsed((value) => !value)}
                  aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                />
              ) : (
                <Button
                  type="text"
                  icon={<MenuOutlined />}
                  className="mobile-menu-button"
                  onClick={() => setMobileSidebarOpen(true)}
                  aria-label="Open navigation menu"
                />
              )}
              <div className="header-copy">
                <Text className="eyebrow">{headerMeta.eyebrow}</Text>
                <Title level={2} className="page-title">
                  {headerMeta.title}
                </Title>
              </div>
            </div>

            <div className="header-actions">
              <SunOutlined className={!darkMode ? "theme-icon active" : "theme-icon"} />
              <Switch
                checked={darkMode}
                onChange={setDarkMode}
                checkedChildren={<MoonOutlined />}
                unCheckedChildren={<SunOutlined />}
              />
            </div>
          </Header>

          <Content className="app-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/:interfaceKey/:implementationKey" element={<Visualizer darkMode={darkMode} />} />
              <Route path="/visualizer/:structureId" element={<Visualizer darkMode={darkMode} />} />
            </Routes>
          </Content>
        </Layout>

        {!isDesktop && (
          <Drawer
            placement="left"
            open={mobileSidebarOpen}
            onClose={() => setMobileSidebarOpen(false)}
            width={280}
            closable={false}
            className="mobile-sidebar-drawer"
            bodyStyle={{ padding: 0 }}
          >
            <div className="brand-panel mobile-brand-panel">
              <div className="brand-mark">
                <BulbOutlined />
              </div>
              <div>
                <Title level={3} className="brand-title">
                  Algo Vision
                </Title>
                <Text className="brand-copy">
                  Interactive Java data structures and collections storytelling.
                </Text>
              </div>
            </div>

            <SidebarMenu
              collapsed={false}
              locationPath={location.pathname}
              onNavigate={(path) => {
                setMobileSidebarOpen(false);
                navigate(path);
              }}
            />
          </Drawer>
        )}
      </Layout>
    </ConfigProvider>
  );
}

export default AppShell;
