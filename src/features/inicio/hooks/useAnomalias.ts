import { useQuery } from "@tanstack/react-query";
import { MonitoreoApi } from "../../../api/monitoreo";

export interface Anomalia {
  cliente: string;
  id_lote?: number | string;
  nombre_lote?: string;
  pct_rebotados?: string | number;
  pct_procesados?: string | number;
  alerta?: string;
  total_enviados?: number;
}

interface Respuesta {
  data?: { body?: string };
}

// Misma fuente que Monitoreo, con su propia query key: Monitoreo usa ["lotes"],
// que choca con la lista de Envíos, y Inicio muestra las dos a la vez.
export const useAnomalias = () =>
  useQuery<Respuesta, Error, Anomalia[]>({
    queryKey: ["inicio", "anomalias"],
    queryFn: MonitoreoApi.getAll,
    refetchInterval: 60000,
    refetchOnWindowFocus: false,
    select: (resp) => {
      if (!resp?.data?.body) return [];
      // El body viene con doble stringify; si cambia de forma, sin anomalías.
      let parsed: unknown;
      try {
        parsed = JSON.parse(JSON.parse(resp.data.body));
      } catch {
        return [];
      }
      const porBase = ((parsed as { data?: unknown })?.data ?? {}) as Record<
        string,
        unknown
      >;
      return Object.entries(porBase).flatMap(([base, lotes]) =>
        (Array.isArray(lotes) ? lotes : []).map((l) => ({
          ...(l as Omit<Anomalia, "cliente">),
          cliente: base.split("-")[1] ?? base,
        })),
      );
    },
  });

export const esAlerta = (a: Anomalia): boolean =>
  Boolean(a.alerta) && String(a.alerta).toLowerCase() !== "ok";
