export const casos = [
  {
    id: 'ana',
    titulo: 'Ana y el periodo de prueba',
    etiqueta: 'Periodo de prueba · Ley 15/2022',
    relato:
      'Ana empieza como administrativa con un contrato indefinido y un periodo de prueba de 2 meses. A las tres semanas sufre una lumbalgia y está de baja por incapacidad temporal. Durante la baja, la empresa le notifica por escrito que no ha superado el periodo de prueba y rescinde el contrato sin indemnización.',
    cuestiones: [
      '¿Es legal resolver el contrato durante el periodo de prueba mientras está de baja médica?',
      '¿Qué exige la jurisprudencia y la Ley 15/2022 para que este despido no se declare nulo?',
    ],
    solucion: [
      {
        titulo: 'Se presume discriminatorio',
        texto:
          'Tras la Ley 15/2022, de igualdad de trato y no discriminación, extinguir el contrato en periodo de prueba a quien está de baja por enfermedad se presume discriminatorio. La empresa solo se libra si prueba una causa objetiva y razonable de falta de adaptación profesional.',
      },
      {
        titulo: 'Qué tendría que acreditar la empresa',
        texto:
          'Debe fundamentar por escrito, y con datos objetivos, la falta de rendimiento anterior a la baja. Si no lo hace, los tribunales declaran el despido nulo por vulneración de derechos fundamentales.',
      },
    ],
  },
  {
    id: 'javier',
    titulo: 'Javier y las horas de más',
    etiqueta: 'Tiempo parcial · Eventos del Sur S.L.',
    relato:
      'Javier tiene un indefinido a tiempo parcial de 20 horas semanales, de lunes a viernes de 9:00 a 13:00. La empresa le exige, por su cuenta, 5 horas semanales más y se las paga aparte. No hay registro diario de jornada ni resumen mensual.',
    cuestiones: [
      '¿Puede la empresa exigir esas horas de forma unilateral?',
      '¿En qué se diferencian las horas extraordinarias de las complementarias en el tiempo parcial?',
      '¿Qué pasa si no existe registro diario de jornada?',
    ],
    solucion: [
      {
        titulo: 'No cabe la imposición unilateral',
        texto:
          'Hace falta un pacto expreso de horas complementarias, por escrito, y respetar el preaviso legal de 3 días. Sin ese pacto, la empresa no puede exigir las 5 horas.',
      },
      {
        titulo: 'Extraordinarias y complementarias',
        texto:
          'En el tiempo parcial las horas extraordinarias están prohibidas, salvo fuerza mayor. Las horas de más tienen que ir como complementarias: pactadas o voluntarias.',
      },
      {
        titulo: 'Sin registro, se presume jornada completa',
        texto:
          'No llevar el registro diario hace que el contrato se presuma a jornada completa, salvo prueba en contrario. Además es una infracción grave que puede sancionar la Inspección de Trabajo.',
      },
    ],
  },
]
