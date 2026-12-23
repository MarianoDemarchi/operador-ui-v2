import {
  Alert,
  Button,
  DatePicker,
  Drawer,
  Form,
  Select,
  Space,
  Typography,
} from "antd";
import { DownloadOutlined, MailOutlined } from "@ant-design/icons";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { useState } from "react";
import { useInformeRebotes } from "../hooks/useInformeRebotes";
import type { DistribuidoraRebotes } from "../models/informe-rebotes.model";

interface Props {
  open: boolean;
  onClose: () => void;
}

interface Valores {
  fechas: [Dayjs, Dayjs];
  distribuidora: DistribuidoraRebotes | "";
  destinatarios?: string[];
}

type Resultado =
  | { tipo: "descarga"; url: string; nombre: string; filas: number; total: number; minutos: number }
  | { tipo: "mail"; destinatarios: string[]; filas: number; total: number };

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

export const EmisionDrawerInformeRebotes: React.FC<Props> = ({ open, onClose }) => {
  const [form] = Form.useForm<Valores>();
  const { descargar, enviarMail } = useInformeRebotes();
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const ocupado = descargar.isPending || enviarMail.isPending;

  const pedido = (v: Valores) => ({
    fecha_desde: v.fechas[0].format("YYYY-MM-DD"),
    fecha_hasta: v.fechas[1].format("YYYY-MM-DD"),
    distribuidora: v.distribuidora || null,
  });

  const onDescargar = async () => {
    const v = await form.validateFields(["fechas", "distribuidora"]);
    setResultado(null);
    const data = await descargar.mutateAsync(pedido(v));
    descargarArchivo(data.url, data.nombre_archivo);
    setResultado({
      tipo: "descarga",
      url: data.url,
      nombre: data.nombre_archivo,
      filas: data.filas,
      total: data.total_rebotes,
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
      total: data.total_rebotes,
    });
  };

  // Validación y mutaciones informan sus propios errores.
  const ejecutar = (accion: () => Promise<void>) => () => {
    accion().catch(() => undefined);
  };

  const cerrar = () => {
    form.resetFields();
    setResultado(null);
    onClose();
  };

  return (
    <Drawer
      title="Informe de rebotes"
      open={open}
      onClose={cerrar}
      width={720}
      maskClosable={false}
      mask={{ blur: false }}
    >
      <Typography.Paragraph type="secondary">
        Facturas no impresas del servicio FAC, agrupadas por fecha de emisión,
        distribuidora y correo postal. Descargá el CSV o envialo adjunto por mail.
      </Typography.Paragraph>

      <Form
        form={form}
        layout="vertical"
        disabled={ocupado}
        initialValues={{
          fechas: [dayjs().subtract(1, "month").startOf("month"), dayjs()],
          distribuidora: "",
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
          title={`Informe generado: ${resultado.filas} filas, ${resultado.total} rebotes.`}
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
          description={`${resultado.filas} filas, ${resultado.total} rebotes.`}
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
    </Drawer>
  );
};
