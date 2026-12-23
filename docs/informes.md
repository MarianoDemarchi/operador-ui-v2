# Informe de rebotes

Historia: MAN-1075.

«Informe rebotes», en las acciones de Generación Papel (`/generacionPapel`), abre
`EmisionDrawerInformeRebotes`. El informe lista las facturas no impresas del
servicio `FAC` (`facturas_noimp`), agrupadas por fecha de emisión, distribuidora y
correo postal (`EMA` para Centro con convenio S/N; `MailEX` en el resto).

El backend es la Lambda `operador-informe-rebotes`
(`Backend/operador-informe-rebotes`, ver su README para la query, la configuración
y el despliegue).

## Pantalla

- Filtros: rango de fechas de emisión (obligatorio, hasta un año) y distribuidora
  (Todas, Centro o Cuyo).
- «Descargar CSV»: pide la URL firmada, inicia la descarga y deja un enlace por si
  el navegador no la inició, con el vencimiento informado por el backend.
- «Enviar por mail»: exige al menos un destinatario válido (hasta 10, se cargan con
  Enter, coma, punto y coma o espacio). El CSV llega adjunto.
- El drawer queda abierto después de cada acción para descargar y enviar con los
  mismos filtros. Cambiar un filtro oculta el resultado anterior.

## Contrato

`InformesApi` (`src/api/informes.api.ts`) usa `client` (Bearer `auth_token`) y hace
`POST` a `VITE_INFORME_REBOTES_PATH` o, si no está definida, a
`/operador-api/informes/rebotes`. **La ruta definitiva en API Gateway está pendiente.**

```json
{ "accion": "descargar", "fecha_desde": "2026-10-01", "fecha_hasta": "2026-12-31",
  "distribuidora": "CENTRO", "destinatarios": ["persona@doxer.com.ar"] }
```

- `distribuidora`: `CENTRO`, `CUYO` o `null` (todas).
- `destinatarios`: solo con `accion: "email"`.
- 200 descargar: `{url, nombre_archivo, expira_en_segundos, filas, total_rebotes}`.
- 200 email: `{enviado, destinatarios, nombre_archivo, filas, total_rebotes}`.
- 400: `{message}` con el motivo; `useInformeRebotes` lo muestra en el aviso de error.
- 500: `{message}` genérico; se muestra el aviso estándar.

Tipos en `features/gestion-impresion/models/informe-rebotes.model.ts`; mutaciones en
`hooks/useInformeRebotes.ts` con feedback `informeDescarga` e `informeMail`.

## Comprobación manual

Requiere la Lambda desplegada en DESA y la ruta configurada:

1. Descargar con un rango que tenga rebotes: el CSV abre en Excel con tildes y
   columnas separadas.
2. Descargar sin resultados: CSV con encabezados y `0 filas` en el aviso.
3. Enviar a un mail propio: llega con el CSV adjunto.
4. Mail inválido o rango mayor a un año: el formulario lo indica sin llamar al backend.
