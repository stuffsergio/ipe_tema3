export const questions = [
  {
    id: 'cap-dimision',
    modulo: 'Capacidad',
    destacada: true,
    pregunta:
      'Un joven de 17 años firmó su contrato tras aportar la autorización escrita de sus padres. A los tres meses quiere dimitir para estudiar, y la empresa exige que la carta la firmen también sus progenitores. ¿Es legal esa exigencia?',
    opciones: [
      'Sí, porque al ser menor necesita la firma de sus padres para cualquier acto jurídico hasta los 18 años.',
      'No, porque la autorización de los representantes legales solo se exige al inicio; una vez firmado, el menor puede realizar los actos derivados del contrato, incluida la dimisión.',
      'Sí, salvo que el menor demuestre que está emancipado por concesión judicial.',
      'No, pero hace falta autorización previa de la Autoridad Laboral para dejar el puesto sin sanción.',
    ],
    correcta: 1,
    explicacion:
      'El consentimiento de padres o tutores (art. 7.b ET) se presta solo para celebrar el contrato. Después, el menor ejercita por sí mismo los derechos derivados: nóminas, vacaciones, cobro del salario y también la dimisión.',
  },
  {
    id: 'for-ffeoe',
    modulo: 'Contratos formativos',
    destacada: true,
    pregunta:
      '¿Qué naturaleza jurídica tiene hoy la Formación en Empresa (FFEOE / prácticas formativas) del alumnado de Formación Profesional?',
    opciones: [
      'Es un contrato de trabajo formativo en alternancia, retribuido en proporción al tiempo de trabajo efectivo.',
      'Es una relación laboral especial del Estatuto de los Trabajadores, sin periodo de prueba.',
      'No es un contrato de trabajo, sino un convenio de colaboración entre el centro y la empresa para ejecutar resultados de aprendizaje evaluables.',
      'Es un contrato mercantil de prestación de servicios entre el estudiante y la empresa.',
    ],
    correcta: 2,
    explicacion:
      'La formación en empresa dentro de la FP no es relación laboral. Se articula mediante un convenio de colaboración institucional en el que se ejecutan resultados de aprendizaje.',
  },
  {
    id: 'for-anio1',
    modulo: 'Contratos formativos',
    destacada: true,
    pregunta:
      'En un contrato de formación en alternancia, ¿cuáles son los límites de trabajo efectivo y las prohibiciones durante el primer año?',
    opciones: [
      'Trabajo efectivo máximo del 75%, con periodo de prueba de 1 mes y horas extra por fuerza mayor.',
      'Trabajo efectivo máximo del 65% (formación mínima del 35%), y prohibición de periodo de prueba, trabajo nocturno, trabajo a turnos y horas extraordinarias.',
      'Trabajo efectivo máximo del 85% (formación mínima del 15%), y turnos si lo autoriza el tutor del centro.',
      'Jornada libre si hay 10 horas semanales de formación teórica, sin límite de nocturnidad.',
    ],
    correcta: 1,
    explicacion:
      'El art. 11 ET prohíbe en la alternancia el periodo de prueba, el trabajo nocturno, los turnos y las horas extra. El primer año el trabajo efectivo no puede pasar del 65% y la formación ocupa como mínimo el 35%. El 85% corresponde al segundo año.',
  },
  {
    id: 'con-19meses',
    modulo: 'Concatenación',
    destacada: true,
    pregunta:
      'Una persona acumula tres contratos temporales por circunstancias de la producción que suman 19 meses dentro de un periodo de 22 meses. ¿Qué consecuencia se deriva?',
    opciones: [
      'La empresa debe indemnizar con 20 días por año al terminar el último contrato.',
      'El contrato se suspende y la empresa tiene que ofrecer uno de sustitución.',
      'Adquiere la condición de fija por la regla de concatenación de contratos temporales.',
      'No ocurre nada si cada contrato era de un puesto y una sección distintos.',
    ],
    correcta: 2,
    explicacion:
      'El art. 15.5 ET convierte en fija a quien supera 18 meses en un marco de 24 con contratos por circunstancias de la producción. Da igual que el puesto o la sección cambien: cuenta el tiempo en la misma empresa o grupo.',
  },
  {
    id: 'ele-vacaciones',
    modulo: 'Elementos',
    destacada: false,
    pregunta:
      'El contrato incluye una cláusula por la que la persona renuncia a los asuntos propios y acepta 15 días naturales de vacaciones al año. ¿Qué invalidez presenta?',
    opciones: [
      'Nulidad total, porque el consentimiento está viciado.',
      'Anulabilidad, impugnable en un máximo de 30 días.',
      'Nulidad parcial: el contrato sigue y la cláusula se sustituye por los 30 días naturales legales.',
      'Plena validez, porque prevalece lo pactado por las partes.',
    ],
    correcta: 2,
    explicacion:
      'La cláusula que baja de un mínimo legal no anula todo el contrato. Se tiene por no puesta y entra el mínimo del ET: 30 días naturales de vacaciones.',
  },
  {
    id: 'for-verbal',
    modulo: 'Forma',
    destacada: false,
    pregunta: '¿En cuál de estos casos es legalmente admisible celebrar el contrato de palabra?',
    opciones: [
      'Tiempo parcial de 15 horas semanales.',
      'Temporal por circunstancias de la producción, a jornada completa, durante 3 semanas.',
      'Contrato para la obtención de la práctica profesional de 2 meses.',
      'Fijo-discontinuo de la campaña de recogida de fruta.',
    ],
    correcta: 1,
    explicacion:
      'El art. 8.2 ET solo admite la forma verbal en el indefinido ordinario a jornada completa (sin bonificación) y en el de circunstancias de la producción a jornada completa de duración inferior a 4 semanas. El resto debe constar por escrito.',
  },
  {
    id: 'for-rd723',
    modulo: 'Forma',
    destacada: false,
    pregunta:
      'Según el Real Decreto 723/2026, ¿cuándo debe entregar la empresa la información escrita sobre las condiciones esenciales de trabajo?',
    opciones: [
      'En los 30 días siguientes a la incorporación.',
      'Solo si la persona trabajadora lo pide formalmente por escrito.',
      'Antes del primer día de trabajo, sea el contrato escrito o verbal.',
      'Al terminar el periodo de prueba.',
    ],
    correcta: 2,
    explicacion:
      'El RD 723/2026 obliga a entregar por escrito las condiciones esenciales (salario, jornada, turnos, criterios de algoritmos) antes de empezar el primer día, aunque el contrato pudiera hacerse de palabra.',
  },
  {
    id: 'per-15',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta:
      'Una empresa de 15 personas contrata a un administrativo sin titulación con indefinido ordinario. El convenio no dice nada del periodo de prueba. ¿Cuál es el máximo legal?',
    opciones: [
      '6 meses.',
      '1 mes.',
      '3 meses, porque la empresa tiene menos de 25 personas trabajadoras.',
      '2 meses.',
    ],
    correcta: 2,
    explicacion:
      'En defecto de convenio, el técnico no titulado tiene un máximo de 2 meses si la empresa tiene 25 o más personas, y de 3 meses si tiene menos de 25. Aquí hay 15, así que el tope es 3 meses. Los 6 meses son para técnicos titulados.',
  },
  {
    id: 'mod-relevo',
    modulo: 'Modalidades',
    destacada: false,
    pregunta:
      '¿Qué contrato corresponde para cubrir la vacante de quien se acoge a la jubilación parcial anticipada?',
    opciones: [
      'Temporal por circunstancias de la producción previsibles.',
      'Contrato de relevo, que en este caso es obligatorio, indefinido y a jornada completa.',
      'Fijo-discontinuo a tiempo parcial.',
      'Contrato de sustitución por reserva de puesto.',
    ],
    correcta: 1,
    explicacion:
      'En la jubilación parcial anticipada el relevo es obligatorio, indefinido y a jornada completa. En la jubilación parcial a la edad ordinaria el relevo es voluntario y puede ser temporal.',
  },
  {
    id: 'tp-cotizacion',
    modulo: 'Tiempo parcial',
    destacada: false,
    pregunta:
      'A efectos de los días cotizados para desempleo y jubilación, ¿cómo cuenta el tiempo en alta de un contrato a tiempo parcial?',
    opciones: [
      'Solo las horas trabajadas, divididas entre 8.',
      'Cada día de alta vale medio día si la jornada es del 50%.',
      'Se equipara a la jornada completa: cada día de alta es un día cotizado.',
      'Depende de si se hacen horas complementarias voluntarias.',
    ],
    correcta: 2,
    explicacion:
      'Para la carencia de desempleo y jubilación, un día en alta a tiempo parcial equivale a un día completo de cotización.',
  },
  {
    id: 'ele-tres',
    modulo: 'Elementos',
    destacada: false,
    pregunta: '¿Cuáles son los tres elementos esenciales para que el contrato de trabajo sea válido?',
    opciones: [
      'Consentimiento, objeto y causa.',
      'Forma escrita, salario y alta en la Seguridad Social.',
      'Periodo de prueba, jornada y convenio aplicable.',
      'Capacidad, nacionalidad y representación sindical.',
    ],
    correcta: 0,
    explicacion:
      'Como en el art. 1261 del Código Civil, el contrato necesita consentimiento, objeto y causa. La forma escrita no es esencial en todos los casos, y el alta o el periodo de prueba no son elementos de validez del contrato.',
  },
  {
    id: 'ele-15',
    modulo: 'Elementos',
    destacada: false,
    pregunta: '¿Qué ocurre si firma un contrato de trabajo una persona de 15 años?',
    opciones: [
      'Es anulable si los padres no lo ratifican en 30 días.',
      'Es válido si el objeto es lícito y hay salario.',
      'Es nulo de pleno derecho por falta de consentimiento legal.',
      'Vale como contrato formativo en alternancia.',
    ],
    correcta: 2,
    explicacion:
      'El contrato firmado por un menor de 15 años es nulo de pleno derecho: no hay consentimiento legalmente válido. La excepción de espectáculos públicos es otra figura y exige autorización de la Autoridad Laboral.',
  },
  {
    id: 'ele-objeto',
    modulo: 'Elementos',
    destacada: false,
    pregunta:
      'Se contrata a una persona comercial para vender bebidas alcohólicas a menores en institutos. ¿Cómo afecta eso al contrato?',
    opciones: [
      'Nulidad parcial: se mantiene el contrato y se cambia el producto.',
      'El contrato es nulo porque el objeto es ilícito.',
      'Es válido si el comercial es mayor de edad.',
      'Solo es una falta disciplinaria de la persona trabajadora.',
    ],
    correcta: 1,
    explicacion:
      'El objeto —la prestación laboral— tiene que ser lícito, posible y determinado. Una actividad ilícita, como vender alcohol a menores, provoca la nulidad del contrato.',
  },
  {
    id: 'ele-causa',
    modulo: 'Elementos',
    destacada: false,
    pregunta: 'El único pago pactado es una comida diaria, sin salario. ¿Qué elemento falla?',
    opciones: [
      'La forma, porque un salario en especie exige contrato verbal.',
      'La causa: no hay una cesión remunerada del trabajo a cambio de salario lícito.',
      'El consentimiento, porque comer en la empresa vicia la voluntad.',
      'Ninguno: el salario en especie puede ser la retribución íntegra.',
    ],
    correcta: 1,
    explicacion:
      'La causa del contrato es la cesión remunerada del fruto del trabajo a cambio de salario. Fijar como única retribución una comida diaria deja el contrato sin causa salarial lícita.',
  },
  {
    id: 'ele-total',
    modulo: 'Elementos',
    destacada: false,
    pregunta: '¿Cuál de estas situaciones produce nulidad total, y no solo nulidad parcial?',
    opciones: [
      'Pactar 20 días naturales de vacaciones.',
      'Renunciar en el contrato a unos días de asuntos propios.',
      'Contratar a un menor de 16 años sin representación legal, o pactar un objeto ilícito.',
      'No indicar el convenio colectivo aplicable.',
    ],
    correcta: 2,
    explicacion:
      'La nulidad parcial se reserva a la cláusula ilegal, que se sustituye por el mínimo legal y el contrato sigue. La nulidad total aparece cuando el vicio no se puede sanar: menor de 16 sin representación legal, u objeto ilícito.',
  },
  {
    id: 'cap-noche',
    modulo: 'Capacidad',
    destacada: false,
    pregunta: '¿Cuándo tiene prohibido trabajar de noche una persona menor de 18 años?',
    opciones: [
      'Entre las 22:00 y las 6:00.',
      'Entre las 00:00 y las 6:00.',
      'Entre las 20:00 y las 8:00.',
      'Solo los domingos y festivos a partir de las 22:00.',
    ],
    correcta: 0,
    explicacion:
      'A los menores de 18 años les está prohibido el trabajo nocturno entre las 22:00 y las 6:00, además de las horas extraordinarias y los trabajos peligrosos, penosos o insalubres.',
  },
  {
    id: 'cap-extra',
    modulo: 'Capacidad',
    destacada: false,
    pregunta: 'Una persona de 17 años, con contrato ya autorizado por sus padres, ¿puede hacer horas extraordinarias?',
    opciones: [
      'Sí, con el mismo límite que una persona adulta.',
      'Sí, si son por fuerza mayor.',
      'No: las horas extraordinarias están prohibidas a los menores de 18 años.',
      'Sí, pero solo con un nuevo permiso de los padres para cada hora.',
    ],
    correcta: 2,
    explicacion:
      'La prohibición de horas extra a los menores de 18 es expresa. La autorización parental no la levanta: esa autorización sirvió para celebrar el contrato, no para saltarse las prohibiciones de protección.',
  },
  {
    id: 'cap-show',
    modulo: 'Capacidad',
    destacada: false,
    pregunta: '¿En qué condición puede trabajar una persona menor de 16 años en un espectáculo público?',
    opciones: [
      'Con el permiso verbal del padre, la madre o el tutor.',
      'Con autorización escrita de la Autoridad Laboral, y sin perjuicio para su salud o su formación.',
      'Siempre que el espectáculo sea en horario diurno y cobre el SMI.',
      'No existe ninguna excepción: por debajo de 16 años el trabajo está prohibido en todo caso.',
    ],
    correcta: 1,
    explicacion:
      'La excepción de espectáculos públicos exige autorización escrita de la Autoridad Laboral y que la participación no perjudique la salud ni la formación del menor.',
  },
  {
    id: 'cap-ue',
    modulo: 'Capacidad',
    destacada: false,
    pregunta: '¿Qué régimen de contratación tienen en España las personas ciudadanas de la Unión Europea?',
    opciones: [
      'Necesitan permiso de trabajo tramitado por la empresa, igual que cualquier persona extranjera.',
      'Solo pueden ser contratadas en sectores con escasez de mano de obra.',
      'Se aplican la libre circulación y las mismas condiciones de contratación que a las personas nacionales.',
      'Pueden trabajar, pero únicamente con contrato formativo.',
    ],
    correcta: 2,
    explicacion:
      'Quien tiene la ciudadanía de la UE se beneficia de la libre circulación de trabajadores y puede ser contratado en España en igualdad con la población nacional.',
  },
  {
    id: 'cap-extra-ue',
    modulo: 'Capacidad',
    destacada: false,
    pregunta: 'Para contratar a una persona extracomunitaria, ¿qué se exige antes?',
    opciones: [
      'Solo el empadronamiento en el municipio del centro de trabajo.',
      'La autorización administrativa de residencia y trabajo, tramitada por la empresa.',
      'Un contrato indefinido a jornada completa, que sustituye al permiso.',
      'La autorización de los padres si la persona tiene menos de 30 años.',
    ],
    correcta: 1,
    explicacion:
      'Fuera de la libre circulación de la UE, hace falta la autorización administrativa previa de residencia y trabajo (permiso de trabajo), que tramita el empresario.',
  },
  {
    id: 'cap-nomina',
    modulo: 'Capacidad',
    destacada: false,
    pregunta:
      'Una persona de 16 años firmó con autorización de sus tutores. A final de mes, ¿quién puede firmar el recibo de salario y pedir las vacaciones?',
    opciones: [
      'Solo los tutores, hasta que cumpla 18 años.',
      'Ella misma: con el contrato ya celebrado puede ejercitar los derechos que nacen de él.',
      'La Autoridad Laboral, porque el menor no tiene capacidad de obrar.',
      'Cualquiera de los dos, pero la vacación exige siempre firma doble.',
    ],
    correcta: 1,
    explicacion:
      'La autorización inicial agota su función en la celebración. Después el menor cobra, firma nóminas, solicita vacaciones y puede extinguir el contrato por sí mismo.',
  },
  {
    id: 'cap-empresa',
    modulo: 'Capacidad',
    destacada: false,
    pregunta: '¿Quién puede actuar como empresario en el contrato de trabajo?',
    opciones: [
      'Cualquier persona física, aunque sea menor de edad, si tiene un negocio familiar.',
      'Una persona física mayor de edad con plena capacidad de obrar, o una persona jurídica a través de su representante legal.',
      'Solo sociedades mercantiles inscritas; la persona física no puede ser empleadora.',
      'Cualquier persona jurídica, aunque quien firme no tenga poder de representación.',
    ],
    correcta: 1,
    explicacion:
      'El empresario persona física debe ser mayor de edad y tener plena capacidad de obrar. Si es una sociedad (S.L. o S.A.), contrata mediante su representante legal.',
  },
  {
    id: 'frm-copia',
    modulo: 'Forma',
    destacada: false,
    pregunta: '¿Qué plazo hay para entregar la copia básica del contrato escrito a la representación legal de las personas trabajadoras?',
    opciones: [
      '24 horas.',
      '10 días, y después hay que notificarla al SEPE.',
      '30 días desde el alta en la Seguridad Social.',
      'Antes del primer día de trabajo, junto con la información del RD 723/2026.',
    ],
    correcta: 1,
    explicacion:
      'La copia básica de los contratos escritos se entrega a la representación legal en 10 días y, además, se comunica al Servicio Público de Empleo. Eso es distinto de la información esencial a la propia persona trabajadora, que va antes del primer día.',
  },
  {
    id: 'frm-indefinido',
    modulo: 'Forma',
    destacada: false,
    pregunta: '¿Cuándo puede ser verbal un contrato indefinido ordinario?',
    opciones: [
      'Cuando es a jornada completa y no lleva bonificación de cuotas.',
      'Cuando es a tiempo parcial de más de 30 horas.',
      'Cuando la empresa tiene menos de 25 personas en plantilla.',
      'Siempre: el indefinido nunca exige forma escrita.',
    ],
    correcta: 0,
    explicacion:
      'La vía verbal del indefinido ordinario se limita a la jornada completa y a la ausencia de bonificación de cuotas. Si hay bonificación, tiempo parcial u otra modalidad, el contrato se documenta por escrito.',
  },
  {
    id: 'frm-parcial-escrito',
    modulo: 'Forma',
    destacada: false,
    pregunta: 'Un temporal por circunstancias de la producción dura 6 semanas a jornada completa. ¿Qué forma exige?',
    opciones: [
      'Puede ser verbal, porque no llega a dos meses.',
      'Puede ser verbal si no se pacta periodo de prueba.',
      'Debe constar por escrito: la vía verbal de este contrato solo cubre una duración inferior a 4 semanas.',
      'Basta con el alta en la Seguridad Social.',
    ],
    correcta: 2,
    explicacion:
      'Por debajo de 4 semanas y a jornada completa, el contrato por circunstancias de la producción puede ser verbal. Seis semanas superan ese límite, así que la forma escrita es obligatoria.',
  },
  {
    id: 'per-titulado',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta: 'Si el convenio calla, ¿cuál es la duración máxima del periodo de prueba de un técnico titulado?',
    opciones: ['6 meses.', '3 meses.', '2 meses.', '1 mes.'],
    correcta: 0,
    explicacion:
      'El art. 14 ET fija, en defecto de convenio, 6 meses para técnicos titulados. Los 2 o 3 meses son el escalón de los no titulados, según el tamaño de la empresa.',
  },
  {
    id: 'per-no-titulado-grande',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta:
      'Técnico no titulado, empresa de 40 personas, convenio en silencio. ¿Cuál es el máximo del periodo de prueba?',
    opciones: ['6 meses.', '3 meses.', '2 meses.', '1 mes.'],
    correcta: 2,
    explicacion:
      'A partir de 25 personas trabajadoras, el técnico no titulado tiene un máximo de 2 meses. Los 3 meses solo operan en empresas de menos de 25.',
  },
  {
    id: 'per-practica',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta: '¿Cuál es el periodo de prueba máximo en el contrato para la obtención de la práctica profesional?',
    opciones: [
      'No puede pactarse periodo de prueba.',
      '1 mes.',
      '2 meses.',
      '6 meses, por tratarse de personas tituladas.',
    ],
    correcta: 1,
    explicacion:
      'En el contrato de práctica profesional el periodo de prueba no puede exceder de 1 mes. Quien no puede tener periodo de prueba es el contrato de formación en alternancia.',
  },
  {
    id: 'per-corto',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta: 'Un contrato temporal dura 5 meses. En defecto de convenio, ¿cuánto puede durar como máximo su periodo de prueba?',
    opciones: ['15 días.', '1 mes.', '2 meses.', 'La misma duración que el contrato.'],
    correcta: 1,
    explicacion:
      'En los contratos temporales de duración no superior a 6 meses, el periodo de prueba máximo es de 1 mes, salvo que el convenio disponga otra cosa.',
  },
  {
    id: 'per-escrito',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta: '¿Cómo tiene que pactarse el periodo de prueba para que exista?',
    opciones: [
      'Es obligatorio en todo indefinido y se presume de 2 meses aunque nadie lo pacte.',
      'Es un pacto voluntario y, si se acuerda, debe constar por escrito con su duración exacta.',
      'Basta un acuerdo verbal el primer día, reflejado luego en la nómina.',
      'Lo fija de oficio la Autoridad Laboral al registrar el contrato.',
    ],
    correcta: 1,
    explicacion:
      'El periodo de prueba es optativo. Si las partes lo quieren, tiene que figurar por escrito en el contrato y con la duración exacta. No se presume.',
  },
  {
    id: 'per-repetir',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta:
      'La empresa pacta un periodo de prueba con alguien que ya hizo las mismas funciones allí, con otro contrato. ¿Qué validez tiene ese pacto?',
    opciones: [
      'Es válido si han pasado más de seis meses.',
      'Es nulo: no cabe periodo de prueba si ya desempeñó las mismas funciones en la empresa.',
      'Es válido, pero la duración máxima se reduce a la mitad.',
      'Solo es nulo si el contrato anterior fue indefinido.',
    ],
    correcta: 1,
    explicacion:
      'Está prohibido repetir el periodo de prueba cuando la persona ya realizó las mismas funciones en la empresa, bajo cualquier modalidad. Ese pacto es nulo.',
  },
  {
    id: 'per-baja',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta:
      'Durante el periodo de prueba, la empresa despide a una persona que está de baja por enfermedad y no acredita una causa objetiva de falta de adaptación. ¿Cómo puede calificarse ese despido?',
    opciones: [
      'Procedente, porque en el periodo de prueba nunca hace falta causa.',
      'Improcedente, con una indemnización fija de 12 días.',
      'Nulo por discriminación, a la luz de la Ley 15/2022.',
      'Una suspensión del contrato, no un despido.',
    ],
    correcta: 2,
    explicacion:
      'La regla general permite resolver en prueba sin causa ni indemnización. Esa regla se rompe si el cese, estando la persona de baja, no se apoya en una causa objetiva y razonable: la Ley 15/2022 lleva a la nulidad por discriminación.',
  },
  {
    id: 'per-derechos',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta: 'Mientras dura el periodo de prueba, ¿qué derechos tiene la persona trabajadora?',
    opciones: [
      'Los mismos que el resto de la plantilla, salario incluido.',
      'Solo el salario mínimo, sin vacaciones ni protección de seguridad social.',
      'Ninguno hasta que supere la prueba: el tiempo no se retribuye.',
      'Los del convenio, pero el salario se liquida al finalizar la prueba.',
    ],
    correcta: 0,
    explicacion:
      'Durante la prueba rigen los mismos derechos y obligaciones que para el personal de plantilla, y el salario se cobra con normalidad. Si hay cese, se liquida el finiquito de los días trabajados.',
  },
  {
    id: 'per-cese',
    modulo: 'Periodo de prueba',
    destacada: false,
    pregunta:
      'Superados los límites de discriminación, ¿cómo puede terminar la relación durante el periodo de prueba?',
    opciones: [
      'Cualquiera de las partes, sin preaviso, sin alegar causa y sin indemnización.',
      'Solo la empresa, con 15 días de preaviso.',
      'Solo la persona trabajadora; la empresa necesita causa disciplinaria.',
      'De mutuo acuerdo y, si no, con la indemnización de 20 días por año.',
    ],
    correcta: 0,
    explicacion:
      'En el periodo de prueba válido, empresa y trabajador pueden desistir sin preaviso, sin causa y sin indemnización. Sí se paga el finiquito de lo ya trabajado.',
  },
  {
    id: 'con-regla',
    modulo: 'Concatenación',
    destacada: false,
    pregunta:
      '¿Cuál es el umbral de la regla de concatenación para convertirse en fijo por contratos de circunstancias de la producción?',
    opciones: [
      'Más de 12 meses en un periodo de 18.',
      'Más de 18 meses, continuos o no, dentro de un periodo de 24 meses.',
      '24 meses ininterrumpidos en la misma categoría.',
      'Más de 90 días en el año natural.',
    ],
    correcta: 1,
    explicacion:
      'Hacen falta dos o más contratos por circunstancias de la producción que sumen más de 18 meses en una ventana de 24, en la misma empresa o grupo. El puesto puede ser el mismo o distinto, y el tiempo puede ser discontinuo.',
  },
  {
    id: 'con-puesto',
    modulo: 'Concatenación',
    destacada: false,
    pregunta:
      'Los contratos por circunstancias de la producción se encadenan en puestos distintos de la misma empresa y superan 18 meses en 24. ¿Se adquiere la condición de fijo?',
    opciones: [
      'No, porque la regla exige el mismo puesto y la misma sección.',
      'Sí: la regla alcanza al mismo o a distinto puesto dentro de la empresa o del grupo.',
      'Solo si todos los contratos se hicieron sin pasar por una ETT.',
      'No, si entre contrato y contrato hubo al menos 15 días de interrupción.',
    ],
    correcta: 1,
    explicacion:
      'El art. 15.5 ET no se esquiva cambiando de puesto. Cuenta el tiempo con la misma empresa o grupo, e incluye los contratos celebrados a través de ETT.',
  },
  {
    id: 'con-alta',
    modulo: 'Concatenación',
    destacada: false,
    pregunta:
      'La empresa no da de alta a una persona trabajadora y deja pasar un plazo igual al del periodo de prueba que se habría podido pactar. ¿Qué consecuencia prevé la ley?',
    opciones: [
      'Una multa a la empresa, pero el contrato sigue siendo temporal.',
      'La persona adquiere la condición de fija.',
      'El contrato se considera a tiempo parcial.',
      'Nada, hasta que la Inspección levante acta.',
    ],
    correcta: 1,
    explicacion:
      'Una de las vías legales hacia la condición de fijo es no haber sido dado de alta una vez transcurrido un plazo igual al que se hubiera podido fijar como periodo de prueba.',
  },
  {
    id: 'con-fraude',
    modulo: 'Concatenación',
    destacada: false,
    pregunta: '¿Cuándo un contrato temporal celebrado en fraude de ley convierte a la persona en fija?',
    opciones: [
      'Cuando dura más de 90 días, aunque la causa sea real.',
      'Cuando se usa sin causa temporal real, o para cubrir una necesidad permanente y estructural.',
      'Solo si la persona demanda antes de terminar el periodo de prueba.',
      'Cuando la indemnización de 12 días no se paga el mismo día del cese.',
    ],
    correcta: 1,
    explicacion:
      'El temporal sin causa real, o usado para necesidades estables (sustituir a nadie, cubrir vacaciones con un contrato que no corresponde), es fraude de ley y la persona adquiere la condición de fija.',
  },
  {
    id: 'con-ett',
    modulo: 'Concatenación',
    destacada: false,
    pregunta: 'A efectos de sumar los 18 meses en 24, ¿cuentan los contratos por circunstancias de la producción hechos a través de una ETT?',
    opciones: [
      'No: la ETT es otra empresa y el contador se pone a cero.',
      'Sí, se incluyen en el cómputo de la concatenación.',
      'Solo si después hay un contrato directo de más de un año.',
      'Solo los de la misma categoría profesional.',
    ],
    correcta: 1,
    explicacion:
      'La regla de concatenación incluye expresamente los contratos por circunstancias de la producción formalizados a través de empresas de trabajo temporal.',
  },
  {
    id: 'mod-fijo-disc',
    modulo: 'Modalidades',
    destacada: false,
    pregunta: '¿Para qué trabajos está pensado el contrato indefinido fijo-discontinuo?',
    opciones: [
      'Para un pico de demanda imprevisible que no durará más de seis meses.',
      'Para trabajos intermitentes o estacionales, pero estables y que se repiten.',
      'Para sustituir una baja médica con reserva de puesto.',
      'Para la práctica profesional de quien acaba de titularse.',
    ],
    correcta: 1,
    explicacion:
      'El fijo-discontinuo es indefinido y cubre actividad estacional o intermitente que vuelve: campañas, temporada, contratas previsibles de la actividad ordinaria. No sustituye al temporal de un pico coyuntural.',
  },
  {
    id: 'mod-contrata',
    modulo: 'Modalidades',
    destacada: false,
    pregunta:
      'Una contrata de comedor escolar se repite cada curso como actividad ordinaria de la empresa. ¿Qué contrato encaja con ese supuesto?',
    opciones: [
      'Temporal por circunstancias de la producción previsibles, de 90 días.',
      'Fijo-discontinuo.',
      'Contrato de sustitución por cada curso.',
      'Formación en alternancia, porque el trabajo es en un centro educativo.',
    ],
    correcta: 1,
    explicacion:
      'Las contratas mercantiles o administrativas previsibles que forman parte de la actividad ordinaria —limpieza, comedores escolares durante el curso— se atienden con fijo-discontinuo, no con una cadena de temporales.',
  },
  {
    id: 'mod-antiguedad',
    modulo: 'Modalidades',
    destacada: false,
    pregunta: 'En el fijo-discontinuo, ¿qué tiempo cuenta como antigüedad?',
    opciones: [
      'Solo los días de llamamiento efectivo.',
      'Todo el tiempo de la relación, tanto la actividad como la inactividad.',
      'La campaña en curso y, como máximo, la anterior.',
      'Un tercio del periodo de inactividad.',
    ],
    correcta: 1,
    explicacion:
      'La antigüedad del fijo-discontinuo abarca toda la relación laboral, incluidos los periodos en los que no se está trabajando. Además hay derecho al llamamiento según la bolsa y preferencia en la formación.',
  },
  {
    id: 'mod-imprevisible',
    modulo: 'Modalidades',
    destacada: false,
    pregunta:
      'El contrato por circunstancias de la producción ocasionales e imprevisibles, ¿qué duración máxima y qué indemnización tiene?',
    opciones: [
      'Máximo 6 meses, ampliable a 1 año por convenio sectorial, e indemnización de 12 días por año.',
      'Máximo 90 días no continuados, sin indemnización.',
      'Máximo 18 meses, e indemnización de 20 días por año.',
      'Máximo 3 meses, e indemnización de 33 días por año.',
    ],
    correcta: 0,
    explicacion:
      'El imprevisible (picos de demanda, oscilaciones, vacaciones de plantilla) dura como máximo 6 meses, o hasta un año si lo amplía el convenio sectorial, y al terminar se indemniza con 12 días por año. Los 90 días son el cupo del previsible.',
  },
  {
    id: 'mod-previsible',
    modulo: 'Modalidades',
    destacada: false,
    pregunta:
      'Campañas delimitadas como Navidad, rebajas o Black Friday. ¿Cuál es el tope del contrato por circunstancias de la producción previsibles?',
    opciones: [
      '6 meses continuados por campaña.',
      '90 días no continuados en el año natural, dentro de la empresa.',
      'Un año, porque la campaña es previsible.',
      '18 meses en un marco de 24.',
    ],
    correcta: 1,
    explicacion:
      'La situación ocasional previsible tiene un máximo de 90 días, que no pueden ser continuados, por año natural y en el conjunto de la empresa.',
  },
  {
    id: 'mod-sustitucion',
    modulo: 'Modalidades',
    destacada: false,
    pregunta: '¿Para qué sirve el contrato de sustitución y qué indemnización lleva al terminar?',
    opciones: [
      'Para la jubilación parcial; indemnización de 12 días por año.',
      'Para reserva de puesto, jornadas reducidas por conciliación o una selección de hasta 3 meses; sin indemnización por extinción.',
      'Para cualquier vacante estructural de menos de seis meses; indemnización de 20 días.',
      'Para cubrir las vacaciones de la plantilla de forma estable; se convierte en fijo-discontinuo.',
    ],
    correcta: 1,
    explicacion:
      'La sustitución cubre a quien tiene reserva del puesto (baja, nacimiento y cuidado), completa una jornada reducida por conciliación o cubre un proceso de selección de 3 meses como máximo. Extinguirlo no genera indemnización.',
  },
  {
    id: 'mod-relevo-ordinaria',
    modulo: 'Modalidades',
    destacada: false,
    pregunta: 'En la jubilación parcial a la edad ordinaria, ¿cómo es el contrato de relevo?',
    opciones: [
      'Obligatorio, indefinido y a jornada completa.',
      'Voluntario: puede ser indefinido o temporal, con un mínimo de 1 año si es temporal.',
      'Prohibido: el relevo solo existe en la jubilación anticipada.',
      'Obligatorio y a tiempo parcial, con la misma reducción que la persona relevada.',
    ],
    correcta: 1,
    explicacion:
      'A la edad ordinaria el relevo es voluntario y cabe como indefinido o como temporal de al menos un año. Obligatorio, indefinido y a jornada completa es el de la jubilación parcial anticipada. La reducción de jornada de quien se jubila parcialmente va del 25% al 75%.',
  },
  {
    id: 'for-duracion',
    modulo: 'Contratos formativos',
    destacada: false,
    pregunta: '¿Cuál es la duración del contrato de formación en alternancia?',
    opciones: [
      'Mínimo 6 meses y máximo 1 año.',
      'Mínimo 3 meses y máximo 2 años.',
      'Máximo 6 meses, como un temporal imprevisible.',
      'Sin mínimo, y máximo 3 años desde la titulación.',
    ],
    correcta: 1,
    explicacion:
      'La alternancia dura entre 3 meses y 2 años. El tramo de 6 meses a 1 año es el del contrato para la obtención de la práctica profesional.',
  },
  {
    id: 'for-anio2',
    modulo: 'Contratos formativos',
    destacada: false,
    pregunta: 'En el segundo año de la formación en alternancia, ¿cómo se reparte el tiempo?',
    opciones: [
      'Trabajo efectivo máximo del 65% y formación mínima del 35%.',
      'Trabajo efectivo máximo del 85% y formación mínima del 15%.',
      'Todo el tiempo es trabajo efectivo, porque la formación se concentró en el primer año.',
      'La formación pasa a ser voluntaria si el tutor lo autoriza.',
    ],
    correcta: 1,
    explicacion:
      'El segundo año el trabajo efectivo puede llegar al 85% y la formación no baja del 15%. El 65/35 es el reparto máximo de trabajo del primer año. Siguen prohibidos el nocturno, los turnos, las horas extra y el periodo de prueba.',
  },
  {
    id: 'for-salario',
    modulo: 'Contratos formativos',
    destacada: false,
    pregunta: '¿Cómo se retribuye el contrato de formación en alternancia?',
    opciones: [
      'Con una beca fija, independiente del tiempo de trabajo.',
      'En proporción al tiempo de trabajo efectivo, con un mínimo del 65% el primer año y del 85% el segundo, sobre el SMI o el convenio.',
      'Siempre con el 100% del salario de convenio desde el primer día.',
      'No hay retribución: es un convenio de colaboración educativa.',
    ],
    correcta: 1,
    explicacion:
      'Se paga en proporción al trabajo efectivo y nunca por debajo del 65% (primer año) o del 85% (segundo) del SMI o del convenio. No hay que confundirlo con la FFEOE de la FP, que no es contrato y no es esta retribución.',
  },
  {
    id: 'for-prueba-no',
    modulo: 'Contratos formativos',
    destacada: false,
    pregunta: '¿Se puede pactar periodo de prueba en la formación en alternancia?',
    opciones: [
      'Sí, hasta 1 mes.',
      'Sí, hasta 2 meses si la empresa es pequeña.',
      'No: el art. 11 ET prohíbe establecer periodo de prueba.',
      'Sí, pero solo el segundo año.',
    ],
    correcta: 2,
    explicacion:
      'En la alternancia el periodo de prueba está prohibido. El máximo de 1 mes corresponde al contrato de práctica profesional, no a este.',
  },
  {
    id: 'for-practica-dur',
    modulo: 'Contratos formativos',
    destacada: false,
    pregunta:
      '¿Quién puede ser contratado para la obtención de la práctica profesional y durante cuánto tiempo?',
    opciones: [
      'Quien no tiene titulación y es menor de 30 años, entre 3 meses y 2 años.',
      'Quien tiene título universitario, FP, máster o certificado profesional, dentro de los 3 años siguientes (5 con discapacidad), por un mínimo de 6 meses y un máximo de 1 año.',
      'Cualquier persona en prácticas de FP dual, sin límite de duración.',
      'Quien ya lleva más de 6 meses en el mismo puesto de la empresa.',
    ],
    correcta: 1,
    explicacion:
      'La práctica profesional exige titulación reciente: 3 años desde que se obtuvo, o 5 si hay discapacidad. Dura de 6 meses a 1 año. El perfil sin titulación y el tope de edad de 30 años (certificados de nivel 1 y 2) son de la alternancia, que además exige no haber ocupado ese puesto más de 6 meses en la empresa.',
  },
  {
    id: 'for-30',
    modulo: 'Contratos formativos',
    destacada: false,
    pregunta:
      'El límite de ser menor de 30 años en la formación en alternancia, ¿a qué estudios se refiere?',
    opciones: [
      'A cualquier estudio universitario.',
      'A los certificados profesionales de nivel 1 y 2.',
      'Solo a la FP de grado superior.',
      'A la práctica profesional de personas con discapacidad.',
    ],
    correcta: 1,
    explicacion:
      'En la alternancia, el requisito de ser menor de 30 años se exige para los certificados de nivel 1 y 2. Además no se puede haber desempeñado ese puesto en la empresa más de 6 meses, y no hace falta titulación previa.',
  },
  {
    id: 'for-fin',
    modulo: 'Contratos formativos',
    destacada: false,
    pregunta: 'Al terminar un contrato formativo, de alternancia o de práctica profesional, ¿qué indemnización corresponde?',
    opciones: [
      '12 días de salario por año trabajado.',
      '20 días por año, como un despido objetivo.',
      'Ninguna.',
      'El equivalente al periodo de formación no impartido.',
    ],
    correcta: 2,
    explicacion:
      'Ni la alternancia ni la práctica profesional llevan indemnización cuando el contrato se extingue por llegar a su fin.',
  },
  {
    id: 'tp-extra',
    modulo: 'Tiempo parcial',
    destacada: false,
    pregunta: 'En un contrato a tiempo parcial, ¿caben las horas extraordinarias?',
    opciones: [
      'Sí, con el mismo máximo anual que a jornada completa.',
      'No, salvo que se deban a fuerza mayor.',
      'Sí, si se avisa con 3 días y no superan el 30% de la jornada.',
      'Sí, pero solo si son voluntarias y se cotizan aparte.',
    ],
    correcta: 1,
    explicacion:
      'A tiempo parcial la hora extraordinaria está prohibida como regla. La excepción es la fuerza mayor. Lo que sí puede añadirse, con pacto, son horas complementarias. El preaviso de 3 días y el porcentaje pertenecen a esas complementarias, no a las extra.',
  },
  {
    id: 'tp-complementaria',
    modulo: 'Tiempo parcial',
    destacada: false,
    pregunta:
      'La empresa quiere que una persona a tiempo parcial haga 5 horas más a la semana. No hay pacto escrito. ¿Puede exigirlo?',
    opciones: [
      'Sí, porque las paga aparte y la jornada de origen está clara.',
      'No: las horas complementarias exigen un pacto expreso por escrito y un preaviso de 3 días.',
      'Sí, si no se pasa de 90 días al año.',
      'Sí, comunicándolo el mismo día en el registro de jornada.',
    ],
    correcta: 1,
    explicacion:
      'Sin pacto escrito de horas complementarias la empresa no puede imponer horas de más. Cuando el pacto existe, el preaviso mínimo es de 3 días. El volumen pactado se mueve entre el 30% y el 60% de la jornada ordinaria; también existen las voluntarias.',
  },
  {
    id: 'tp-registro',
    modulo: 'Tiempo parcial',
    destacada: false,
    pregunta: 'Si la empresa no lleva el registro diario de jornada, ¿qué presunción legal se activa?',
    opciones: [
      'Que no se han hecho horas complementarias.',
      'Que el contrato es de jornada completa, salvo prueba en contrario, además de una infracción grave.',
      'Que el periodo de prueba queda ampliado un mes.',
      'Que la persona pasa a fijo-discontinuo.',
    ],
    correcta: 1,
    explicacion:
      'La falta de registro diario hace presumir la jornada completa, salvo que la empresa pruebe lo contrario, y es una infracción grave sancionable por la Inspección de Trabajo.',
  },
  {
    id: 'tp-tele-30',
    modulo: 'Tiempo parcial',
    destacada: false,
    pregunta: 'Según la Ley 10/2021, ¿a partir de qué punto hay teletrabajo?',
    opciones: [
      'Cuando se trabaja un día a la semana desde casa, sea cual sea el porcentaje.',
      'Cuando la prestación a distancia alcanza al menos el 30% de la jornada en un periodo de referencia de 3 meses.',
      'Cuando supera el 50% de la jornada durante un año.',
      'Siempre que haya un portátil de la empresa, aunque el trabajo sea presencial.',
    ],
    correcta: 1,
    explicacion:
      'Hay teletrabajo si la actividad a distancia supone como mínimo el 30% de la jornada en un periodo de referencia de tres meses. Es voluntario y reversible para las dos partes.',
  },
  {
    id: 'tp-tele-vol',
    modulo: 'Tiempo parcial',
    destacada: false,
    pregunta: '¿Puede la empresa imponer el teletrabajo, o la persona trabajadora imponer volver a la oficina?',
    opciones: [
      'La empresa puede imponerlo por necesidades productivas, y es irreversible durante un año.',
      'Es voluntario y reversible para ambas partes.',
      'Solo es reversible para la empresa.',
      'Es obligatorio en los contratos formativos, para ahorrar desplazamiento.',
    ],
    correcta: 1,
    explicacion:
      'El teletrabajo de la Ley 10/2021 nace del acuerdo y se puede revertir por cualquiera de las dos partes. No se impone de forma unilateral.',
  },
  {
    id: 'tp-tele-menor',
    modulo: 'Tiempo parcial',
    destacada: false,
    pregunta: '¿Quién no puede teletrabajar, y qué presencia mínima exigen los contratos formativos?',
    opciones: [
      'Está prohibido para menores de 18 años. En los contratos formativos hace falta, como mínimo, un 50% de presencia física.',
      'Está prohibido solo para menores de 16. En los formativos basta un 30% de presencia.',
      'Pueden teletrabajar los menores con permiso de los padres. Los formativos pueden ser 100% a distancia.',
      'No hay prohibición de edad; el 50% se exige a toda la plantilla.',
    ],
    correcta: 0,
    explicacion:
      'El teletrabajo está prohibido a los menores de 18 años. En los contratos formativos, además, al menos el 50% del tiempo tiene que ser presencial.',
  },
  {
    id: 'ele-vicios',
    modulo: 'Elementos',
    destacada: false,
    pregunta: '¿Qué vicia el consentimiento en el contrato de trabajo?',
    opciones: [
      'Firmar deprisa el primer día, aunque se haya leído el contrato.',
      'El dolo, la violencia o intimidación, y el error.',
      'No negociar el salario, si el convenio ya lo fija.',
      'Prestarse verbalmente cuando la ley permite esa forma.',
    ],
    correcta: 1,
    explicacion:
      'El consentimiento tiene que ser libre. Queda viciado si se obtiene con engaño (dolo), con amenazas (violencia o intimidación) o con error. La forma verbal, cuando la ley la permite, no es un vicio.',
  },
  {
    id: 'mod-indefinido-regla',
    modulo: 'Modalidades',
    destacada: false,
    pregunta: 'Tras la reforma laboral, ¿cuál es la regla general sobre la duración del contrato?',
    opciones: [
      'La temporalidad es la regla y el indefinido exige causa.',
      'La contratación indefinida es la regla; el temporal es excepcional y necesita una causa justificada.',
      'Todo contrato de menos de un año se presume formativo.',
      'El fijo-discontinuo sustituye a todos los indefinidos ordinarios.',
    ],
    correcta: 1,
    explicacion:
      'El art. 15 ET presume la duración indefinida. El contrato temporal solo cabe cuando hay una causa temporal acreditada. Usarlo para una necesidad permanente es fraude y lleva a la condición de fijo.',
  },
]

export function questionOfDay(date = new Date()) {
  const pool = questions.filter((q) => q.modulo === 'Capacidad' || q.modulo === 'Contratos formativos')
  const start = new Date(date.getFullYear(), 0, 0)
  const day = Math.floor((date - start) / 86400000)
  return pool[day % pool.length]
}
