import { useQuery } from "@tanstack/react-query";
import { Row, Col, Card } from "antd";
import { PageHeader } from "../../../layout/PageHeader";
import Splitter from "antd/es/splitter";
import MonitoreoAnomalias from "../components/MonitoreoAnomalias";
import { MonitoreoApi } from "../../../api/monitoreo";
import MonitoreoTablero from "../components/MonitoreoTablero";

/**
 * Tipos
 */

interface Lote {
  descripcion?: string;
  [key: string]: any; // si no conocés toda la estructura
}

type RawData = Record<string, Lote[]>;

interface ApiResponse {
  data?: {
    body?: string; // viene doble stringify
  };
}

export const Monitoreo  = () =>  {
  const { data, refetch, isFetching } = useQuery<ApiResponse>({
    // Clave propia: ["lotes"] es la lista de Envíos y se pisaban las cachés (MAN-1100).
    queryKey: ["monitoreo", "lotes"],
    queryFn: MonitoreoApi.getAll,
    refetchInterval: 30000,
    refetchOnWindowFocus: false,
  });

  /**
   * Parse seguro del response
   */
  const rawData: RawData = (() => {
    try {
      if (!data?.data?.body) return {};
      const parsed = JSON.parse(JSON.parse(data.data.body));
      return parsed?.data || {};
    } catch (e) {
      console.error("Error parsing data", e);
      return {};
    }
  })();

  const sortedBaseNames = Object.keys(rawData).sort((a, b) =>
    a.localeCompare(b),
  );

  return (
    <>
      <PageHeader
        titulo="Monitoreo de servicios"
        descripcion="Lotes de envío digital con valores fuera de lo esperado y tableros de generación de documentos y envíos por API. Revisá cada caso."
        onReload={() => refetch()}
        recargando={isFetching}
        etiquetaRecargar="Recargar monitoreo"
      />

      <Row justify="center" className="layout-row">
        <Col />
      </Row>
      {sortedBaseNames.length !== 0 && (
        <div>
          {sortedBaseNames.map((baseName) => {
            const lotesOrdenados = [...rawData[baseName]].sort((a, b) =>
              (a.descripcion || "").localeCompare(b.descripcion || ""),
            );

            return (
              <Card
                key={baseName}
                title={`Cliente: ${baseName?.split("-")[1]}`}
                className="layout-card"
                classNames={{ body: "layout-card-body" }}
                bordered={false}
                style={{ marginBottom: 16 }}
              >
                <MonitoreoAnomalias lotes={lotesOrdenados} />
              </Card>
            );
          })}
        </div>
      )}
      <Splitter>
        <Splitter.Panel min={1000}>
          <Splitter layout="horizontal">
            <Splitter.Panel>
              <MonitoreoTablero url="https://grafana.docsend.ar/public-dashboards/1c193adc4cdc415ead0e937a798c1fd5" />
            </Splitter.Panel>

            <Splitter.Panel>
              <MonitoreoTablero url="https://grafana.docsend.ar/public-dashboards/112fd31a3afb46998b18a3b8a0e3ac94" />
            </Splitter.Panel>
          </Splitter>
        </Splitter.Panel>
      </Splitter>
    </>
  );
}

