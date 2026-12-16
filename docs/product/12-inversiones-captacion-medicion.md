# 12 · Inversiones, captación y medición

> **Estado:** actualizado el 16/12/2026 tras conectar el Drive y elegir Google Tag Manager.
> Implementado en esta tanda: cartera reactivada con Añelo abierta, ficha económica de ÁLAMOS
> detrás de flag (`false`) y GTM con aviso de cookies. No implementado: formulario (faltan sus
> datos) ni campaña (faltan país, presupuesto y objetivo).
>
> **Regla que no cambia:** ninguna cifra de inversión, retorno, capital pendiente, plano o
> documento se inventa. Si el dato no está en una fuente del cliente, se muestra como pendiente
> y se registra en `docs/debt/technical-debt.md` (perfil §7 I1–I2).

---

## 1. Resumen ejecutivo

| Frente | Decisión | Dependencia |
|---|---|---|
| Formulario de inversores | Formulario nativo en la web, dentro de `/inversores` | Datos del formulario (cliente) |
| Typeform | No usar el plan Free para una campaña: 10 respuestas/mes | Ninguna; descartado |
| Google Drive | Drive conectado; una carpeta por promoción con documentación | Documentos económicos y legales |
| Detalle de inversión | Contenido tipado + feature flag, cerrado en producción | Confirmar cifras de ÁLAMOS |
| Métricas | GTM + Google Analytics 4 con Consent Mode | Configurar etiquetas en el contenedor |
| Campaña | Anuncio → landing `/inversores` → formulario → sesión | Objetivo, presupuesto y activos |

La cartera se ha reactivado: **Añelo / ÁLAMOS** queda abierta y las otras tres promociones
siguen como «Próximamente», porque solo Añelo tiene documentación en el Drive. La activación
selectiva se hace con el campo `status` de cada promoción; `PROJECTS_PUBLISHED` está en `true`.

---

## 2. Typeform: respuesta corta

**Sí, Typeform tiene plan gratuito, pero no sirve para una campaña de anuncios.** El plan Free
incluye formularios ilimitados, lógica, integraciones y API, pero limita la cuenta a **10
respuestas al mes**, compartidas entre todos los formularios. Al llegar al límite, los formularios
pasan a modo privado hasta el mes siguiente o hasta pagar. Los envíos de prueba también consumen
respuestas.

Para una campaña en Instagram, TikTok o Meta Ads, 10 leads al mes es un cuello de botella y
además impide medir bien la campaña. Typeform Basic sube a 100 respuestas/mes, pero sigue siendo
un límite bajo para tráfico pagado.

### Recomendación

Construir el formulario **en la propia web**, en una landing `/inversores`, y usar el enlace con
UTM en los anuncios. Ventajas:

- Sin límite de respuestas.
- Mismo dominio y misma identidad visual que el resto del sitio.
- Control de campos, consentimiento y textos legales.
- Medición de campaña y atribución sin depender de un tercero.
- El formulario puede enviar por EmailJS al correo operativo y guardar el lead en una hoja/CRM.

Alternativas si se prefiere un proveedor externo:

| Opción | Coste | Límite | Valoración |
|---|---|---|---|
| Typeform Free | 0 € | 10 respuestas/mes | Solo para validar el formulario, no para anuncios |
| Typeform Basic | Pago | 100 respuestas/mes | Aceptable solo con poco tráfico |
| Tally Free | 0 € | Formularios y respuestas ilimitados (fair use) | Buena alternativa si se quiere evitar mantenimiento |
| Google Forms | 0 € | Sin límite práctico | Menos control de marca y de analítica |

### Landing y formulario propuestos

Ruta: `/inversores` (no indexar hasta que la campaña esté aprobada).

Campos mínimos:

1. Nombre y apellidos.
2. Correo electrónico.
3. Teléfono y país.
4. Rango de capital a invertir (no una cifra exacta).
5. Horizonte de inversión.
6. Perfil: primera inversión / ya ha invertido en inmuebles / inversor profesional.
7. Promoción de interés (opcional).
8. Consentimiento de privacidad y aviso de que no es asesoramiento financiero.
9. Campos ocultos: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`,
   página de origen y fecha.

El anuncio debe llevar a una URL con UTM, por ejemplo:

```text
https://optimvs.example/inversores?utm_source=instagram&utm_medium=paid_social&utm_campaign=nombre_campana&utm_content=creatividad_01
```

No se envía documentación sensible desde el formulario. Los planos y documentos legales se
comparten después de la cualificación y con el acuerdo correspondiente.

---

## 3. Google Drive

### Estado (16/12/2026)

Drive conectado en Hermes. La carpeta `Promociones` contiene `ÁLAMOS (AÑELO)` con la propuesta
`20261204_Propuesta_Alamos_Inversor_MarcoSpiaggi_v2.pdf`, la carpeta `anelo` (con `misc`,
`contratos`, `planos` y `obra` vacías) y `proximas_promociones` vacía. No hay documentación de
ONE, Entre Pinares ni Edificio M. Paz.

Conclusión: Añelo / ÁLAMOS queda abierta en la cartera; las otras tres siguen como
«Próximamente». El detalle económico está detrás de `INVESTMENT_DETAILS_ENABLED = false` y se
documenta en [`13-detalle-inversion-alamos.md`](13-detalle-inversion-alamos.md).

El `relacioninversiones.xlsx` de Descargas es una hoja personal de gastos/MIC con datos
bancarios, no una fuente de promociones; no se ha incorporado al proyecto ni se ha publicado
nada de ella.

### Estructura propuesta

```text
OPTIMVS · Capital Protegido
├── 00 · Administración y legal
│   ├── Constitución y poderes
│   ├── Fiscalidad y convenio
│   └── Seguros y compliance
├── 01 · Promociones
│   ├── 01 · Añelo
│   │   ├── 01 · Ficha y memorándum
│   │   ├── 02 · Planos y unidades
│   │   ├── 03 · Presupuesto y cronograma
│   │   ├── 04 · Legal y títulos
│   │   ├── 05 · Imágenes y renders
│   │   ├── 06 · Inversores y reporting
│   │   └── 07 · Marketing
│   ├── 02 · ONE
│   ├── 03 · Entre Pinares
│   └── 04 · Edificio M. Paz
├── 02 · Inversores
│   ├── Altas y KYC
│   ├── Contratos
│   └── Reportes periódicos
├── 03 · Proveedores y socios
├── 04 · Plantillas
└── 05 · Campañas y analítica
```

### Convenciones

- Nombre de archivo: `<promocion>_<tipo>_<fecha>_v<NN>.<ext>`.
- Una carpeta por promoción; no duplicar documentos entre carpetas.
- Permisos: propietario `optimvs.cp@gmail.com` o la cuenta corporativa que se decida; acceso
  privado por defecto; enlaces públicos solo para material aprobado de marketing.
- Los documentos con datos personales o bancarios no se comparten por enlace público.
- Cada promoción debe tener un índice `00_INDICE.md` con el estado de cada documento.

### Documentación mínima por promoción

| Bloque | Documentos |
|---|---|
| Comercial | Ficha, memorándum, tesis de inversión, resumen ejecutivo |
| Económico | Inversión total, capital comprometido, capital pendiente, ticket mínimo, retorno estimado, horizonte, comisiones |
| Técnico | Planos, unidades y m², presupuesto, cronograma, estado de obra |
| Legal | Título, permisos, contratos, seguro, estructura registral |
| Evidencia | Fotos, renders, hitos, reportes de avance |
| Inversor | Contrato, calendario de pagos, reporting, preguntas frecuentes |

### Para desbloquearlo

Drive ya está conectado. Para completar las fichas faltan los documentos económicos, legales y
planos dentro de cada carpeta de promoción. No se crean carpetas de las otras promociones hasta
que se decida si se abren; si se crean vacías no deben contar como «documentación disponible».

---

## 4. Detalle de inversión bajo feature flag

### Modelo de contenido

Cada promoción mantiene su ficha actual y suma un bloque económico separado. Todo importe lleva
`amount`, `currency`, `source` (documento y fecha), `status` (`confirmed` o `estimated`) y
`asOf`. Un dato no disponible se representa como `pending`, nunca como `0` ni como una cifra
plausible.

```ts
type MoneyStatus = 'confirmed' | 'estimated' | 'pending';

interface Money {
  amount: number | null;
  currency: 'EUR' | 'USD' | 'ARS';
  status: MoneyStatus;
  source?: string;
  asOf?: string;
}

interface InvestmentDetail {
  projectSlug: string;
  totalInvestment: Money;
  committedCapital: Money;
  pendingCapital: Money;
  minimumTicket: Money;
  targetReturn: { value: number | null; kind: 'annual' | 'total'; status: MoneyStatus };
  horizonMonths: number | null;
  paymentPlan: readonly PaymentMilestone[];
  units: readonly Unit[];
  buildProgress: { percent: number | null; milestone: string | null };
  plans: readonly DocumentLink[];
  legalDocuments: readonly DocumentLink[];
  updates: readonly ProjectUpdate[];
  risks: readonly string[];
}
```

### Bloques de la ficha

1. Cabecera: nombre, ubicación, estado y CTA «Reservar sesión privada».
2. KPIs: inversión total, capital comprometido, capital pendiente y retorno estimado.
3. Barra de progreso y próximo hito.
4. Tabla de unidades y planos (con descarga solo tras cualificación).
5. Documentación relevante y checklist legal.
6. Histórico de hitos y reportes.
7. Riesgos y aviso legal.
8. CTA de sesión privada.

### Feature flags

| Flag | Valor inicial | Efecto |
|---|---|---|
| `PROJECTS_PUBLISHED` | `false` | Controla la cartera y las fichas actuales |
| `INVESTMENT_DETAILS_ENABLED` | `false` | Monta el bloque económico y la ruta de detalle |
| `INVESTOR_FORM_ENABLED` | `false` | Monta `/inversores` y el formulario de campaña |
| `ANALYTICS_PROVIDER` | vacío | Sin valor no se envía medición |

Con `INVESTMENT_DETAILS_ENABLED = false`, la ruta de detalle de inversión no existe (404 del
sitio) y no entra en el sitemap. Cuando se active, se revisan canonical, metadatos y `noindex`
hasta la luz verde comercial.

### Secuencia de implementación

1. **Esquema y flags** — tipos, flags, tests de que en producción no se publica nada.
2. **Plantilla de ficha** — estructura visual con datos pendientes; sin cifras inventadas.
3. **Carga de datos** — a partir de los documentos del Drive, con fuente y fecha por cifra.
4. **Revisión** — legal, copy y diseño; dos revisores sobre la misma foto.
5. **Lanzamiento** — activar flags y desplegar solo con aprobación explícita.

---

## 5. Métricas

### Estado actual

La persona responsable del proyecto ha elegido **Google Tag Manager** (contenedor
`GTM-W9XRL4ZB`, con Google Analytics 4 `G-92Z3QPRKQT`). El contenedor se carga en `index.html`
con Consent Mode denegado por defecto; el aviso de cookies concede solo `analytics_storage` al
aceptar y mantiene denegadas las señales publicitarias.

El `trackEvent` existente sigue siendo cookieless para el colector propio y, además, empuja los
siete eventos a `dataLayer` para que GTM pueda activarlos. Si se rechaza el consentimiento, no se
instalan cookies de analítica.

La política de cookies y la de privacidad se han actualizado para declarar Google Analytics 4,
sus cookies (`_ga`, `_ga_<ID>`) y la posible transferencia internacional a Google.

### Alternativa descartada por ahora

Umami Cloud Hobby (0 €, 100.000 eventos/mes, sin cookies) sigue siendo una alternativa válida si
se quiere volver a una analítica sin cookies, pero no es la elegida.

### Taxonomía propuesta

| Evento | Propiedades | Uso |
|---|---|---|
| `page_view` | `route`, `referrer`, `utm_*` | Entrada y atribución |
| `cta_click` | `href`, `position`, `route` | Qué CTA convierte |
| `form_start` | `form`, `route`, `utm_*` | Inicio del formulario |
| `form_step` | `form`, `step`, `fields` | Dónde abandona |
| `form_submit` | `form`, `project`, `range`, `utm_*` | Lead |
| `lead_qualified` | `source`, `project`, `range` | Calidad del lead |
| `project_view` | `project`, `status` | Interés por promoción |
| `project_gallery` | `project`, `image` | Interacción con activos |
| `plan_download` | `project`, `document` | Intención técnica |
| `calculator_start` / `calculator_complete` | `vehicle`, `capital`, `years` | Intención de inversión |
| `faq_open` | `question` | Dudas frecuentes |
| `social_outbound` | `network`, `href` | Salida a redes |
| `scroll_depth` | `route`, `depth` | Lectura |
| `video_play` | `video`, `route` | Contenido |

Reglas:

- No se envía PII (nombre, correo, teléfono) a analítica.
- Los UTM se guardan en `sessionStorage` y se adjuntan al envío del formulario.
- Un evento por interacción real; no duplicar `page_view` en cada render.
- Respetar `prefers-reduced-motion` no tiene relación con métricas, pero el sitio sigue sin
  cookies no esenciales.

### Embudo y KPIs

```text
Impresión → clic → landing → form_start → form_submit → sesión → inversión
```

KPIs mínimos: CTR, coste por lead, landing → form_start, form_start → form_submit, lead
cualificado, sesión reservada, coste por sesión y coste por inversión. Para calcular coste hay
que cruzar el panel de Umami con el gasto de cada plataforma; sin gasto no hay CAC.

---

## 6. Campaña de marketing

### Estructura

- Un anuncio por promoción o por tesis, no una mezcla de cuatro promociones en un solo creativo.
- Landing única `/inversores` con UTM y formulario.
- Público inicial: el que defina el cliente (España, Argentina o ambos); no se asume.
- Creatividades: proyecto, avance de obra y educación financiera; evitar promesas de rentabilidad.
- Llamada a la acción: **«Reservar sesión privada»**, el único verbo del sitio.
- Todos los creativos pasan por el aviso legal: «Toda inversión conlleva riesgo, incluida la
  pérdida del capital. Esta información no constituye asesoramiento de inversión.»

### Convención de nombres

```text
<plataforma>_<pais>_<promocion>_<objetivo>_<fecha>
```

Ejemplo: `meta_es_one_leads_2026q1`. El mismo nombre se usa en el anuncio, la URL y el evento
`form_submit`.

### Fases

1. Landing y formulario aprobados.
2. Creatividades y copys aprobados por legal.
3. Campaña de prueba con presupuesto pequeño y una sola promoción.
4. Medición de lead a sesión; ajuste de creatividades.
5. Escalado solo si el coste por sesión es sostenible.

---

## 7. Orden de trabajo propuesto

| Fase | Entregable | Se puede hacer ya |
|---|---|---|
| 0 | Decisiones de este documento | Sí, con respuestas del cliente |
| 1 | Drive creado y carpeta de una promoción cargada | No: falta acceso a Google |
| 2 | Landing `/inversores` + formulario nativo | Sí, tras aprobar copy y campos |
| 3 | Umami + taxonomía + UTM | Sí, tras crear la cuenta |
| 4 | Esquema y plantilla de detalle bajo flag | Sí, sin cifras reales |
| 5 | Ficha económica completa | No: faltan documentos |
| 6 | Revisión legal y lanzamiento | No: falta luz verde |

---

## 8. Decisiones que necesito

1. **Formulario:** pendiente de que lleguen los datos; no se construye todavía.
2. **Google:** Drive conectado; faltan documentos económicos y legales de las promociones.
3. **Cartera:** reactivada; Añelo abierta y las otras tres como «Próximamente».
4. **Datos:** Añelo / ÁLAMOS es la primera promoción; propuesta del 04/12/2026 analizada.
5. **Métricas:** GTM + Google Analytics 4 instalados con aviso de cookies y Consent Mode.
6. **Campaña:** falta país, presupuesto mensual y objetivo (leads o sesiones).

---

## 9. Fuentes consultadas

- Typeform, planes y límites: <https://www.typeform.com/pricing> y
  <https://help.typeform.com/hc/en-us/articles/360032972852-Free-plan> (consultado el 14/12/2026).
- Tally, plan gratuito: <https://tally.so/pricing>.
- Umami Cloud, plan Hobby: <https://umami.is/pricing>.
- `CARBAJAL.001.pdf` y fichas actuales de `src/content/projects.ts`.
