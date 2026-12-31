import { Button, Card, Typography } from "antd";
import { FileSearchOutlined, MailOutlined, PrinterOutlined } from "@ant-design/icons";
import { useState } from "react";
import {
  EmisionDrawerInforme,
  type TipoInforme,
} from "../../gestion-impresion/components/EmisionDrawerInforme";

const { Text } = Typography;

const INFORMES: { tipo: TipoInforme; titulo: string; detalle: string; icono: React.ReactNode }[] = [
  { tipo: "seguimiento", titulo: "Seguimiento", detalle: "Estado de las emisiones por fecha", icono: <FileSearchOutlined /> },
  { tipo: "rebotes", titulo: "Rebotes de facturas", detalle: "Rebotes papel por distribuidora", icono: <MailOutlined /> },
  { tipo: "ldc", titulo: "Hojas LDC y carátulas", detalle: "Facturas, LDC y carátulas por servicio", icono: <PrinterOutlined /> },
];

// Atajos a los informes de Generación papel: abren el mismo drawer, ya en el tipo elegido.
export const InicioInformes: React.FC = () => {
  const [tipo, setTipo] = useState<TipoInforme | null>(null);

  return (
    <Card title="Informes">
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {INFORMES.map((i) => (
          <Button
            key={i.tipo}
            icon={i.icono}
            onClick={() => setTipo(i.tipo)}
            style={{ height: "auto", padding: "8px 12px", justifyContent: "flex-start", textAlign: "left" }}
          >
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.35 }}>
              <span>{i.titulo}</span>
              <Text type="secondary" style={{ fontSize: 12, fontWeight: 400 }}>
                {i.detalle}
              </Text>
            </span>
          </Button>
        ))}
      </div>
      {tipo && (
        <EmisionDrawerInforme
          key={tipo}
          open
          tipoInicial={tipo}
          onClose={() => setTipo(null)}
        />
      )}
    </Card>
  );
};
