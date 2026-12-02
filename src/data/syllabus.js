export const blocks = [
  {
    id: 'b1',
    kicker: 'Bloque 1',
    titulo: 'Elementos esenciales y nulidad',
    resumen: 'Consentimiento, objeto y causa. Cuándo cae una cláusula y cuándo cae el contrato entero.',
    keywords: ['nulidad', 'vacaciones', 'dolo', 'objeto', 'causa', 'consentimiento', '1261'],
    secciones: [
      {
        titulo: 'Qué es el contrato de trabajo',
        texto:
          'Es el acuerdo por el que una persona se obliga a prestar servicios de forma voluntaria, por cuenta de la empresa y bajo su dirección, a cambio de un salario.',
      },
      {
        titulo: 'Los tres elementos',
        texto: 'Sin consentimiento, objeto y causa no hay contrato válido (art. 1261 del Código Civil y Estatuto de los Trabajadores).',
        puntos: [
          'Consentimiento: acuerdo libre. Lo vician el dolo (engaño), la violencia o intimidación (amenazas) y el error.',
          'Objeto: las tareas contratadas. Tiene que ser lícito, posible y determinado. Vender alcohol a menores en un instituto hace nulo el contrato.',
          'Causa: cambiar trabajo por salario. Pactar como único pago una comida diaria anula el contrato por falta de causa salarial lícita.',
          'Un menor de 15 años no puede prestar consentimiento legal: el contrato es nulo de pleno derecho.',
        ],
      },
      {
        titulo: 'Nulidad parcial y nulidad total',
        aviso: {
          tono: 'clave',
          texto: 'Si la cláusula ilegal se puede sustituir por la ley, el contrato vive. Si el vicio no tiene arreglo, el contrato entero es nulo.',
        },
        puntos: [
          'Parcial: pactar 15 o 20 días naturales de vacaciones. La cláusula se tiene por no puesta y entran los 30 días naturales del ET. El resto del contrato sigue.',
          'Total: menor de 16 años sin representación legal, u objeto ilícito. No hay modo de sanar el contrato.',
        ],
      },
    ],
  },
  {
    id: 'b2',
    kicker: 'Bloque 2',
    titulo: 'Capacidad para contratar',
    resumen: 'Edad, autorización de padres, prohibiciones del menor y permiso de trabajo.',
    keywords: ['menor', '17', 'dimisión', 'nocturno', 'UE', 'extranjero', 'emancipado', 'espectáculos'],
    secciones: [
      {
        titulo: 'Quién puede ser contratado',
        puntos: [
          'Mayores de 18 años.',
          'Quien tiene entre 16 y 18 y está emancipado, por concesión de los padres o judicial.',
          'Quien tiene entre 16 y 18 con autorización de padres o tutores.',
          'Quien vive de forma independiente con consentimiento expreso o tácito de sus progenitores.',
        ],
      },
      {
        titulo: 'La autorización solo abre la puerta',
        aviso: {
          tono: 'clave',
          texto: 'El permiso de padres o tutores se exige únicamente para firmar. Después, el menor cobra, pide vacaciones, firma nóminas y puede dimitir solo. La empresa no puede exigir una segunda firma para la baja.',
        },
        texto: 'Base: artículo 7.b del Estatuto de los Trabajadores.',
      },
      {
        titulo: 'Lo que un menor de 18 no puede hacer',
        puntos: [
          'Trabajo nocturno entre las 22:00 y las 6:00.',
          'Horas extraordinarias.',
          'Trabajos peligrosos, penosos o insalubres.',
        ],
      },
      {
        titulo: 'La excepción de los espectáculos',
        texto:
          'Una persona menor de 16 años puede participar en espectáculos públicos con autorización escrita de la Autoridad Laboral, y siempre que no perjudique su salud ni su formación.',
      },
      {
        titulo: 'Nacionalidad',
        puntos: [
          'Ciudadanía de la UE: libre circulación e igualdad de condiciones con la población nacional.',
          'Personas extracomunitarias: autorización administrativa previa de residencia y trabajo, tramitada por la empresa.',
        ],
      },
      {
        titulo: 'Capacidad de la empresa',
        texto:
          'La persona física empleadora tiene que ser mayor de edad y con plena capacidad de obrar. Una S.L. o una S.A. actúa por medio de su representante legal.',
      },
    ],
  },
  {
    id: 'b3',
    kicker: 'Bloque 3',
    titulo: 'Forma del contrato y RD 723/2026',
    resumen: 'Cuándo basta la palabra, cuándo hace falta papel y qué hay que entregar antes del primer día.',
    keywords: ['verbal', 'escrito', '723', 'copia básica', 'SEPE', '4 semanas', 'bonificación'],
    secciones: [
      {
        titulo: 'Regla general',
        texto: 'El contrato puede hacerse por escrito o de palabra. La palabra es la excepción, no la norma.',
      },
      {
        titulo: 'Solo dos contratos caben de palabra',
        puntos: [
          'Indefinido ordinario a jornada completa, sin bonificación de cuotas.',
          'Temporal por circunstancias de la producción, a jornada completa, de duración inferior a 4 semanas.',
        ],
        aviso: {
          tono: 'alerta',
          texto: 'Tiempo parcial, formativos, fijo-discontinuo, relevo y cualquier temporal de 4 semanas o más van por escrito sí o sí.',
        },
      },
      {
        titulo: 'Información antes de empezar',
        aviso: {
          tono: 'clave',
          texto: 'Aunque el contrato sea verbal, el RD 723/2026 obliga a entregar por escrito las condiciones esenciales antes del primer día de trabajo.',
        },
        puntos: [
          'Entra el desglose salarial, la jornada, los turnos y los criterios de los algoritmos.',
          'No vale esperar 30 días, ni esperar a que la persona lo pida, ni dejarlo para el final de la prueba.',
        ],
      },
      {
        titulo: 'Copia básica',
        texto:
          'De todo contrato escrito se entrega copia básica a la representación legal de las personas trabajadoras en el plazo de 10 días, y después se comunica al SEPE.',
      },
    ],
  },
  {
    id: 'b4',
    kicker: 'Bloque 4',
    titulo: 'Periodo de prueba',
    resumen: 'Duraciones máximas, pacto escrito y el límite de la baja médica.',
    keywords: ['prueba', '2 meses', '3 meses', '6 meses', '15/2022', 'baja', 'Ana', 'escrito'],
    secciones: [
      {
        titulo: 'Un pacto, no una obligación',
        texto:
          'El artículo 14 ET lo deja en manos de las partes. Si se pacta, tiene que constar por escrito y con la duración exacta. Durante ese tiempo hay los mismos derechos que el resto de la plantilla, salario incluido.',
        puntos: [
          'Cualquiera de las dos partes puede resolver sin preaviso, sin causa y sin indemnización. Se paga el finiquito de los días trabajados.',
          'Es nulo repetir la prueba si la persona ya hizo las mismas funciones en la empresa, bajo cualquier modalidad.',
        ],
      },
      {
        titulo: 'Máximos si el convenio no dice otra cosa',
        tabla: {
          columnas: ['Supuesto', 'Máximo'],
          filas: [
            ['Técnicos titulados', '6 meses'],
            ['Técnicos no titulados, empresa de 25 o más', '2 meses'],
            ['Técnicos no titulados, empresa de menos de 25', '3 meses'],
            ['Práctica profesional', '1 mes'],
            ['Temporal de duración no superior a 6 meses', '1 mes'],
            ['Formación en alternancia', 'Prohibido'],
          ],
        },
      },
      {
        titulo: 'Baja médica durante la prueba',
        aviso: {
          tono: 'alerta',
          texto: 'Desde la Ley 15/2022, despedir en periodo de prueba a quien está de baja por enfermedad, sin una causa objetiva acreditada, puede declararse nulo por discriminación.',
        },
        texto:
          'La empresa tendría que demostrar por escrito, con datos anteriores a la baja, la falta de adaptación o de rendimiento. Si no lo hace, el cese vulnera derechos fundamentales. Es el caso de Ana.',
      },
    ],
  },
  {
    id: 'b5',
    kicker: 'Bloque 5',
    titulo: 'Condición de fijo y concatenación',
    resumen: 'Las tres puertas por las que un temporal pasa a indefinido. La que más cae en el examen es la de los 18 meses.',
    keywords: ['18', '24', 'concatenación', 'fijo', 'fraude', 'alta', 'ETT', '15.5'],
    secciones: [
      {
        titulo: 'Tres caminos hacia el indefinido',
        puntos: [
          'No dar de alta en la Seguridad Social y dejar pasar un plazo igual al del periodo de prueba que se podía haber pactado.',
          'Usar un temporal en fraude de ley: sin causa real, o para una necesidad permanente. Por ejemplo, una sustitución sin persona sustituida, o cubrir vacaciones con un contrato que no sirve para eso.',
          'Encadenar contratos por circunstancias de la producción por encima del límite legal.',
        ],
      },
      {
        titulo: 'La regla de los 18 en 24',
        aviso: {
          tono: 'clave',
          texto: 'Más de 18 meses, seguidos o cortados, dentro de un periodo de 24, con dos o más contratos por circunstancias de la producción, convierten a la persona en fija.',
        },
        puntos: [
          'Da igual el puesto: el mismo o otro, en la misma empresa o en el grupo.',
          'Cuentan los contratos hechos a través de una ETT.',
          '19 meses dentro de 22 meses ya superan el umbral. No se evita cambiando de sección.',
          'El marco general del art. 15 es que lo normal es el indefinido y el temporal tiene que justificarse.',
        ],
      },
    ],
  },
  {
    id: 'b6',
    kicker: 'Bloque 6',
    titulo: 'Modalidades de contratación',
    resumen: 'Fijo-discontinuo, formativos, temporales de producción, sustitución y relevo.',
    keywords: ['fijo-discontinuo', 'alternancia', '65', '85', 'relevo', 'sustitución', '90 días', 'FFEOE', 'práctica'],
    secciones: [
      {
        titulo: 'Fijo-discontinuo',
        texto:
          'Indefinido para trabajos que se interrumpen pero vuelven: campañas agrícolas, turismo de temporada, hostelería de temporada alta, o contratas previsibles de la actividad ordinaria (limpieza o comedor de un instituto durante el curso). También sirve para la cesión por ETT.',
        puntos: [
          'La antigüedad cuenta todo el tiempo de la relación, trabajado o no.',
          'Hay derecho a ser llamado según la bolsa, y preferencia para formarse.',
        ],
      },
      {
        titulo: 'Formativos, uno al lado del otro',
        tabla: {
          columnas: ['', 'Alternancia', 'Práctica profesional'],
          filas: [
            ['Para qué', 'Trabajar y estudiar a la vez (FP, universidad, catálogo SNE)', 'Practicar un título ya obtenido'],
            ['Quién', 'Sin titulación previa. Menor de 30 años en certificados de nivel 1 y 2. Sin más de 6 meses en ese puesto en la empresa', 'Título universitario, FP, máster o certificado. Dentro de los 3 años (5 con discapacidad)'],
            ['Duración', 'De 3 meses a 2 años', 'De 6 meses a 1 año'],
            ['Tiempo de trabajo', 'Año 1: máximo 65% (formación mínima 35%). Año 2: máximo 85% (formación mínima 15%)', 'La jornada pactada, con formación en digitalización e innovación'],
            ['Prohibido', 'Nocturno, turnos y horas extra', 'Horas extra, salvo fuerza mayor'],
            ['Periodo de prueba', 'Prohibido', 'Máximo 1 mes'],
            ['Salario', 'Proporcional al trabajo efectivo. Mínimo 65% y luego 85% del SMI o convenio', 'El del convenio; nunca por debajo del de alternancia ni del SMI'],
            ['Indemnización final', 'Ninguna', 'Ninguna'],
          ],
        },
        aviso: {
          tono: 'clave',
          texto: 'La Formación en Empresa de la FP (FFEOE) no es un contrato de trabajo. Es un convenio de colaboración entre el centro y la empresa para evaluar resultados de aprendizaje.',
        },
      },
      {
        titulo: 'Temporales que aún existen',
        puntos: [
          'Circunstancias de la producción imprevisibles: picos de demanda, oscilaciones o vacaciones de plantilla. Máximo 6 meses, ampliable a 1 año por convenio sectorial. Indemnización de 12 días por año.',
          'Circunstancias previsibles: Navidad, rebajas, Black Friday. Máximo 90 días no continuados por año natural en la empresa.',
          'Sustitución: reserva de puesto (baja, nacimiento y cuidado), completar una reducción de jornada por conciliación, o un proceso de selección de 3 meses como máximo. Sin indemnización al extinguirse.',
        ],
      },
      {
        titulo: 'Contrato de relevo',
        texto: 'Cubre a quien pasa a jubilación parcial y reduce su jornada entre el 25% y el 75%.',
        puntos: [
          'Jubilación parcial anticipada: el relevo es obligatorio, indefinido y a jornada completa.',
          'Jubilación parcial a la edad ordinaria: el relevo es voluntario. Puede ser indefinido o temporal, con un mínimo de 1 año.',
        ],
      },
    ],
  },
  {
    id: 'b7',
    kicker: 'Bloque 7',
    titulo: 'Tiempo parcial y teletrabajo',
    resumen: 'Horas complementarias, cotización equiparada y la Ley 10/2021.',
    keywords: ['complementarias', 'parcial', 'teletrabajo', '30%', 'registro', 'jornada', '10/2021', 'cotización'],
    secciones: [
      {
        titulo: 'Tiempo parcial',
        texto: 'La jornada es inferior a la de una persona comparable a tiempo completo. El contrato va por escrito.',
        puntos: [
          'Horas extraordinarias: prohibidas, salvo fuerza mayor.',
          'Horas complementarias: las de más. Pueden ser pactadas (entre el 30% y el 60% de la jornada ordinaria) o voluntarias. Hace falta pacto escrito y un preaviso de 3 días. La empresa no puede imponerlas por su cuenta.',
          'Cotización: para desempleo y jubilación, un día en alta cuenta como un día completo.',
          'Sin registro diario de jornada, se presume que el contrato es a jornada completa, salvo prueba en contrario, y hay infracción grave.',
        ],
      },
      {
        titulo: 'Teletrabajo',
        texto: 'La Ley 10/2021 lo sitúa en el 30% o más de la jornada, medido en un periodo de 3 meses.',
        puntos: [
          'Voluntario y reversible para las dos partes.',
          'Prohibido para menores de 18 años.',
          'En los contratos formativos, presencia física mínima del 50%.',
        ],
      },
    ],
  },
]
