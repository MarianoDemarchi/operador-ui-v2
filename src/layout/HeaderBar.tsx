import { Layout, Button, Grid, Space, Typography } from "antd";
import {
  CodeOutlined,
  FileTextOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { tituloDeRuta } from "./menu.data";
import { useUI } from "../context/UIContext";
import { paleta } from "../theme/theme.operador";
import { EmisionDrawerCreate } from "../features/gestion-impresion/components/EmisionDrawerCrear";
import { EmisionDrawerInforme } from "../features/gestion-impresion/components/EmisionDrawerInforme";

const { Header } = Layout;
const { Text } = Typography;
const { useBreakpoint } = Grid;

const fechaDeHoy = () => {
  const texto = new Date().toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
};

// Encabezado común: sección actual y acciones que se usan desde cualquier
// pantalla (crear emisión, informes y el panel de logs).
const HeaderBar = () => {
  const location = useLocation();
  const { toggleLogs, showLogs } = useUI();
  const [abrirCrear, setAbrirCrear] = useState(false);
  const [abrirInforme, setAbrirInforme] = useState(false);
  // En pantallas chicas los botones quedan solo con el ícono para no partir el encabezado.
  const compacto = !useBreakpoint().lg;

  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        borderBottom: `1px solid ${paleta.borde}`,
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.3, minWidth: 0 }}>
        {!compacto && (
          <Text type="secondary" style={{ fontSize: 12 }}>
            {fechaDeHoy()}
          </Text>
        )}
        <Text strong style={{ fontSize: 16 }} ellipsis>
          {tituloDeRuta(location.pathname)}
        </Text>
      </div>

      <Space size={8}>
        <Button
          icon={<CodeOutlined />}
          onClick={toggleLogs}
          aria-pressed={showLogs}
          aria-label={showLogs ? "Ocultar logs" : "Ver logs"}
        >
          {!compacto && (showLogs ? "Ocultar logs" : "Logs")}
        </Button>
        <Button
          icon={<FileTextOutlined />}
          onClick={() => setAbrirInforme(true)}
          aria-label="Informes"
        >
          {!compacto && "Informes"}
        </Button>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setAbrirCrear(true)}
          aria-label="Nueva emisión"
        >
          {!compacto && "Nueva emisión"}
        </Button>
      </Space>

      <EmisionDrawerCreate open={abrirCrear} onClose={() => setAbrirCrear(false)} />
      <EmisionDrawerInforme
        open={abrirInforme}
        onClose={() => setAbrirInforme(false)}
      />
    </Header>
  );
};

export default HeaderBar;
