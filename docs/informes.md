# Informes de Generación Papel

Historias: MAN-1075 (rebotes); hojas LDC y carátulas (MAN-1098).

«Informe», en las acciones de Generación Papel (`/generacionPapel`), abre
`EmisionDrawerInforme`. Primero se elige el **tipo de informe** y debajo aparece su
formulario: «Seguimiento» (`EmisionInforme`, el envío existente), «Rebotes de
facturas» (`EmisionInformeRebotes`) o «Hojas LDC y carátulas» (`EmisionInformeLdc`). Al cerrar el drawer vuelve a Seguimiento.

Los dos formularios comparten estructura: texto explicativo, campos a todo el ancho,
botones abajo a la derecha («Cerrar» y la acción principal), aviso verde con el
resultado y el drawer abierto después de cada envío. Seguimiento pide fecha de
emisión y distribuidora (Centro `CTR` / Cuyo `CUY`, obligatoria) y llama sin cambios
a `GET /impresionesecofrontprod/informes` con `informe=seguimiento`.

El informe de rebotes lista las facturas no impresas del
servicio `FAC` (`facturas_noimp`), agrupadas por fecha de emisión, distribuidora y
correo postal (`EMA` para Centro con convenio S/N; `MailEX` en el resto).

El backend es la Lambda de porciones (`docs-update-porciones`, código en
`Backend/operador-prod-update-porciones`, módulo `src/helpers/informe_rebotes.py`):
comparte la ruta `POST /operadorp/porciones` y atiende el informe cuando el pedido
trae `informe: "rebotes"`. Ver su README para la query, la configuración y los
permisos.

## Pantalla (Rebotes de facturas)

- Filtros: rango de fechas de emisión (obligatorio, hasta un año) y distribuidora
  (Todas, Centro o Cuyo).
- «Descargar CSV»: pide la URL firmada, inicia la descarga y deja un enlace por si
  el navegador no la inició, con el vencimiento informado por el backend.
- «Enviar por mail»: exige al menos un destinatario válido (hasta 10, se cargan con
  Enter, coma, punto y coma o espacio). El CSV llega adjunto.
- El drawer queda abierto después de cada acción para descargar y enviar con los
  mismos filtros. Cambiar un filtro oculta el resultado anterior.
- La columna de acciones de la página tiene ancho propio (220 px) para que los
  textos de los botones se lean completos; en pantallas angostas pasa debajo de la tabla.

## Contrato

`InformesApi` (`src/api/informes.api.ts`) usa `client` (Bearer `auth_token`) y hace
`POST /operadorp/porciones`:

```json
{ "informe": "rebotes", "accion": "descargar", "fecha_desde": "2026-10-01",
  "fecha_hasta": "2026-12-31", "distribuidora": "CENTRO",
  "destinatarios": ["persona@doxer.com.ar"] }
```

- `distribuidora`: `CENTRO`, `CUYO` o `null` (todas).
- `destinatarios`: solo con `accion: "email"`.

La integración de API Gateway es **no proxy**, igual que la carga de porciones: HTTP
responde 200 y el estado real llega en `{ statusCode, body }`, con `body` como string
JSON. `InformesApi` parsea `body` y, si `statusCode` no es 200, lanza `InformeError`.

- 200 descargar: `{url, nombre_archivo, expira_en_segundos, filas, total_rebotes}`.
- 200 email: `{enviado, destinatarios, nombre_archivo, filas, total_rebotes}`.
- 400: `{message}` con el motivo; `useInformeRebotes` lo muestra en el aviso de error.
- 500: `{message}` genérico; se muestra el aviso estándar.

Tipos en `features/gestion-impresion/models/informe-rebotes.model.ts`; mutaciones en
`hooks/useInformeRebotes.ts` con feedback `informeDescarga` e `informeMail`.

## Hojas LDC y carátulas

Para sacar todos los meses el dato del centro de impresión sin correr la query a
mano. Módulo `src/helpers/informe_ldc.py` de la misma Lambda; ver su README.

- Filtros: rango de fechas (obligatorio, hasta un año), distribuidora (Todas, Centro,
  Cuyo), servicios (uno o varios de FAC, FAR, AVD, NOT, AVR; vacío = todos) y tipos a
  calcular (facturas, listado de control, carátulas, no impresas; vacío = todos).
- El CSV trae el período, el **detalle por día y cabecera** (facturas, hojas LDC,
  carátulas y facturas no impresas) y el **resumen del período por servicio** con la
  fila `Total`, solo con las columnas de los tipos elegidos. El mail lleva el resumen en el cuerpo y el CSV adjunto.
- Mismos botones y comportamiento que Rebotes; el aviso muestra los totales y el
  resumen por servicio.

Pedido: igual que rebotes con `informe: "ldc"`, `servicios` (lista; `[]` = todos) y
`tipos` (lista de `facturas`, `ldc`, `caratulas`, `facturas_noimp`; `[]` = todos).
Respuestas 200: como rebotes, pero en lugar de `total_rebotes` traen
`resumen: [{distribuidora, servicio, facturas, ldc, caratulas, facturas_noimp}]` y
`totales: {facturas, ldc, caratulas, facturas_noimp}`, solo con las claves de `tipos`
(que también viene en la respuesta); `filas` cuenta las filas del
detalle. Tipos en `models/informe-ldc.model.ts`; mutaciones en
`hooks/useInformeLdc.ts` (`InformesApi.ldcDescargar` / `ldcEmail`).

## Comprobación manual

Requiere la Lambda de porciones desplegada con el módulo del informe:

1. Descargar con un rango que tenga rebotes: el CSV abre en Excel con tildes y
   columnas separadas.
2. Descargar sin resultados: CSV con encabezados y `0 filas` en el aviso.
3. Enviar a un mail propio: llega con el CSV adjunto.
4. Mail inválido o rango mayor a un año: el formulario lo indica sin llamar al backend.
