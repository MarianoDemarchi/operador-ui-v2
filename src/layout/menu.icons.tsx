import {
  DashboardOutlined,
  SendOutlined,
  CheckSquareOutlined,
  FileTextOutlined,
  PrinterOutlined,
  SettingOutlined,
  DesktopOutlined,
  LineChartOutlined,
} from "@ant-design/icons";
import type { ReactNode } from "react";

export const menuIconMap: Record<string, ReactNode> = {
  inicio: <DashboardOutlined />,
  lotes: <SendOutlined />,
  tareas: <CheckSquareOutlined />,
  reportes: <FileTextOutlined />,
  generacionPapel: <PrinterOutlined />,
  servicios: <SettingOutlined />,
  portales: <DesktopOutlined />,
  monitoreo: <LineChartOutlined />,
};
