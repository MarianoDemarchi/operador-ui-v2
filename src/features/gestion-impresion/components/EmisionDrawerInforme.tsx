import { Drawer, Form, Select } from "antd";
import { useState } from "react";
import type { Emision } from "../models/emision.model";
import { EmisionInforme } from "./EmisionInforme";
import { EmisionInformeRebotes } from "./EmisionInformeRebotes";

interface Props {
  open: boolean;
  onClose: () => void;
  fila?: Emision | null;
}

type TipoInforme = "seguimiento" | "rebotes";

const TIPOS: { value: TipoInforme; label: string }[] = [
  { value: "seguimiento", label: "Seguimiento" },
  { value: "rebotes", label: "Rebotes de facturas" },
];

// «Informe» agrupa todos los informes: primero se elige el tipo y debajo
// aparece su formulario. Al cerrar se destruye el contenido y vuelve a Seguimiento.
export const EmisionDrawerInforme: React.FC<Props> = ({ open, onClose }) => {
  const [tipo, setTipo] = useState<TipoInforme>("seguimiento");

  const cerrar = () => {
    setTipo("seguimiento");
    onClose();
  };

  return (
    <Drawer
      title="Informe"
      open={open}
      onClose={cerrar}
      width={720}
      destroyOnClose
      maskClosable={false}
      mask={{ blur: false }}
    >
      <Form layout="vertical" component="div">
        <Form.Item label="Tipo de informe" htmlFor="tipo-informe">
          <Select
            id="tipo-informe"
            value={tipo}
            onChange={setTipo}
            options={TIPOS}
          />
        </Form.Item>
      </Form>

      {tipo === "seguimiento" ? (
        <EmisionInforme key="seguimiento" onCancel={cerrar} />
      ) : (
        <EmisionInformeRebotes key="rebotes" onCancel={cerrar} />
      )}
    </Drawer>
  );
};
