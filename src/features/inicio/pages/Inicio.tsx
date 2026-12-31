import { Button, Col, Row, Segmented, Typography } from "antd";
import { aNumero } from "../../../shared/formato";
import { ReloadOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useEmisionesQuery } from "../../gestion-impresion/hooks/useEmisionQuery";
import { useLotesQuery } from "../../lotes/hooks/useLotesQuery";
import { useTareaQuery } from "../../tareas/hooks/useTareaQuery";
import { esAlerta, useAnomalias, type Anomalia } from "../hooks/useAnomalias";
import type { Emision } from "../../gestion-impresion/models/emision.model";
import type { Lote } from "../../lotes/models/lote.model";
import type { Tarea } from "../../tareas/models/tarea.model";
import { InicioSeccion } from "../components/InicioSeccion";
import {
  PERIODOS,
  comoLista,
  enPeriodo,
  formatoNumero,
  formatoPorcentaje,
  type Periodo,
} from "../helpers/periodo";
import { InicioIndicadores, type Indicador } from "../components/InicioIndicadores";
import { InicioEmisionesPorEstado } from "../components/InicioEmisionesPorEstado";
import { InicioLotesRecientes } from "../components/InicioLotesRecientes";
import { InicioAnomalias } from "../components/InicioAnomalias";
import { InicioTareas } from "../components/InicioTareas";
import { InicioInformes } from "../components/InicioInformes";

const { Title, Text } = Typography;

const ESPERAN_ACCION = ["Aguarde", "Controlar Emision", "Ok para subir", "Validacion Correcta"];

// «Centro de control» (MAN-1100): resume en una pantalla lo que ya traen
// Generación papel, Envíos, Tareas y Monitoreo. Los totales se calculan acá.
export const Inicio: React.FC = () => {
  const [periodo, setPeriodo] = useState<Periodo>("mes");

  const emisionesQ = useEmisionesQuery();
  const lotesQ = useLotesQuery();
  const tareasQ = useTareaQuery();
  const anomaliasQ = useAnomalias();

  const todosLosLotes = comoLista<Lote>(lotesQ.data);
  const emisiones = comoLista<Emision>(emisionesQ.data).filter((e) => enPeriodo(e.fecha, periodo));
  const lotes = todosLosLotes.filter((l) => enPeriodo(l.ts_enviado, periodo));
  const tareas = comoLista<Tarea>(tareasQ.data);
  const alertas = comoLista<Anomalia>(anomaliasQ.data).filter(esAlerta);

  const comprobantes = emisiones.reduce((s, e) => s + (aNumero(e.comprobantes) ?? 0), 0);
  const esperan = emisiones.filter((e) => ESPERAN_ACCION.includes(e.estado)).length;
  const mensajes = lotes.reduce((s, l) => s + (aNumero(l.mensajes) ?? 0), 0);
  const entregados = lotes.reduce((s, l) => s + (aNumero(l.entregados) ?? 0), 0);
  const reenvios = tareas.filter((t) => t.tipo_tarea === "reenvio").length;

  const indicadores: Indicador[] = [
    {
      clave: "emisiones",
      titulo: "Emisiones papel",
      valor: formatoNumero(emisiones.length),
      nota: esperan ? `${esperan} esperando acción` : "Todas con archivos subidos",
      tono: esperan ? "atencion" : "bien",
      cargando: emisionesQ.isLoading,
    },
    {
      clave: "comprobantes",
      titulo: "Comprobantes a imprimir",
      valor: formatoNumero(comprobantes),
      nota: `${formatoNumero(emisiones.length)} emisiones en el período`,
      cargando: emisionesQ.isLoading,
    },
    {
      clave: "mensajes",
      titulo: "Mensajes enviados",
      valor: formatoNumero(mensajes),
      nota: `${formatoPorcentaje(entregados, mensajes)} entregados · ${formatoNumero(lotes.length)} lotes`,
      cargando: lotesQ.isLoading,
    },
    {
      clave: "tareas",
      titulo: "Tareas pendientes",
      valor: formatoNumero(tareas.length),
      nota: reenvios ? `${reenvios} ${reenvios === 1 ? "reenvío" : "reenvíos"}` : "Sin reenvíos pendientes",
      tono: reenvios ? "atencion" : "normal",
      cargando: tareasQ.isLoading,
    },
  ];

  const recargar = () => {
    emisionesQ.refetch();
    lotesQ.refetch();
    tareasQ.refetch();
    anomaliasQ.refetch();
  };
  const actualizando =
    emisionesQ.isFetching || lotesQ.isFetching || tareasQ.isFetching || anomaliasQ.isFetching;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 1600 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <div style={{ flex: "1 1 280px" }}>
          <Title level={3} style={{ margin: 0 }}>
            Centro de control
          </Title>
          <Text type="secondary">
            Emisiones, envíos, tareas y anomalías del período en una sola vista.
          </Text>
        </div>
        <Segmented<Periodo>
          aria-label="Período"
          options={PERIODOS}
          value={periodo}
          onChange={setPeriodo}
        />
        <Button
          icon={<ReloadOutlined spin={actualizando} />}
          onClick={recargar}
          aria-label="Actualizar"
        />
      </div>

      <InicioSeccion nombre="Indicadores">
        <InicioIndicadores indicadores={indicadores} />
      </InicioSeccion>

      <Row gutter={[20, 20]}>
        <Col xs={24} xl={16}>
          <InicioSeccion nombre="Emisiones papel por estado">
            <InicioEmisionesPorEstado emisiones={emisiones} cargando={emisionesQ.isLoading} />
          </InicioSeccion>
        </Col>
        <Col xs={24} xl={8}>
          <InicioSeccion nombre="Anomalías de envío">
            <InicioAnomalias
              anomalias={alertas}
              cargando={anomaliasQ.isLoading}
              conError={anomaliasQ.isError}
            />
          </InicioSeccion>
        </Col>
        <Col xs={24} xl={16}>
          <InicioSeccion nombre="Lotes de envío recientes">
            <InicioLotesRecientes lotes={todosLosLotes} cargando={lotesQ.isLoading} />
          </InicioSeccion>
        </Col>
        <Col xs={24} xl={8} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <InicioSeccion nombre="Tareas pendientes">
            <InicioTareas tareas={tareas} cargando={tareasQ.isLoading} />
          </InicioSeccion>
          <InicioSeccion nombre="Informes">
            <InicioInformes />
          </InicioSeccion>
        </Col>
      </Row>
    </div>
  );
};
