import logoAcsa from "../../../assets/logo_aguas.png";
import logoEcog from "../../../assets/images/ecogas-dd.png";
import logoMando from "../../../assets/logo_mando_transp.png";
import logoSite from "../../../assets/logo_site.png";
import { PortalCard } from "../components/CardPortal";
import { PageHeader } from "../../../layout/PageHeader";

const PORTALES = [
  { nombre: "Estadísticas ECOG", href: "http://docsend.ar/ECOG/estadistica", logo: logoEcog },
  { nombre: "Estadísticas ACSA", href: "http://docsend.ar/ACSA/estadistica", logo: logoAcsa },
  { nombre: "Portal Mando", href: "https://portal.mando.ar/", logo: logoMando },
  { nombre: "Sitio de impresión", href: "https://site-impresion.mando.ar/", logo: logoSite },
];

export const ListaPortales = () => (
  <div style={{ width: "100%" }}>
    <PageHeader
      titulo="Portales"
      descripcion="Accesos a los portales externos. Se abren en una pestaña nueva."
    />
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: 16,
        maxWidth: 1200,
      }}
    >
      {PORTALES.map((p) => (
        <PortalCard key={p.href} {...p} />
      ))}
    </div>
  </div>
);
