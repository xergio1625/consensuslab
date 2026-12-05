// Catálogo de calculadoras. Cada una tiene su página en src/pages/calculadoras/<id>.astro y sus fórmulas
// en src/lib/calidad.js y levey.js (calidad), src/lib/costos.js (costos) o src/lib/soluciones.js (soluciones) o src/lib/stock.js (insumos). `familia`: grupo del índice.
// `destacada`: aparece en la portada.
// `herramientas`: fichas del catálogo donde se recomienda.

export const FAMILIAS = [
  {
    id: 'costos',
    titulo: 'Costos y rendimiento',
    descripcion: 'Cuánto cuesta cada examen, cuánto rinde un reactivo y si el arancel alcanza.',
  },
  {
    id: 'insumos',
    titulo: 'Insumos y stock',
    descripcion: 'Cuándo pedir, cuánto pedir y cuánto stock de seguridad conviene tener.',
  },
  {
    id: 'soluciones',
    titulo: 'Preparación de soluciones',
    descripcion: 'Diluciones, diluciones seriadas y soluciones por masa o por concentración.',
  },
  {
    id: 'calidad',
    titulo: 'Control de calidad',
    descripcion: 'Límites del control, error total, sigma, sesgo, incertidumbre, comparación de métodos y detección de desvíos.',
  },
  {
    id: 'estadistica',
    titulo: 'Pruebas estadísticas',
    descripcion:
      'Atípicos, normalidad, tendencia, homogeneidad, comparación con el fabricante y precisión del lote, para decidir sobre una serie de resultados.',
  },
  {
    id: 'indicadores',
    titulo: 'Indicadores y mejora',
    descripcion: 'Tasas con intervalo de confianza, tiempos de respuesta, causas principales, disponibilidad de equipos y priorización de riesgos.',
  },
  {
    id: 'resultados',
    titulo: 'Resultados y parámetros calculados',
    descripcion: 'Cambio crítico, delta check, filtrado glomerular, LDL calculado, unidades y rendimiento diagnóstico, con casos de prueba para verificar tu sistema.',
  },
  {
    id: 'banco',
    titulo: 'Trabajo en el banco',
    descripcion: 'Centrífuga, curva de calibración, actividad enzimática y temperatura de almacenamiento.',
  },
] as const;

export type IdFamilia = (typeof FAMILIAS)[number]['id'];

/** Grupos de la familia «Pruebas estadísticas»: cada uno responde una pregunta distinta sobre la serie. */
export const GRUPOS_ESTADISTICA = [
  { id: 'atipicos', titulo: 'Valores atípicos', pregunta: '¿Hay un dato que no pertenece a la serie y se puede excluir?' },
  { id: 'normalidad', titulo: 'Normalidad', pregunta: '¿Son válidas la media y la DE para describir estos datos?' },
  { id: 'tendencia', titulo: 'Tendencia y aleatoriedad', pregunta: '¿La serie se está moviendo con el tiempo?' },
  { id: 'homogeneidad', titulo: 'Homogeneidad', pregunta: '¿La media y la varianza son estables entre mitades, días o corridas?' },
  { id: 'fabricante', titulo: 'Comparación con el fabricante', pregunta: '¿Mi media y mi dispersión son compatibles con lo declarado?' },
  { id: 'precision', titulo: 'Precisión y partida del lote', pregunta: '¿Cuánta imprecisión tiene el lote y alcanza para partir?' },
  { id: 'lotes', titulo: 'Comparar con el lote anterior', pregunta: '¿El lote nuevo se comporta como el anterior?' },
] as const;

export type IdGrupoEstadistica = (typeof GRUPOS_ESTADISTICA)[number]['id'];

export const CALCULADORAS = [
  {
    id: 'costo-por-determinacion',
    familia: 'costos',
    destacada: true,
    titulo: 'Costo por determinación',
    resumen: 'Reactivo, control, calibrador, insumos, personal y costo fijo: lo que cuesta cada resultado y cuánto margen deja el arancel.',
    herramientas: ['costeo-por-examen', 'control-de-presupuesto'],
  },
  {
    id: 'comprar-vs-derivar',
    familia: 'costos',
    titulo: 'Comprar vs. derivar',
    resumen: 'Compara hacer un examen en tu laboratorio con enviarlo a un laboratorio externo: costo mensual, ahorro y volumen de equilibrio.',
    herramientas: ['derivaciones-a-laboratorios-externos', 'costeo-por-examen'],
  },
  {
    id: 'rendimiento-de-reactivos',
    familia: 'costos',
    destacada: true,
    titulo: 'Rendimiento de reactivos',
    resumen: 'Cuántos resultados entrega de verdad un kit una vez descontados controles, calibraciones, repeticiones y pérdidas.',
    herramientas: ['costeo-por-examen', 'inventario-y-lotes-de-reactivos'],
  },
  {
    id: 'stock-y-punto-de-pedido',
    familia: 'insumos',
    destacada: true,
    titulo: 'Stock y punto de pedido',
    resumen: 'Con tu consumo y el plazo del proveedor: stock de seguridad, punto de pedido, cantidad a pedir y si te conviene pedir ya.',
    herramientas: ['inventario-y-lotes-de-reactivos', 'solicitudes-de-compra'],
  },
  {
    id: 'diluciones-y-soluciones',
    familia: 'soluciones',
    destacada: true,
    titulo: 'Diluciones y preparación de soluciones',
    resumen: 'C1·V1 = C2·V2, diluciones seriadas y cuánto pesar o medir para preparar una solución (molar, % p/v, % v/v, mg/mL).',
    herramientas: ['limpieza-y-desinfeccion-de-areas-y-equipos'],
  },
  {
    id: 'levey-jennings',
    familia: 'calidad',
    destacada: true,
    titulo: 'Gráfico de Levey-Jennings',
    resumen: 'Pega los resultados de tu control y obtén el gráfico con los límites de ±1, 2 y 3 DE y las violaciones de las reglas de Westgard marcadas.',
    herramientas: [],
  },
  {
    id: 'estadistica-del-control',
    familia: 'calidad',
    titulo: 'Estadística del control',
    resumen: 'Pega los resultados de un material de control y obtén la media, la DE, el CV y los límites de ±1, 2 y 3 DE.',
    herramientas: [],
  },
  {
    id: 'error-total-y-sigma',
    familia: 'calidad',
    destacada: true,
    titulo: 'Error total y sigma',
    resumen: 'Con el error total permitido, el sesgo y el CV: error total, métrica sigma y las reglas de Westgard sugeridas.',
    herramientas: ['indicadores-de-calidad'],
  },
  {
    id: 'sesgo-y-sdi',
    familia: 'calidad',
    titulo: 'Sesgo y SDI del control externo',
    resumen: 'Compara tu resultado con el valor asignado del programa: sesgo porcentual e índice de desviación estándar (SDI).',
    herramientas: [],
  },
  {
    id: 'tea-variabilidad-biologica',
    familia: 'calidad',
    titulo: 'Error total permitido por variabilidad biológica',
    resumen: 'Desde el CV intra e interindividual: especificaciones óptima, deseable y mínima de CV, sesgo y error total.',
    herramientas: ['indicadores-de-calidad'],
  },
  {
    id: 'cambio-critico-rcv',
    familia: 'resultados',
    titulo: 'Cambio crítico entre resultados (RCV)',
    resumen: 'Cuánto debe cambiar un resultado seriado para que el cambio sea real y no variación analítica y biológica (valor de referencia de cambio).',
    herramientas: [],
  },
  {
    id: 'delta-check',
    familia: 'resultados',
    titulo: 'Delta check',
    resumen: 'Compara un resultado con el anterior de la misma persona y marca si el cambio supera tu límite porcentual o absoluto.',
    herramientas: ['comunicacion-de-valores-criticos'],
  },
  {
    id: 'incertidumbre-de-medicion',
    familia: 'calidad',
    titulo: 'Incertidumbre de medición',
    resumen: 'Incertidumbre combinada y expandida de arriba hacia abajo, con tu CV a largo plazo, el sesgo y la incertidumbre del calibrador.',
    herramientas: ['autorizacion-sanitaria'],
  },
  {
    id: 'indicadores-tasa-y-sigma',
    familia: 'indicadores',
    titulo: 'Indicador de calidad: tasa, intervalo y sigma',
    resumen: 'Tasa de rechazos, hemólisis o repeticiones con su intervalo de confianza, comparada con tu meta y expresada en sigma.',
    herramientas: ['indicadores-de-calidad', 'informes-mensuales-automaticos'],
  },
  {
    id: 'tiempos-de-respuesta-tat',
    familia: 'indicadores',
    titulo: 'Tiempos de respuesta (TAT)',
    resumen: 'Pega los tiempos en minutos y obtén la mediana, el percentil 90 y el porcentaje dentro de tu meta.',
    herramientas: ['tiempos-de-respuesta-tat', 'panel-del-dia-del-laboratorio'],
  },
  {
    id: 'filtrado-glomerular-ckd-epi',
    familia: 'resultados',
    titulo: 'Filtrado glomerular CKD-EPI 2021',
    resumen: 'Filtrado glomerular con CKD-EPI 2021, comparado con cistatina C, CKD-EPI 2009, MDRD y Cockcroft-Gault, con cuándo usar cada ecuación y cuándo no aplica.',
    herramientas: ['autorizacion-sanitaria'],
  },
  {
    id: 'ldl-calculado',
    familia: 'resultados',
    titulo: 'LDL calculado: Friedewald, Martin-Hopkins y Sampson',
    resumen: 'LDL-C desde colesterol total, HDL y triglicéridos con las tres ecuaciones, comparadas entre sí y con el LDL directo, con sus límites de uso y casos de prueba para tu sistema.',
    herramientas: ['autorizacion-sanitaria'],
  },
  {
    id: 'comparador-de-ofertas',
    familia: 'costos',
    titulo: 'Comparador de ofertas de proveedores',
    resumen: 'Hasta tres ofertas para la misma producción: costo por resultado reportable, gasto mensual y anual y cuánto ahorras con la más barata.',
    herramientas: ['costeo-por-examen', 'contratos-y-comodatos', 'solicitudes-de-compra', 'evaluacion-de-proveedores'],
  },
  {
    id: 'verificacion-de-precision',
    familia: 'estadistica',
    grupo: 'precision',
    titulo: 'Verificación de precisión (5 × 5)',
    resumen: 'Pega los resultados de 5 días con 5 réplicas: repetibilidad e intralaboratorio por ANOVA, comparados con el CV declarado por el fabricante.',
    herramientas: ['autorizacion-sanitaria'],
  },
  {
    id: 'comparacion-de-metodos',
    familia: 'calidad',
    titulo: 'Comparación de métodos',
    resumen: 'Pega los pares de resultados de dos métodos: Bland-Altman, regresión de Deming y de Passing-Bablok, y el sesgo en tus niveles de decisión.',
    herramientas: ['autorizacion-sanitaria'],
  },
  {
    id: 'conversor-de-unidades',
    familia: 'resultados',
    titulo: 'Conversor de unidades',
    resumen: 'Glucosa, colesterol, triglicéridos, creatinina, urea, calcio, bilirrubina, hemoglobina y más entre unidades convencionales y SI, y HbA1c entre % y mmol/mol.',
    herramientas: [],
  },
  {
    id: 'rendimiento-diagnostico',
    familia: 'resultados',
    titulo: 'Rendimiento diagnóstico (tabla 2 × 2)',
    resumen: 'Sensibilidad, especificidad, valores predictivos y razones de verosimilitud con intervalo de confianza, y cómo cambian con la prevalencia.',
    herramientas: [],
  },
  {
    id: 'temperatura-cinetica-media',
    familia: 'banco',
    titulo: 'Temperatura cinética media (MKT)',
    resumen: 'Con el registro de temperaturas de un refrigerador o una bodega, la temperatura única que equivale a todo el período.',
    herramientas: ['registro-de-temperaturas'],
  },
  {
    id: 'centrifuga-g-rpm',
    familia: 'banco',
    titulo: 'Centrífuga: g y rpm',
    resumen: 'Convierte la velocidad en rpm a fuerza centrífuga relativa (× g) y al revés, según el radio del rotor, con las rpm para las fuerzas más usadas.',
    herramientas: ['mantencion-preventiva-y-calibraciones'],
  },
  {
    id: 'dilucion-de-hipoclorito',
    familia: 'soluciones',
    titulo: 'Dilución de hipoclorito y desinfectantes',
    resumen: 'Del porcentaje de tu producto a la concentración de uso en ppm: cuánto producto y cuánta agua por cada volumen que quieres preparar.',
    herramientas: ['limpieza-y-desinfeccion-de-areas-y-equipos'],
  },
  {
    id: 'actividad-enzimatica',
    familia: 'banco',
    titulo: 'Actividad enzimática desde ΔA/min',
    resumen: 'Actividad en U/L y µkat/L desde la velocidad de cambio de absorbancia, el coeficiente de extinción, el paso óptico y los volúmenes.',
    herramientas: [],
  },
  {
    id: 'curva-de-calibracion',
    familia: 'banco',
    titulo: 'Curva de calibración (lineal y 4PL)',
    resumen: 'Ajusta tus estándares con una recta o una curva logística de 4 parámetros, recupera cada estándar y calcula la concentración de tus muestras.',
    herramientas: [],
  },
  {
    id: 'puntaje-de-licitacion',
    familia: 'costos',
    titulo: 'Puntaje de licitación',
    resumen: 'Combina precio, puntaje técnico y otros criterios con las ponderaciones de tus bases, y obtén el ranking de ofertas con un mínimo técnico opcional.',
    herramientas: ['solicitudes-de-compra', 'evaluacion-de-proveedores', 'contratos-y-comodatos'],
  },
  {
    id: 'cusum-y-ewma',
    familia: 'calidad',
    titulo: 'CUSUM y EWMA',
    resumen: 'Gráficos de control que detectan desvíos pequeños y sostenidos del control interno que las reglas de Westgard tardan en ver.',
    herramientas: [],
  },
  {
    id: 'comparacion-de-lotes',
    familia: 'estadistica',
    grupo: 'lotes',
    titulo: 'Comparación de dos series (cambio de lote)',
    resumen: 'Prueba t de Welch y prueba F entre el lote anterior y el nuevo de un control o un reactivo: diferencia con intervalo de confianza y cambio en la dispersión.',
    herramientas: ['inventario-y-lotes-de-reactivos'],
  },
  {
    id: 'valores-atipicos',
    familia: 'estadistica',
    grupo: 'atipicos',
    titulo: 'Valores atípicos: Dixon, Grubbs, Tietjen-Moore, Tukey, Chauvenet y Hampel',
    resumen: 'Seis criterios sobre la misma serie para decidir si un dato se puede excluir: con rangos (Dixon), con la media y la DE (Grubbs, Chauvenet), para varios atípicos (Tietjen-Moore) y robustos (Tukey, Hampel).',
    herramientas: [],
  },
  {
    id: 'prueba-de-normalidad',
    familia: 'estadistica',
    grupo: 'normalidad',
    titulo: 'Normalidad: Shapiro-Wilk, Anderson-Darling, D’Agostino-Pearson y Lilliefors',
    resumen: 'Cuatro pruebas de normalidad y el gráfico Q-Q para decidir si la media y la DE describen bien tus datos.',
    herramientas: [],
  },
  {
    id: 'tendencia-y-aleatoriedad',
    familia: 'estadistica',
    grupo: 'tendencia',
    titulo: 'Tendencia y aleatoriedad: rachas, Mann-Kendall, Cox-Stuart y von Neumann',
    resumen: 'Detecta si la serie se mueve con el tiempo: rachas, Mann-Kendall, Cox-Stuart, razón de von Neumann, pendiente contra el orden y autocorrelación (Durbin-Watson).',
    herramientas: [],
  },
  {
    id: 'homogeneidad-entre-mitades',
    familia: 'estadistica',
    grupo: 'homogeneidad',
    titulo: 'Homogeneidad entre mitades: prueba F y prueba t',
    resumen: 'Compara la primera y la segunda mitad de una serie: ¿cambiaron la dispersión (prueba F) o la media (t de Student y de Welch)?',
    herramientas: [],
  },
  {
    id: 'homogeneidad-entre-corridas',
    familia: 'estadistica',
    grupo: 'homogeneidad',
    titulo: 'Homogeneidad entre días o corridas: ANOVA, Bartlett, Levene y Cochran',
    resumen: 'Con varias réplicas por día o corrida: ANOVA de un factor con la descomposición intraserial e interserial, y las pruebas de igualdad de varianzas de Bartlett, Levene, Brown-Forsythe y Cochran.',
    herramientas: [],
  },
  {
    id: 'comparacion-con-el-fabricante',
    familia: 'estadistica',
    grupo: 'fabricante',
    titulo: 'Comparación con el fabricante: media, DE y sesgo',
    resumen: 'Tu media contra el valor asignado (prueba t e intervalo de verificación), tu DE o CV contra el declarado (chi cuadrado) y el sesgo respecto del valor asignado.',
    herramientas: ['autorizacion-sanitaria'],
  },
  {
    id: 'precision-del-lote',
    familia: 'estadistica',
    grupo: 'precision',
    titulo: 'Precisión y partida de un lote de control',
    resumen: 'CV de repetibilidad, interserial e intralaboratorio por ANOVA, comparado con el CV histórico, y la sigma de partida con el error total permitido.',
    herramientas: ['inventario-y-lotes-de-reactivos'],
  },
  {
    id: 'pareto-de-causas',
    familia: 'indicadores',
    titulo: 'Diagrama de Pareto',
    resumen: 'Ordena las causas de rechazo, reclamos o no conformidades por frecuencia, con el porcentaje acumulado y las pocas causas que explican el 80 %.',
    herramientas: ['no-conformidades-y-acciones-correctivas', 'reclamos-sugerencias-y-felicitaciones', 'indicadores-de-calidad'],
  },
  {
    id: 'grafico-p-de-indicadores',
    familia: 'indicadores',
    titulo: 'Gráfico p de indicadores',
    resumen: 'Límites de control para tasas mensuales con tamaños distintos (rechazos, repeticiones, reclamos): cuándo un cambio es señal y no azar.',
    herramientas: ['indicadores-de-calidad', 'informes-mensuales-automaticos'],
  },
  {
    id: 'disponibilidad-y-oee-de-equipos',
    familia: 'indicadores',
    titulo: 'Disponibilidad y OEE de equipos',
    resumen: 'Con las horas programadas, de falla y la producción de un analizador: MTBF, MTTR, disponibilidad, rendimiento, calidad y OEE.',
    herramientas: ['estado-y-bitacora-de-equipos', 'mantencion-preventiva-y-calibraciones', 'plan-de-contingencia'],
  },
  {
    id: 'amef-npr',
    familia: 'indicadores',
    titulo: 'AMEF: número de prioridad de riesgo',
    resumen: 'Califica severidad, ocurrencia y detección de cada modo de falla, calcula el NPR y ordena qué atender primero.',
    herramientas: ['gestion-de-riesgos', 'plan-de-contingencia'],
  },
] as const;

export type IdCalculadora = (typeof CALCULADORAS)[number]['id'];

export function calculadora(id: IdCalculadora) {
  return CALCULADORAS.find((c) => c.id === id)!;
}

/** Calculadoras recomendadas en la ficha de una herramienta. */
export function calculadorasDe(idHerramienta: string) {
  return CALCULADORAS.filter((c) => (c.herramientas as readonly string[]).includes(idHerramienta));
}

/** Título y descripción para buscadores de las calculadoras que ya aparecen en Google; el resto usa los generados. */
export const SEO_CALCULADORAS: Partial<Record<IdCalculadora, { titulo: string; descripcion: string }>> = {
  'amef-npr': {
    titulo: 'AMEF: calcular el NPR (severidad × ocurrencia × detección)',
    descripcion:
      'Calcula el número de prioridad de riesgo (NPR = S × O × D) de cada modo de falla y ordena qué atender primero. Gratis, en tu navegador y con las escalas explicadas.',
  },
  'cambio-critico-rcv': {
    titulo: 'Cambio crítico (RCV): cuánto debe cambiar un resultado seriado',
    descripcion:
      'Calcula el valor de referencia de cambio (RCV) con tu CV analítico y el biológico, para saber si la diferencia entre dos resultados es real. Gratis y con la fórmula.',
  },
  'actividad-enzimatica': {
    titulo: 'Actividad enzimática desde ΔA/min: U/L y µkat/L',
    descripcion:
      'Calcula la actividad enzimática en U/L y µkat/L desde la velocidad de cambio de absorbancia, el coeficiente de extinción y los volúmenes. Gratis y con la fórmula.',
  },
  'levey-jennings': {
    titulo: 'Gráfico de Levey-Jennings online con reglas de Westgard',
    descripcion:
      'Gráfica de Levey-Jennings online: pega una columna desde Excel y obtén los límites de ±1, 2 y 3 DE con las reglas de Westgard marcadas. Gratis, en tu navegador.',
  },
  'error-total-y-sigma': {
    titulo: 'Error total y métrica sigma: calculadora con reglas de Westgard',
    descripcion:
      'Con el error total permitido, el sesgo y el CV calcula el error total, la métrica sigma y las reglas de Westgard sugeridas. Gratis y en tu navegador.',
  },
  'filtrado-glomerular-ckd-epi': {
    titulo: 'Filtrado glomerular CKD-EPI 2021: calculadora y comparación',
    descripcion:
      'Calcula el filtrado glomerular con CKD-EPI 2021 y compáralo con cistatina C, CKD-EPI 2009, MDRD y Cockcroft-Gault, con cuándo usar cada ecuación. Gratis.',
  },
  'temperatura-cinetica-media': {
    titulo: 'Temperatura cinética media (MKT): cálculo con tu registro',
    descripcion:
      'Calcula la temperatura cinética media (MKT) de un refrigerador o una bodega con tu registro de temperaturas. Gratis, en tu navegador y con la fórmula explicada.',
  },
  'tiempos-de-respuesta-tat': {
    titulo: 'Tiempos de respuesta (TAT) del laboratorio: mediana y P90',
    descripcion:
      'Calcula la mediana, el percentil 90 y el porcentaje dentro de tu meta de los tiempos de respuesta (TAT) del laboratorio. Gratis: pegas los minutos y nada sale de tu navegador.',
  },
  'centrifuga-g-rpm': {
    titulo: 'De rpm a g y de g a rpm en una centrífuga: calculadora',
    descripcion:
      'Convierte rpm a fuerza g (fuerza centrífuga relativa) y g a rpm según el radio del rotor, con las rpm de las fuerzas más usadas. Gratis y en tu navegador.',
  },
  'delta-check': {
    titulo: 'Delta check: cómo calcular el cambio entre dos resultados',
    descripcion:
      'Compara un resultado con el anterior de la misma persona y marca si el cambio supera tu límite porcentual o absoluto. Gratis; ingresa solo valores numéricos.',
  },
  'sesgo-y-sdi': {
    titulo: 'Sesgo y SDI del control externo: calculadora',
    descripcion:
      'Calcula el sesgo porcentual y el índice de desviación estándar (SDI) de tu resultado frente al valor asignado y al grupo, con cómo interpretarlos. Gratis.',
  },
  'verificacion-de-precision': {
    titulo: 'Verificación de precisión 5 × 5: calculadora',
    descripcion:
      'Pega 5 días con 5 réplicas: calcula la repetibilidad y la precisión intralaboratorio por ANOVA y compáralas con el CV del fabricante. Gratis, en tu navegador.',
  },
  'incertidumbre-de-medicion': {
    titulo: 'Incertidumbre de medición: calculadora de arriba hacia abajo',
    descripcion:
      'Calcula la incertidumbre combinada y expandida con tu CV de largo plazo, el sesgo y la incertidumbre del calibrador. Gratis y con la fórmula explicada.',
  },
  'comparacion-de-metodos': {
    titulo: 'Comparación de métodos: Bland-Altman, Passing-Bablok y Deming',
    descripcion:
      'Pega los pares de resultados de dos métodos y obtén Bland-Altman, regresión de Deming y Passing-Bablok, con el sesgo en tus niveles de decisión. Gratis.',
  },
  'comparacion-con-el-fabricante': {
    titulo: 'Verificar media y DE contra el valor del fabricante',
    descripcion:
      'Compara tu media y tu DE o CV con el valor asignado y el declarado por el fabricante (prueba t y chi cuadrado) y calcula tu sesgo. Gratis, en tu navegador.',
  },
  'tea-variabilidad-biologica': {
    titulo: 'Error total permitido desde la variabilidad biológica',
    descripcion:
      'Calcula las especificaciones óptima, deseable y mínima de CV, sesgo y error total permitido desde el CV intra e interindividual. Gratis y con la fórmula.',
  },
  'estadistica-del-control': {
    titulo: 'Media, DE y CV de un control de calidad: calculadora',
    descripcion:
      'Pega los resultados de un material de control y obtén la media, la desviación estándar, el CV y los límites de ±1, 2 y 3 DE. Gratis, en tu navegador.',
  },
  'cusum-y-ewma': {
    titulo: 'CUSUM y EWMA: gráficos de control para desvíos pequeños',
    descripcion:
      'Detecta desvíos pequeños y sostenidos del control interno que las reglas de Westgard tardan en ver, con gráficos CUSUM y EWMA. Gratis y en tu navegador.',
  },
  'ldl-calculado': {
    titulo: 'LDL calculado: Friedewald, Martin-Hopkins y Sampson',
    descripcion:
      'Calcula el LDL desde colesterol total, HDL y triglicéridos con las tres ecuaciones, comparadas entre sí, con sus límites de uso. Gratis y en tu navegador.',
  },
  'conversor-de-unidades': {
    titulo: 'Conversor de unidades de laboratorio: convencionales y SI',
    descripcion:
      'Convierte glucosa, colesterol, creatinina, urea, calcio, bilirrubina, hemoglobina y más entre unidades convencionales y SI, y HbA1c entre % y mmol/mol.',
  },
  'rendimiento-diagnostico': {
    titulo: 'Sensibilidad, especificidad y valores predictivos: tabla 2 × 2',
    descripcion:
      'Calcula sensibilidad, especificidad, valores predictivos y razones de verosimilitud con intervalo de confianza, y cómo cambian con la prevalencia. Gratis.',
  },
  'curva-de-calibracion': {
    titulo: 'Curva de calibración lineal y 4PL: calculadora',
    descripcion:
      'Ajusta tus estándares con una recta o una curva logística de 4 parámetros, recupera cada estándar y calcula la concentración de tus muestras. Gratis.',
  },
  'valores-atipicos': {
    titulo: 'Valores atípicos: Dixon, Grubbs, Tukey y otros criterios',
    descripcion:
      'Aplica seis criterios (Dixon, Grubbs, Tietjen-Moore, Tukey, Chauvenet y Hampel) a la misma serie para decidir si un dato se puede excluir. Gratis.',
  },
  'prueba-de-normalidad': {
    titulo: 'Prueba de normalidad: Shapiro-Wilk, Anderson-Darling y Q-Q',
    descripcion:
      'Cuatro pruebas de normalidad y el gráfico Q-Q para decidir si la media y la DE describen bien tus datos. Gratis y en tu navegador.',
  },
  'diluciones-y-soluciones': {
    titulo: 'Diluciones y preparación de soluciones: C1·V1 = C2·V2',
    descripcion:
      'Calcula diluciones con C1·V1 = C2·V2, diluciones seriadas y cuánto pesar o medir para una solución molar, % p/v, % v/v o mg/mL. Gratis.',
  },
  'dilucion-de-hipoclorito': {
    titulo: 'Dilución de hipoclorito en ppm: cuánto producto y agua',
    descripcion:
      'Dilución de hipoclorito y desinfectantes: del porcentaje de tu producto a ppm, con cuánto producto y cuánta agua por cada volumen a preparar. Gratis.',
  },
  'costo-por-determinacion': {
    titulo: 'Costo por determinación en el laboratorio: calculadora',
    descripcion:
      'Calcula lo que cuesta cada resultado (reactivo, control, calibrador, insumos, personal y costo fijo) y el margen que deja el arancel. Gratis.',
  },
  'stock-y-punto-de-pedido': {
    titulo: 'Stock de seguridad y punto de pedido: calculadora',
    descripcion:
      'Con tu consumo y el plazo del proveedor calcula el stock de seguridad, el punto de pedido y la cantidad a pedir. Gratis, en tu navegador.',
  },
  'pareto-de-causas': {
    titulo: 'Diagrama de Pareto de causas de rechazo y no conformidades',
    descripcion:
      'Ordena las causas de rechazo, reclamos o no conformidades por frecuencia, con porcentaje acumulado y las pocas causas que explican el 80 %. Gratis.',
  },
  'disponibilidad-y-oee-de-equipos': {
    titulo: 'Disponibilidad y OEE de equipos de laboratorio: MTBF y MTTR',
    descripcion:
      'Con las horas programadas, de falla y la producción de un analizador calcula MTBF, MTTR, disponibilidad, rendimiento, calidad y OEE. Gratis.',
  },
  'grafico-p-de-indicadores': {
    titulo: 'Gráfico p de indicadores: límites de control para tasas',
    descripcion:
      'Calcula límites de control para tasas mensuales con tamaños distintos (rechazos, repeticiones, reclamos) y ve cuándo un cambio es señal y no azar.',
  },
  'comparacion-de-lotes': {
    titulo: 'Comparar dos lotes de control o reactivo: t de Welch y F',
    descripcion:
      'Compara el lote anterior y el nuevo con la prueba t de Welch y la prueba F: diferencia con intervalo de confianza y cambio en la dispersión. Gratis.',
  },
  'indicadores-tasa-y-sigma': {
    titulo: 'Indicador de calidad: tasa con intervalo de confianza y sigma',
    descripcion:
      'Calcula la tasa de rechazos, hemólisis o repeticiones con su intervalo de confianza, compárala con tu meta y exprésala en sigma. Gratis.',
  },
  'tendencia-y-aleatoriedad': {
    titulo: 'Tendencia y aleatoriedad: rachas, Mann-Kendall y von Neumann',
    descripcion:
      'Detecta si una serie se mueve con el tiempo con rachas, Mann-Kendall, Cox-Stuart, razón de von Neumann y Durbin-Watson. Gratis y en tu navegador.',
  },
};
