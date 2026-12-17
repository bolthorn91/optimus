# 13 · Detalle de inversión · ÁLAMOS (Añelo)

> **Estado:** extraído del Drive el 16/12/2026. La ficha económica está implementada detrás de
> `INVESTMENT_DETAILS_ENABLED` (`src/content/investments.ts`), en `false`: no se publica en
> producción. La promoción de Añelo sí queda abierta en la cartera; las otras tres siguen como
> «Próximamente» porque no tienen documentación en el Drive.

## Fuente

- Carpeta: `Promociones / ÁLAMOS (AÑELO)`.
- Documento: `20261204_Propuesta_Alamos_Inversor_MarcoSpiaggi_v2.pdf` (41 páginas, 04/12/2026).
- Copia local de trabajo: `C:/Users/bolth/AppData/Local/hermes/cache/scratch/Propuesta_Alamos.pdf`.
- Carpetas `anelo/misc`, `anelo/contratos`, `anelo/planos` y `anelo/obra`: vacías a 16/12/2026.
- `Promociones/proximas_promociones`: vacía. No hay documentación de ONE, Entre Pinares ni
  Edificio M. Paz en el Drive.

## Datos confirmados por la propuesta

| Dato | Valor | Estado |
|---|---|---|
| Promoción | ÁLAMOS · Añelo, Neuquén | Confirmado |
| Ubicación | Ruta Provincial 17, km 158,15 | Confirmado |
| Superficie | 2 ha · 11.000 m² en construcción | Confirmado |
| Unidades ofrecidas | 9 (7 de 1 dormitorio y 2 de 2 dormitorios) | Confirmado |
| Superficie por unidad | 50 m² (planos de Etapa 3) | Confirmado |
| Precio 1 dormitorio | USD 115.000 por unidad | Confirmado |
| Precio 2 dormitorios | USD 160.000 por unidad | Confirmado |
| Renta estimada 1 dormitorio | 10 % anual en USD | Estimado |
| Renta estimada 2 dormitorios | 12 % anual en USD | Estimado |
| Importe de la oferta | USD 1.125.000 | Calculado: 7 × 115.000 + 2 × 160.000 |
| Inversión total del proyecto | — | Pendiente: no consta en la propuesta |
| Capital pendiente | — | Pendiente: no consta en la propuesta |
| Plazo | — | Pendiente: no consta en la propuesta |

La renta estimada anual de las 9 unidades, calculada con los porcentajes de la propuesta, sería
USD 118.900 (USD 80.500 de las 7 unidades de 1 dormitorio y USD 38.400 de las 2 de 2
dormitorios). Es una expectativa, no una garantía; no se publica como rentabilidad prometida.

## Etapas

| Etapa | Unidades | Estado |
|---|---|---|
| Etapa 1 | 60 unidades de 2 dormitorios | Finalizada |
| Etapa 1 | Hotel de 80 habitaciones | Próximamente |
| Etapa 2 | 52 unidades de 2 dormitorios y 2 de 1 dormitorio | Finalizada |
| Etapa 2 | ÁLAMOS BC: oficinas y locales comerciales | Próximamente |
| Etapa 3 | 22 unidades de 1 dormitorio y 29 de 2 dormitorios | Finalizada |
| Etapa 3 | Club Álamos: pileta, restaurante, canchas, quinchos, SUM | En construcción |

## Planos y documentos

- Planos de Etapa 3: unidades de 1 dormitorio y de 2 dormitorios, 50 m² cada una, escala 1:50
  (páginas 17 y 18 de la propuesta).
- `Propuesta para Inversor · 04/12/2026`: documento comercial completo; se comparte en la sesión
  privada.
- `Marco legal y técnico`: documento interno del Drive sobre alcance del negocio, AML/KYC,
  privacidad y conservación documental. No es documentación de la promoción ni se publica.
- La propuesta explica que la compra se formaliza con boleto de compraventa, acta de entrega de
  posesión y escritura; la renta se gestiona mediante un fideicomiso de administración.

## Lo que falta para completar la ficha

1. Inversión total del proyecto y capital ya comprometido/pendiente.
2. Plazo estimado y calendario de pagos.
3. Documentación legal de la promoción (título, permisos, fideicomiso, seguros).
4. Planos y presupuesto en la carpeta `anelo/planos` y `anelo/obra` (hoy vacías).
5. Confirmación de si las 9 unidades son toda la oferta disponible o una selección.
6. Fecha de actualización de la renta estimada y condiciones de comercialización.

Hasta que lleguen esos datos, la ficha muestra «Dato pendiente» en los campos afectados y no
inventa ninguna cifra.

## Vista previa por token en la URL

La ficha sigue oculta al público (`INVESTMENT_DETAILS_ENABLED = false`). El equipo copia el
token de `PREVIEW_TOKEN` en `.env` y lo pega en la URL:

```text
/proyectos/anelo?preview=<token>
```

- `PREVIEW_TOKEN` está en `.env` local (ignorado por git); `.env.example` solo incluye la clave
  vacía. La aplicación **no lo lee del entorno**: solo usa el valor de `?preview=` de la URL.
- El token es un valor firmado (ECDSA P-256) con el formato `opv1.<payload>.<firma>`. En el
  repositorio solo está la clave pública que verifica la firma; el token y la clave privada no se
  versionan. Por eso la vista previa funciona en cualquier despliegue sin configurar variables
  de entorno en Render.
- Si se quita el parámetro, se borra la URL o se pulsa **Salir de la vista previa**, la sección se
  oculta. No se guarda en `sessionStorage` ni en cookies.
- Las URLs con `preview` se marcan `noindex, nofollow`.
- Para **rotar o desactivar** el acceso: generar un token firmado nuevo (nueva clave si se quiere
  invalidar el anterior) y actualizar `PREVIEW_TOKEN`; cuando la ficha sea pública, se pone
  `INVESTMENT_DETAILS_ENABLED = true`.
- **Límite:** es una comprobación de cliente sobre un sitio estático. La firma impide inventarse
  un token, pero los datos de la ficha viajan en el bundle: sirve para ocultar la feature al
  visitante normal y evitar indexación, no como autenticación fuerte. Para confidencialidad real
  hace falta backend/autenticación o un despliegue de preview separado.

