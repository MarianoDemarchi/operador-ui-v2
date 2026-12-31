export interface AppMenuItem {
  id: number;
  label: string;
  direction: string;
  icon: string;
  // Muestra un contador al lado del ítem (hoy solo tareas pendientes).
  contador?: "tareas";
  children?: AppMenuItem[];
}
