import { Layout, Menu, Button } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { sidebarItems } from "./menu.data";
import { mapMenuToAntdItems } from "./menu.mapper";
import type { AppMenuItem } from "./menu.model";
import { useTareaQuery } from "../features/tareas/hooks/useTareaQuery";
import { paleta } from "../theme/theme.operador";

const { Sider } = Layout;

const Contador = ({ valor }: { valor: number }) => (
  <span
    aria-label={`${valor} ${valor === 1 ? "pendiente" : "pendientes"}`}
    style={{
      marginLeft: 8,
      background: "#ED6C02",
      color: "#fff",
      fontSize: 11,
      fontWeight: 600,
      lineHeight: "18px",
      borderRadius: 9,
      padding: "0 7px",
    }}
  >
    {valor}
  </span>
);

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const { data: tareas } = useTareaQuery();

  const seleccionado =
    sidebarItems.find((i) => location.pathname.startsWith(i.direction))
      ?.direction ?? location.pathname;

  const etiqueta = (item: AppMenuItem) => {
    const valor = item.contador === "tareas" ? (tareas?.length ?? 0) : 0;
    if (!valor) return item.label;
    return (
      <span style={{ display: "inline-flex", alignItems: "center" }}>
        {item.label}
        {!collapsed && <Contador valor={valor} />}
      </span>
    );
  };

  return (
    <Sider
      width={232}
      collapsedWidth={72}
      breakpoint="lg"
      collapsible
      collapsed={collapsed}
      onBreakpoint={(roto) => setCollapsed(roto)}
      trigger={null}
      style={{ position: "sticky", top: 0, height: "100vh", overflow: "auto" }}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: collapsed ? "20px 0" : "20px 20px",
            justifyContent: collapsed ? "center" : "flex-start",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: paleta.primario,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            M
          </div>
          {!collapsed && (
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>
              Mando Operador
            </span>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[seleccionado]}
          onClick={({ key }) => navigate(key)}
          items={mapMenuToAntdItems(sidebarItems, etiqueta)}
          style={{ borderInlineEnd: 0, flex: 1 }}
        />

        <div
          style={{
            borderTop: `1px solid ${paleta.menuBorde}`,
            padding: 12,
            display: "flex",
            justifyContent: collapsed ? "center" : "flex-end",
          }}
        >
          <Button
            type="text"
            aria-label={collapsed ? "Expandir menú" : "Colapsar menú"}
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ color: paleta.menuTexto }}
          />
        </div>
      </div>
    </Sider>
  );
};

export default Sidebar;
