import type { AppMenuItem } from "./menu.model";

export const sidebarItems: AppMenuItem[] = [
  // «Envios Legacy» (/lotes) queda oculto: crear y cargar lotes se hace
  // desde Envíos V2. La ruta sigue existiendo para acceso directo.
  {
    id: 1,
    label: "Envios",
    direction: "/lotesV2",
    icon: "lotes",
  },
  {
    id: 2,
    label: "Tareas",
    direction: "/tareas",
    icon: "tareas",
  },
  // {
  //   id: 3,
  //   label: "Reportes",
  //   direction: "/reportes",
  //   icon: "reportes",
  // },
  {
    id: 4,
    label: "Generacion Papel",
    direction: "/generacionPapel",
    icon: "generacionPapel",
  },
  {
    id: 6,
    label: "Servicios",
    direction: "/servicios/gestion",
    icon: "servicios",
  },
  {
    id: 5,
    label: "Portales",
    direction: "/portales",
    icon: "portales",
  },
    {
    id: 5,
    label: "Monitoreo",
    direction: "/monitoreo",
    icon: "monitoreo",
  },
];
