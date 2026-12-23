import { Alert, Button, DatePicker, Form, Select, Space, Typography } from "antd";
import { SendOutlined } from "@ant-design/icons";
import type { Dayjs } from "dayjs";
import { useState } from "react";
import { useEmisionActions } from "../hooks/useEmisionActions";

interface Props {
  onCancel: () => void;
}

interface Valores {
  fecha: Dayjs;
  distribuidora: "CTR" | "CUY";
}

const DISTRIBUIDORAS = [
  { value: "CTR", label: "Centro" },
  { value: "CUY", label: "Cuyo" },
];

// Informe de seguimiento: misma estructura que «Rebotes de facturas» para que
// los dos tipos del drawer «Informe» se usen igual. El backend no cambia:
// GET /impresionesecofrontprod/informes con distribuidora, fecha e informe.
export const EmisionInforme: React.FC<Props> = ({ onCancel }) => {
  const [form] = Form.useForm<Valores>();
  const { enviarInforme } = useEmisionActions();
  const [enviado, setEnviado] = useState<{ fecha: string; distribuidora: string } | null>(null);

  const onEnviar = async () => {
    const v = await form.validateFields();
    setEnviado(null);
    await enviarInforme.mutateAsync({
      distribuidora: v.distribuidora,
      fecha: v.fecha.format("YYYY-MM-DD"),
      informe: "seguimiento",
    });
    setEnviado({
      fecha: v.fecha.format("DD/MM/YYYY"),
      distribuidora:
        DISTRIBUIDORAS.find((d) => d.value === v.distribuidora)?.label ?? v.distribuidora,
    });
  };

  const cerrar = () => {
    form.resetFields();
    setEnviado(null);
    onCancel();
  };

  return (
    <>
      <Typography.Paragraph type="secondary">
        Seguimiento de la emisión de una fecha y distribuidora. El informe se
        genera y se envía desde el servidor.
      </Typography.Paragraph>

      <Form
        form={form}
        layout="vertical"
        disabled={enviarInforme.isPending}
        onValuesChange={() => setEnviado(null)}
      >
        <Form.Item
          name="fecha"
          label="Fecha de emisión"
          rules={[{ required: true, message: "Elegí la fecha" }]}
        >
          <DatePicker format="DD/MM/YYYY" style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item
          name="distribuidora"
          label="Distribuidora"
          rules={[{ required: true, message: "Elegí la distribuidora" }]}
        >
          <Select placeholder="Seleccioná la distribuidora" options={DISTRIBUIDORAS} />
        </Form.Item>
      </Form>

      {enviado && (
        <Alert
          type="success"
          showIcon
          style={{ marginBottom: 16 }}
          title={`Informe de seguimiento enviado: ${enviado.fecha}, ${enviado.distribuidora}.`}
        />
      )}

      <Space style={{ width: "100%", justifyContent: "flex-end" }}>
        <Button onClick={cerrar} disabled={enviarInforme.isPending}>
          Cerrar
        </Button>
        <Button
          type="primary"
          icon={<SendOutlined />}
          loading={enviarInforme.isPending}
          onClick={() => {
            // La validación y la mutación muestran sus propios errores.
            onEnviar().catch(() => undefined);
          }}
        >
          Enviar informe
        </Button>
      </Space>
    </>
  );
};
