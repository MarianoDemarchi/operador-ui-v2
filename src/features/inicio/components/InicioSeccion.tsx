import { Component, type ErrorInfo, type ReactNode } from "react";
import { Alert } from "antd";

interface Props {
  nombre: string;
  children: ReactNode;
}

interface Estado {
  error: Error | null;
}

// Si una sección de Inicio falla al dibujarse (datos con una forma inesperada),
// muestra un aviso en su lugar y el resto de la página sigue funcionando.
export class InicioSeccion extends Component<Props, Estado> {
  state: Estado = { error: null };

  static getDerivedStateFromError(error: Error): Estado {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`Inicio: falló la sección «${this.props.nombre}»`, error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <Alert
          type="warning"
          showIcon
          message={`No se pudo mostrar «${this.props.nombre}»`}
          description="El resto de Inicio sigue disponible. El detalle quedó en la consola del navegador."
        />
      );
    }
    return this.props.children;
  }
}
