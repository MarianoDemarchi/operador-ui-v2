import type { MenuProps } from "antd";
import { menuIconMap } from "./menu.icons";
import type { AppMenuItem } from "./menu.model";
import type { ReactNode } from "react";

// `etiqueta` permite que el Sidebar agregue contadores sin que el mapper
// conozca de dónde salen.
export const mapMenuToAntdItems = (
  menu: AppMenuItem[],
  etiqueta: (item: AppMenuItem) => ReactNode = (item) => item.label,
): MenuProps["items"] => {
  return menu.map((item) => ({
    key: item.direction,
    label: etiqueta(item),
    title: item.label,
    icon: menuIconMap[item.icon],
    children: item.children
      ? mapMenuToAntdItems(item.children, etiqueta)
      : undefined,
  }));
};
