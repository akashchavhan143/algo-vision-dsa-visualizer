import {
  ApartmentOutlined,
  AppstoreOutlined,
  BarsOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  HomeOutlined,
  PartitionOutlined
} from "@ant-design/icons";
import { Menu } from "antd";
import { useEffect, useMemo, useState } from "react";
import { sidebarMenuConfig, sidebarRouteMap } from "../data/sidebarMenu";

const { Item: MenuItem, ItemGroup, SubMenu } = Menu;

const iconMap = {
  list: <AppstoreOutlined />,
  stack: <DatabaseOutlined />,
  queue: <BarsOutlined />,
  tree: <ApartmentOutlined />,
  heap: <DatabaseOutlined />,
  graph: <DeploymentUnitOutlined />,
  map: <PartitionOutlined />,
  set: <PartitionOutlined />
};

const findOpenKeys = (locationPath) => {
  const route = sidebarRouteMap[locationPath];
  return route ? [route.parentKey] : [];
};

export default function SidebarMenu({ collapsed, locationPath, onNavigate }) {
  const [openKeys, setOpenKeys] = useState(findOpenKeys(locationPath));

  useEffect(() => {
    if (collapsed) {
      setOpenKeys([]);
      return;
    }

    setOpenKeys(findOpenKeys(locationPath));
  }, [collapsed, locationPath]);

  const selectedKeys = useMemo(() => (locationPath === "/" ? ["/"] : [locationPath]), [locationPath]);

  return (
    <div className="sidebar-menu-shell">
      <Menu
        mode="inline"
        theme="dark"
        selectedKeys={selectedKeys}
        openKeys={collapsed ? [] : openKeys}
        onOpenChange={(keys) => setOpenKeys(keys)}
        onClick={({ key }) => onNavigate(key)}
        style={{ borderInlineEnd: "none", background: "transparent", paddingInline: 8 }}
      >
        <MenuItem key="/" icon={<HomeOutlined />}>
          Dashboard
        </MenuItem>

        {sidebarMenuConfig.map((section) => (
          <ItemGroup key={section.key} title={collapsed ? undefined : section.label}>
            {section.children.map((parent) => (
              <SubMenu key={parent.key} icon={iconMap[parent.icon]} title={parent.label}>
                {parent.children.map((child) => (
                  <MenuItem key={child.path}>{child.label}</MenuItem>
                ))}
              </SubMenu>
            ))}
          </ItemGroup>
        ))}
      </Menu>
    </div>
  );
}
