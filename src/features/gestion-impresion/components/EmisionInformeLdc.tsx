import {
  Alert,
  Button,
  DatePicker,
  Form,
  Select,
  Space,
  Typography,
} from "antd";
import { DownloadOutlined, MailOutlined } from "@ant-design/icons";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { useState } from "react";
import { useInformeLdc } from "../hooks/useInformeLdc";
import type {
  InformeLdcTotales,
  ServicioLdc,
} from "../models/informe-ldc.model";
import type { DistribuidoraRebotes } from "../models/informe-rebotes.model";

interface Props {
  onCancel: () => void;
}

interface Valores {
  fechas: [Dayjs, Dayjs];
  distribuidora: DistribuidoraRebotes | "";
  servicio: ServicioLdc | "";
  destinatarios?: string[];
}

type Resultado =
  | { tipo: "descarga"; url: string; nombre: string; filas: number; totales: InformeLdcTotales; minutos: number }
  | { tipo: "mail"; destinatarios: string[]; filas: number; totales: InformeLdcTotales };

const SERVICIOS: { value: ServicioLdc | ""; label: string }[] = [
  { value: "", label: "Todos" },
  { value: "FAC", label: "Facturas Comunes" },
  { value: "FAR", label: "Facturas Rebotes" },
  { value: "AVD", label: "Avisos de Deuda" },
  { value: "NOT", label: "Notas Especiales" },
  { value: "AVR", label: "Aviso de Deuda Reg y Flex" },
];

const describirTotales = (filas: number, t: InformeLdcTotales) =>
  `${filas} filas · ${t.ldc} hojas LDC, ${t.caratulas} carátulas, ${t.facturas_noimp} facturas no impresas.`;

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const descargarArchivo = (url: string, nombre: string) => {
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

export const EmisionInformeLdc: React.FC<Props> = ({ onCancel }) => {
  const [form] = Form.useForm<Valores>();
  const { descargar, enviarMail } = useInformeLdc();
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const ocupado = descargar.isPending || enviarMail.isPending;

  const pedido = (v: Valores) => ({
    fecha_desde: v.fechas[0].format("YYYY-MM-DD"),
    fecha_hasta: v.fechas[1].format("YYYY-MM-DD"),
    distribuidora: v.distribuidora || null,
    servicio: v.servicio || null,
  });

  const onDescargar = async () => {
    const v = await form.validateFields(["fechas", "distribuidora", "servicio"]);
    setResultado(null);
    const data = await descargar.mutateAsync(pedido(v));
    descargarArchivo(data.url, data.nombre_archivo);
    setResultado({
      tipo: "descarga",
      url: data.url,
      nombre: data.nombre_archivo,
      filas: data.filas,
      totales: data.totales,
      minutos: Math.round(data.expira_en_segundos / 60),
    });
  };

  const onEnviarMail = async () => {
    const v = await form.validateFields();
    setResultado(null);
    const data = await enviarMail.mutateAsync({
      ...pedido(v),
      destinatarios: v.destinatarios ?? [],
    });
    setResultado({
      tipo: "mail",
      destinatarios: data.destinatarios,
      filas: data.filas,
      totales: data.totales,
    });
  };

  // Validación y mutaciones informan sus propios errores.
  const ejecutar = (accion: () => Promise<void>) => () => {
    accion().catch(() => undefined);
  };

  const cerrar = () => {
    form.resetFields();
    setResultado(null);
    onCancel();
  };

  return (
    <>
      <Typography.Paragraph type="secondary">
        Hojas LDC, carátulas y facturas no impresas del centro de impresión,
        por fecha de emisión, distribuidora y servicio, con los totales del
        período. Descargá el CSV o envialo adjunto por mail.
      </Typography.Paragraph>

      <Form
        form={form}
        layout="vertical"
        disabled={ocupado}
        initialValues={{
          fechas: [dayjs().subtract(1, "month").startOf("month"), dayjs()],
          distribuidora: "",
          servicio: "",
          destinatarios: [],
        }}
        onValuesChange={() => setResultado(null)}
      >
        <Form.Item
          name="fechas"
          label="Fechas de emisión"
          rules={[
            { required: true, message: "Elegí el rango de fechas" },
            {
              validator: (_, valor?: [Dayjs, Dayjs]) =>
                valor && valor[1].diff(valor[0], "day") > 366
                  ? Promise.reject(new Error("El rango no puede superar un año"))
                  : Promise.resolve(),
            },
          ]}
        >
          <DatePicker.RangePicker
            format="DD/MM/YYYY"
            style={{ width: "100%" }}
            allowClear={false}
          />
        </Form.Item>

        <Form.Item name="distribuidora" label="Distribuidora">
          <Select
            options={[
              { value: "", label: "Todas" },
              { value: "CENTRO", label: "Centro" },
              { value: "CUYO", label: "Cuyo" },
            ]}
          />
        </Form.Item>

        <Form.Item name="servicio" label="Servicio">
          <Select options={SERVICIOS} />
        </Form.Item>

        <Form.Item
          name="destinatarios"
          label="Destinatarios del mail"
          extra="Escribí cada mail y presioná Enter. Solo hace falta para «Enviar por mail»."
          rules={[
            {
              validator: (_, valor?: string[]) => {
                const invalidos = (valor ?? []).filter((m) => !EMAIL.test(m));
                return invalidos.length
                  ? Promise.reject(new Error(`Mails inválidos: ${invalidos.join(", ")}`))
                  : Promise.resolve();
              },
            },
          ]}
        >
          <Select
            mode="tags"
            open={false}
            tokenSeparators={[",", ";", " "]}
            placeholder="nombre@doxer.com.ar"
            maxCount={10}
          />
        </Form.Item>
      </Form>

      {resultado?.tipo === "descarga" && (
        <Alert
          type="success"
          showIcon
          style={{ marginBottom: 16 }}
          title={`Informe generado: ${describirTotales(resultado.filas, resultado.totales)}`}
          description={
            <>
              Si la descarga no empezó,{" "}
              <a href={resultado.url} download={resultado.nombre} rel="noopener">
                descargá {resultado.nombre}
              </a>
              . El enlace vence en {resultado.minutos} minutos.
            </>
          }
        />
      )}
      {resultado?.tipo === "mail" && (
        <Alert
          type="success"
          showIcon
          style={{ marginBottom: 16 }}
          title={`Informe enviado a ${resultado.destinatarios.join(", ")}.`}
          description={describirTotales(resultado.filas, resultado.totales)}
        />
      )}

      <Space style={{ width: "100%", justifyContent: "flex-end" }}>
        <Button onClick={cerrar} disabled={ocupado}>
          Cerrar
        </Button>
        <Button
          icon={<MailOutlined />}
          loading={enviarMail.isPending}
          disabled={ocupado}
          onClick={ejecutar(async () => {
            const destinatarios = form.getFieldValue("destinatarios") ?? [];
            if (!destinatarios.length) {
              form.setFields([
                { name: "destinatarios", errors: ["Agregá al menos un mail"] },
              ]);
              return;
            }
            await onEnviarMail();
          })}
        >
          Enviar por mail
        </Button>
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          loading={descargar.isPending}
          disabled={ocupado}
          onClick={ejecutar(onDescargar)}
        >
          Descargar CSV
        </Button>
      </Space>
    </>
  );
};
