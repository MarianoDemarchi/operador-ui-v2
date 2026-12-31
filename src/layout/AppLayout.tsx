import React, { Suspense } from "react";
import { Layout, Spin } from "antd";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import HeaderBar from "./HeaderBar";
import { useUI } from "../context/UIContext";
import "../table_transicion.css";
import LogsV2 from "../features/logs/pages/LogsV2";
import { paleta } from "../theme/theme.operador";
const { Content } = Layout;

const AppLayout: React.FC = () => {
  const { showLogs } = useUI();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sidebar />

      <Layout style={{ minWidth: 0 }}>
        <HeaderBar />

        <Content
          style={{
            padding: "20px 24px",
            // Deja lugar al panel de logs para que no tape el final de la página.
            paddingBottom: showLogs ? 370 : 40,
            minWidth: 0,
          }}
        >
          <Suspense
            fallback={<Spin style={{ margin: "40px auto", display: "block" }} />}
          >
            <Outlet />
          </Suspense>
        </Content>

        {/* Panel de logs inferior: se abre desde «Logs» en el encabezado. */}
        <div
          className="panel-actividad"
          aria-hidden={!showLogs}
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            height: 350,
            backgroundColor: "#ffffff",
            transform: showLogs ? "translateY(0%)" : "translateY(100%)",
            visibility: showLogs ? "visible" : "hidden",
            transition: "transform 400ms ease-in-out, visibility 400ms",
            zIndex: 1050,
            borderTop: `1px solid ${paleta.borde}`,
            boxShadow: "0 -8px 24px rgba(15, 23, 42, 0.08)",
          }}
        >
          <div style={{ height: "100%", overflow: "auto" }}>
            <Suspense
              fallback={
                <Spin style={{ margin: "20px auto", display: "block" }} />
              }
            >
              <LogsV2 openLogs={showLogs}></LogsV2>
            </Suspense>
          </div>
        </div>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
