import { Button, Skeleton } from "antd";
import { FileAddOutlined, FormOutlined } from "@ant-design/icons";
import { useState } from "react";
import QueryErrorResult from "../../feedback/QueryErrorResult";
import { LotesHeader } from "../components/LotesHeader";
import { LotesTable } from "../components/LotesTable";
import { useLotesQuery } from "../hooks/useLotesQuery";
import { LotesLegacyCrear } from "../../lotes-legacy/components/LotesLegacyCrear";
import { LotesLegacyUpload } from "../../lotes-legacy/components/LotesLegacyUpload";

export const ListaLotesV2: React.FC = () => {
  const { data, isError, isLoading, error, isFetching, refetch } =
    useLotesQuery();
  const [openCreateDrawer, setOpenCreateDrawer] = useState(false);
  const [openUploadDrawer, setOpenUploadDrawer] = useState(false);

  // Los drawers quedan fuera del estado de la lista: un error o una recarga
  // del listado no deben cerrar un lote en preparación.
  return (
    <div style={{ width: "100%", padding: 16 }}>
      <LotesHeader
        onReload={refetch}
        actions={
          <>
            <Button
              type="primary"
              icon={<FormOutlined />}
              onClick={() => setOpenCreateDrawer(true)}
            >
              Crear lote
            </Button>
            <Button
              icon={<FileAddOutlined />}
              onClick={() => setOpenUploadDrawer(true)}
            >
              Cargar
            </Button>
          </>
        }
      />
      {isError ? (
        <QueryErrorResult error={error} onRetry={refetch} />
      ) : isLoading ? (
        <Skeleton active></Skeleton>
      ) : (
        <LotesTable data={data ?? []} isFetching={isFetching || isLoading} />
      )}
      <LotesLegacyCrear
        open={openCreateDrawer}
        onClose={() => setOpenCreateDrawer(false)}
      />
      <LotesLegacyUpload
        open={openUploadDrawer}
        onClose={() => setOpenUploadDrawer(false)}
      />
    </div>
  );
};
