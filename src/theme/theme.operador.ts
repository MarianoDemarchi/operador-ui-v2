import type { ThemeConfig } from "antd";

// Paleta del rediseño «Centro de control» (MAN-1100). Los colores que también
// usan componentes propios (tarjetas de estado, menú) salen de acá.
export const paleta = {
  primario: "#1F4AA8",
  primarioOscuro: "#153A86",
  menuFondo: "#0B1D36",
  menuHover: "#13294A",
  menuBorde: "#1E3558",
  menuTexto: "#C9D3E3",
  menuTextoSuave: "#9FB0C9",
  fondo: "#F5F7FA",
  borde: "#E5E7EB",
  texto: "#1F2937",
  textoSuave: "#6B7280",
  exito: "#1E6B23",
  exitoFondo: "#EEF7EF",
  aviso: "#9A3412",
  avisoFondo: "#FFF7ED",
  error: "#B42318",
  errorFondo: "#FDECEC",
  infoFondo: "#EFF4FF",
} as const;

export const operadorTheme: ThemeConfig = {
  token: {
    colorPrimary: paleta.primario,
    colorInfo: paleta.primario,
    colorLink: paleta.primario,

    colorSuccess: "#2E7D32",
    colorWarning: "#ED6C02",
    colorError: "#D32F2F",

    colorBgBase: "#FFFFFF",
    colorBgLayout: paleta.fondo,
    colorBgContainer: "#FFFFFF",

    colorText: paleta.texto,
    colorTextSecondary: paleta.textoSuave,
    colorTextTertiary: "#9CA3AF",

    colorBorder: paleta.borde,
    colorBorderSecondary: "#EEF0F3",
    borderRadius: 8,
    borderRadiusLG: 12,

    fontFamily: "Inter, Roboto, system-ui, sans-serif",
    fontSize: 14,

    controlHeight: 34,
    controlHeightSM: 28,
  },

  components: {
    Table: {
      fontSize: 13,
      headerBg: "#FAFAFB",
      headerColor: "#4B5563",
      headerSplitColor: "transparent",
      borderColor: "#EEF0F3",
      rowHoverBg: "#F5F8FF",
      rowSelectedBg: "#E6F0FF",
      rowSelectedHoverBg: "#DCE8FB",
      cellPaddingBlock: 8,
      cellPaddingInline: 10,
    },

    Card: {
      headerFontSize: 16,
      bodyPadding: 18,
    },

    Button: {
      fontWeight: 500,
      primaryShadow: "none",
      defaultShadow: "none",
    },

    Tag: {
      fontSizeSM: 11,
    },

    Layout: {
      siderBg: paleta.menuFondo,
      headerBg: "#FFFFFF",
      bodyBg: paleta.fondo,
      headerHeight: 64,
      headerPadding: "0 24px",
    },

    Menu: {
      darkItemBg: paleta.menuFondo,
      darkSubMenuItemBg: paleta.menuFondo,
      darkItemColor: paleta.menuTexto,
      darkItemHoverBg: paleta.menuHover,
      darkItemHoverColor: "#FFFFFF",
      darkItemSelectedBg: paleta.primario,
      darkItemSelectedColor: "#FFFFFF",
      itemBorderRadius: 8,
      itemMarginInline: 10,
      itemHeight: 40,
      iconSize: 16,
    },

    Segmented: {
      itemSelectedBg: "#FFFFFF",
      trackBg: "#E9EDF3",
    },

    Pagination: {
      itemSize: 28,
      fontSize: 12,
    },

    Progress: {
      lineBorderRadius: 4,
    },
  },
};
