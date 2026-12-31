import type { AppMenuItem } from "./menu.model";

export const sidebarItems: AppMenuItem[] = [
  {
    id: 0,
    label: "Inicio",
    direction: "/inicio",
    icon: "inicio",
  },
  {
    id: 4,
    label: "Generación papel",
    direction: "/generacionPapel",
    icon: "generacionPapel",
  },
  // «Envios Legacy» (/lotes) queda oculto: crear y cargar lotes se hace
  // desde Envíos V2. La ruta sigue existiendo para acceso directo.
  {
    id: 1,
    label: "Envíos",
    direction: "/lotesV2",
    icon: "lotes",
  },
  {
    id: 2,
    label: "Tareas",
    direction: "/tareas",
    icon: "tareas",
    contador: "tareas",
  },
  {
    id: 6,
    label: "Servicios",
    direction: "/servicios/gestion",
    icon: "servicios",
  },
  {
    id: 7,
    label: "Monitoreo",
    direction: "/monitoreo",
    icon: "monitoreo",
  },
  {
    id: 5,
    label: "Portales",
    direction: "/portales",
    icon: "portales",
  },
];

// Título de la sección para el encabezado, por ruta.
export const tituloDeRuta = (pathname: string): string => {
  if (pathname.startsWith("/lotes") && !pathname.startsWith("/lotesV2")) {
    return "Envíos legacy";
  }
  const item = sidebarItems.find((i) => pathname.startsWith(i.direction));
  return item?.label ?? "Mando Operador";
};
