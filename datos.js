// Datos de ejemplo de la demo. Todo es inventado: no hay clientes, autos ni números reales.
window.DATOS = {
  agencia: 'Agencia Ejemplo',
  usuario: { nombre: 'Diego', rol: 'Dueño' },
  hoy: 'viernes 14 de noviembre',
  mes: 'noviembre',

  vendedores: [
    { id: 'diego', nombre: 'Diego', rol: 'Dueño' },
    { id: 'lucas', nombre: 'Lucas', rol: 'Vendedor' },
    { id: 'sofia', nombre: 'Sofía', rol: 'Vendedora' },
    { id: 'martin', nombre: 'Martín', rol: 'Vendedor' }
  ],

  stock: [
    { id: 'gol18', marca: 'Volkswagen', modelo: 'Gol Trend', version: '1.6 Comfortline', anio: 2018, km: 89000, precio: 11900000, tipo: 'auto', categoria: 'Hatchback', dias: 18, donde: 'Salón', publicada: ['Mercado Libre', 'Marketplace', 'Instagram'], estado: 'Disponible', combustible: 'Nafta', consultas: 31 },
    { id: '208_20', marca: 'Peugeot', modelo: '208', version: 'Feline', anio: 2020, km: 52000, precio: 18900000, tipo: 'auto', categoria: 'Hatchback', dias: 22, donde: 'Salón', publicada: ['Mercado Libre', 'Marketplace', 'Web'], estado: 'Disponible', combustible: 'Nafta', consultas: 44 },
    { id: 'hilux18', marca: 'Toyota', modelo: 'Hilux', version: 'SRV 4x4', anio: 2018, km: 120000, precio: 32500000, tipo: 'camioneta', categoria: 'Camioneta', dias: 74, donde: 'Salón', publicada: ['Mercado Libre', 'Marketplace'], estado: 'Disponible', combustible: 'Diésel', consultas: 52 },
    { id: 'onix20', marca: 'Chevrolet', modelo: 'Onix', version: 'LT', anio: 2020, km: 60000, precio: 15500000, tipo: 'auto', categoria: 'Hatchback', dias: 30, donde: 'Salón', publicada: ['Mercado Libre', 'Instagram'], estado: 'Señada', combustible: 'Nafta', consultas: 27 },
    { id: 'cronos21', marca: 'Fiat', modelo: 'Cronos', version: 'Drive 1.3', anio: 2021, km: 45000, precio: 17800000, tipo: 'auto', categoria: 'Sedán', dias: 12, donde: 'Salón', publicada: ['Mercado Libre', 'Marketplace', 'Instagram', 'Web'], estado: 'Vendida', combustible: 'Nafta', consultas: 23 },
    { id: 'ranger17', marca: 'Ford', modelo: 'Ranger', version: 'XLT 3.2', anio: 2017, km: 140000, precio: 27000000, tipo: 'camioneta', categoria: 'Camioneta', dias: 5, donde: 'Taller', publicada: [], estado: 'En preparación', combustible: 'Diésel', consultas: 19 },
    { id: 'kangoo19', marca: 'Renault', modelo: 'Kangoo', version: 'Confort 1.6', anio: 2019, km: 98000, precio: 13200000, tipo: 'utilitario', categoria: 'Utilitario', dias: 63, donde: 'Taller', publicada: ['Mercado Libre'], estado: 'Disponible', combustible: 'Nafta', consultas: 9 },
    { id: 'etios18', marca: 'Toyota', modelo: 'Etios', version: 'XLS 1.5', anio: 2018, km: 76000, precio: 12800000, tipo: 'auto', categoria: 'Sedán', dias: 41, donde: 'Salón', publicada: ['Mercado Libre', 'Marketplace'], estado: 'Disponible', combustible: 'Nafta', consultas: 14 },
    { id: 'amarok16', marca: 'Volkswagen', modelo: 'Amarok', version: 'Highline 4x4', anio: 2016, km: 150000, precio: 25500000, tipo: 'camioneta', categoria: 'Camioneta', dias: 27, donde: 'Salón', publicada: ['Mercado Libre', 'Marketplace', 'Instagram'], estado: 'Disponible', combustible: 'Diésel', consultas: 38 },
    { id: 'clio15', marca: 'Renault', modelo: 'Clio', version: 'Mío 1.2', anio: 2015, km: 112000, precio: 8400000, tipo: 'auto', categoria: 'Hatchback', dias: 9, donde: 'Taller', publicada: ['Marketplace'], estado: 'Disponible', combustible: 'Nafta', consultas: 12 },
    { id: 'toro19', marca: 'Fiat', modelo: 'Toro', version: 'Freedom 2.0', anio: 2019, km: 88000, precio: 22900000, tipo: 'camioneta', categoria: 'Camioneta', dias: 52, donde: 'Taller', publicada: ['Mercado Libre', 'Instagram'], estado: 'Disponible', combustible: 'Diésel', consultas: 26 },
    { id: 'partner20', marca: 'Peugeot', modelo: 'Partner', version: 'Confort 1.6', anio: 2020, km: 71000, precio: 14600000, tipo: 'utilitario', categoria: 'Utilitario', dias: 14, donde: 'Salón', publicada: ['Mercado Libre', 'Web'], estado: 'Disponible', combustible: 'Diésel', consultas: 11 }
  ],

  // Qué se pregunta más, por categoría, en las consultas del mes.
  categorias: [['Camionetas', 38], ['Hatchback', 31], ['Sedán', 19], ['Utilitarios', 12]],

  // Autos a los que se les está haciendo algo antes de publicarlos o entregarlos.
  preparacion: [
    { auto: 'ranger17', donde: 'Taller Ruiz', estado: 'Lista el jueves', trabajos: [['Service completo', 420000, 'hecho'], ['Cubiertas nuevas (4)', 360000, 'hecho'], ['Lavado y detallado', 90000, 'falta']] },
    { auto: 'toro19', donde: 'Chapa y pintura Gómez', estado: 'En pintura', trabajos: [['Pintura del paragolpes delantero', 420000, 'hecho'], ['Pulido general', 120000, 'en curso']] },
    { auto: 'clio15', donde: 'Lavadero Centro', estado: 'En tapicería', trabajos: [['Lavado y detallado', 180000, 'hecho'], ['Tapizado del asiento del conductor', 95000, 'falta']] },
    { auto: 'kangoo19', donde: 'Taller Ruiz', estado: 'En mecánica', trabajos: [['Cambio de embrague', 510000, 'en curso']] }
  ],

  chats: [
    { id: 'c1', nombre: 'Pablo Ríos', tel: '351 ••• 4421', canal: 'Mercado Libre', hora: '22:51', noLeidos: 0, estado: 'asistente', caliente: true,
      ficha: { puntaje: 86, auto: '208_20', pago: 'Financiado', usado: 'Fiat Palio 2014 · 110.000 km', etapa: 'Visita o prueba', vendedor: 'lucas',
        zona: 'Barrio General Paz, Córdoba', origen: 'Publicación de Mercado Libre del 208', primera: 'ayer 22:41', presupuesto: 'Hasta $ 19 M', anticipo: 'El Palio + $ 4 M', cuotas: '24 cuotas', plazo: 'Este mes',
        usadoDet: { desc: 'Fiat Palio Attractive 2014', km: '110.000 km', estado: 'Bueno, service en agosto', fotos: 2, tasacion: '$ 6.900.000 (sugerida)' },
        notas: 'Quiere cerrar antes de fin de mes. Prefiere que lo atienda Lucas.',
        historial: [['ayer 22:41', 'Primera consulta por el 208'], ['ayer 22:46', 'Mandó audio y fotos del Palio'], ['ayer 22:51', 'Puntaje 86 · aviso al grupo «Ventas»'], ['hoy 10:00', 'Prueba de manejo agendada']] },
      mensajes: [
        { de: 'cli', txt: 'buenas! sigue disponible el 208??', hora: '22:41', fecha: 'Ayer' },
        { de: 'asis', txt: 'Hola Pablo, buenas noches. Sí, sigue disponible: Peugeot 208 Feline 2020, 52.000 km, a $ 18.900.000. Te paso fotos.', hora: '22:41', fecha: 'Ayer' },
        { de: 'asis', tipo: 'foto', auto: '208_20', txt: 'Así está hoy en el salón.', hora: '22:41', fecha: 'Ayer' },
        { de: 'cli', tipo: 'audio', dur: '0:18', txt: 'Mirá, tengo un Palio 2014 para dejar y el resto lo quiero en cuotas. Lo quiero resolver este mes.', hora: '22:44', fecha: 'Ayer' },
        { de: 'asis', txt: 'Joya. Mandame unas fotos del Palio y los km así te lo tasamos.', hora: '22:44', fecha: 'Ayer' },
        { de: 'cli', tipo: 'fotoCliente', txt: 'Fiat Palio 2014 · frente', hora: '22:46', fecha: 'Ayer' },
        { de: 'cli', txt: 'tiene 110 mil km, el service se lo hice en agosto 👍', hora: '22:46', fecha: 'Ayer' },
        { de: 'asis', txt: 'Bárbaro. Te espero mañana a las 10 en la agencia para que lo pruebes, te atiende Lucas. Te mando la ubicación.', hora: '22:51', fecha: 'Ayer' },
        { de: 'sis', txt: 'Puntaje 86: listo para comprar. Se avisó al grupo de WhatsApp «Ventas» y se asignó a Lucas.', hora: '22:51', fecha: 'Ayer' },
        { de: 'cli', txt: 'dale ahi estoy', hora: '22:52', fecha: 'Ayer' }
      ] },
    { id: 'c2', nombre: 'Romina Paz', tel: '351 ••• 9902', canal: 'WhatsApp', hora: '09:14', noLeidos: 2, estado: 'sin_responder', caliente: true,
      ficha: { puntaje: 92, auto: 'hilux18', pago: 'Financiado', usado: 'No entrega', etapa: 'Consulta', vendedor: 'sofia',
        zona: 'Río Cuarto', origen: 'Anuncio de Instagram «Camionetas»', primera: 'hoy 09:10', presupuesto: 'Hasta $ 33 M', anticipo: '$ 12 M', cuotas: 'El resto en 12 o 18', plazo: 'Fin de mes',
        usadoDet: null, notas: 'La quiere para el campo.', historial: [['hoy 09:10', 'Primera consulta por la Hilux'], ['hoy 09:14', 'Mandó un audio con lo que puede pagar']] },
      mensajes: [
        { de: 'cli', txt: 'buen dia, la hilux la financian? cuanto seria de entrega', hora: '09:10', fecha: 'Hoy' },
        { de: 'cli', tipo: 'audio', dur: '0:21', txt: 'Te cuento, la quiero para el campo. Puedo dejar 12 palos de entrega y el resto en cuotas. La necesito para fin de mes.', hora: '09:14', fecha: 'Hoy' }
      ] },
    { id: 'c8', nombre: 'Gabriel Ortiz', tel: '358 ••• 6631', canal: 'WhatsApp', hora: '08:40', noLeidos: 1, estado: 'asistente', caliente: true,
      ficha: { puntaje: 81, auto: 'amarok16', pago: 'Contado + usado', usado: 'VW Suran 2012 · 140.000 km', etapa: 'Visita o prueba', vendedor: 'sofia',
        zona: 'Villa María', origen: 'Marketplace', primera: 'hace 8 días', presupuesto: 'Hasta $ 26 M', anticipo: 'La Suran + efectivo', cuotas: 'Sin cuotas', plazo: 'Este mes',
        usadoDet: { desc: 'Volkswagen Suran 2012', km: '140.000 km', estado: 'A revisar', fotos: 0, tasacion: 'Pendiente' },
        notas: 'Viene el sábado con la Suran.', historial: [['hace 8 días', 'Consulta por la Amarok'], ['hace 7 días', 'Seguimiento día 1'], ['hace 5 días', 'Seguimiento día 3'], ['hoy 08:30', 'Seguimiento día 7']] },
      mensajes: [
        { de: 'asis', txt: 'Hola Gabriel, cómo va? La Amarok sigue en el salón. Si querés, te la reservo para que la veas el sábado.', hora: '08:30', fecha: 'Hoy' },
        { de: 'cli', txt: 'hola si, el sabado paso con la suran asi la ven', hora: '08:40', fecha: 'Hoy' },
        { de: 'sis', txt: 'Puntaje 81: listo para comprar. Se avisó al grupo de WhatsApp «Ventas» y se asignó a Sofía.', hora: '08:40', fecha: 'Hoy' }
      ] },
    { id: 'c3', nombre: 'Javier Luna', tel: '358 ••• 1170', canal: 'Instagram', hora: '08:55', noLeidos: 1, estado: 'asistente', caliente: false,
      ficha: { puntaje: 64, auto: 'ranger17', pago: 'Contado + usado', usado: 'Ford EcoSport 2015 · 120.000 km', etapa: 'Consulta', vendedor: 'martin',
        zona: 'Córdoba capital', origen: 'Mensaje directo de Instagram', primera: 'hoy 08:50', presupuesto: 'Hasta $ 27 M', anticipo: 'La EcoSport + efectivo', cuotas: 'Sin cuotas', plazo: 'Próximo mes',
        usadoDet: { desc: 'Ford EcoSport 2015', km: '120.000 km', estado: 'Sin fotos todavía', fotos: 0, tasacion: 'Pendiente' },
        notas: '', historial: [['hoy 08:50', 'Consulta por la Ranger']] },
      mensajes: [
        { de: 'cli', txt: 'hola la ranger cuando la tienen lista??', hora: '08:50', fecha: 'Hoy' },
        { de: 'asis', txt: 'Hola Javier. La Ranger XLT 2017 está en el taller: le estamos haciendo el service y le pusimos cubiertas nuevas. La publicamos el jueves. Querés que te avise apenas esté?', hora: '08:50', fecha: 'Hoy' },
        { de: 'cli', txt: 'si avisame. tengo una ecosport 2016 para dejar', hora: '08:55', fecha: 'Hoy' }
      ] },
    { id: 'c4', nombre: 'Valeria Soto', tel: '351 ••• 3385', canal: 'WhatsApp', hora: 'Ayer', noLeidos: 0, estado: 'atendido', caliente: false,
      ficha: { puntaje: 90, auto: 'onix20', pago: 'Financiado', usado: 'No entrega', etapa: 'Seña', vendedor: 'diego',
        zona: 'Córdoba capital', origen: 'Recomendada por un cliente', primera: 'hace 6 días', presupuesto: 'Hasta $ 16 M', anticipo: 'Seña $ 1,5 M + saldo $ 7 M', cuotas: '3 cheques', plazo: 'Ya señó',
        usadoDet: null, notas: 'Paga el saldo el 17/11.', historial: [['hace 6 días', 'Consulta por el Onix'], ['hace 4 días', 'Prueba de manejo'], ['12/11', 'Dejó la seña']] },
      mensajes: [
        { de: 'cli', tipo: 'fotoCliente', txt: 'Comprobante de transferencia', hora: '18:20', fecha: 'Ayer' },
        { de: 'cli', txt: 'ya te transferi la seña del onix 🙌 me pasas el recibo?', hora: '18:20', fecha: 'Ayer' },
        { de: 'vend', txt: 'Recibida, Valeria. Te mando el comprobante y arrancamos con los papeles.', hora: '18:31', fecha: 'Ayer', leido: true }
      ] },
    { id: 'c5', nombre: 'Carla Díaz', tel: '353 ••• 6604', canal: 'Marketplace', hora: '08:12', noLeidos: 0, estado: 'asistente', caliente: false,
      ficha: { puntaje: 41, auto: 'clio15', pago: 'Contado', usado: 'No entrega', etapa: 'Consulta', vendedor: '',
        zona: 'Alta Gracia', origen: 'Marketplace', primera: 'hace 3 días', presupuesto: 'Hasta $ 8,5 M', anticipo: '—', cuotas: '—', plazo: 'Más adelante',
        usadoDet: null, notas: '', historial: [['hace 3 días', 'Consulta por el Clio'], ['hace 2 días', 'Seguimiento día 1']] },
      mensajes: [
        { de: 'cli', txt: 'precio del clio', hora: '08:10', fecha: 'Hoy' },
        { de: 'asis', txt: 'Hola Carla. El Renault Clio Mío 2015, 112.000 km, está a $ 8.400.000. Lo pagarías contado o financiado?', hora: '08:10', fecha: 'Hoy' },
        { de: 'cli', txt: 'contado, pero x ahora lo estoy viendo para mas adelante', hora: '08:12', fecha: 'Hoy' }
      ] },
    { id: 'c6', nombre: 'Hernán Sosa', tel: '351 ••• 7781', canal: 'WhatsApp', hora: 'Mar', noLeidos: 0, estado: 'atendido', caliente: false,
      ficha: { puntaje: 72, auto: 'toro19', pago: 'Contado + usado', usado: 'Chevrolet Prisma 2016 · 95.000 km', etapa: 'Visita o prueba', vendedor: 'lucas',
        zona: 'Córdoba capital', origen: 'Web de la agencia', primera: 'hace 5 días', presupuesto: 'Hasta $ 23 M', anticipo: 'El Prisma + efectivo', cuotas: 'Sin cuotas', plazo: 'Este mes',
        usadoDet: { desc: 'Chevrolet Prisma 2016', km: '95.000 km', estado: 'Muy bueno', fotos: 3, tasacion: '$ 7.400.000 (sugerida)' },
        notas: 'Va a probarla con la señora.', historial: [['hace 5 días', 'Consulta por la Toro'], ['martes', 'Prueba agendada para el sábado']] },
      mensajes: [
        { de: 'vend', txt: 'Hernán, la Toro te espera el sábado a las 11 para probarla.', hora: '17:02', fecha: 'Martes', leido: true },
        { de: 'cli', txt: 'perfecto voy con mi señora 👌', hora: '17:20', fecha: 'Martes' }
      ] },
    { id: 'c7', nombre: 'Ana Ferreyra', tel: '351 ••• 2210', canal: 'Web', hora: '07:58', noLeidos: 1, estado: 'sin_responder', caliente: false,
      ficha: { puntaje: 58, auto: 'partner20', pago: 'Financiado', usado: 'No entrega', etapa: 'Consulta', vendedor: '',
        zona: 'Córdoba capital', origen: 'Formulario de la web', primera: 'hoy 07:58', presupuesto: 'A confirmar', anticipo: 'A confirmar', cuotas: 'A confirmar', plazo: 'A confirmar',
        usadoDet: null, notas: 'La necesita para trabajar (reparto).', historial: [['hoy 07:58', 'Consulta por utilitarios']] },
      mensajes: [
        { de: 'cli', txt: 'hola tienen alguna partner o kangoo p laburar? q no sea muy cara', hora: '07:58', fecha: 'Hoy' }
      ] }
  ],

  respuestasRapidas: [
    'Sí, sigue disponible.',
    'Te paso fotos y un video.',
    'Te espero para probarlo, qué día te queda bien?',
    'Te armo el precio financiado y te lo mando.',
    'Tomamos tu usado: mandame unas fotos y los km.'
  ],

  interesados: [
    { id: 'i1', nombre: 'Romina Paz', chat: 'c2', auto: 'hilux18', puntaje: 92, entrega: 'No entrega', proximo: 'Visita hoy 16:00', etapa: 'visita', vendedor: 'sofia', dias: 0, seguimientos: [false, false, false] },
    { id: 'i5', nombre: 'Pablo Ríos', chat: 'c1', auto: '208_20', puntaje: 86, entrega: 'Fiat Palio 2014', proximo: 'Prueba de manejo hoy 10:00', etapa: 'visita', vendedor: 'lucas', dias: 0, seguimientos: [false, false, false] },
    { id: 'i7', nombre: 'Gabriel Ortiz', chat: 'c8', auto: 'amarok16', puntaje: 81, entrega: 'VW Suran 2012', proximo: 'Visita el sábado', etapa: 'visita', vendedor: 'sofia', dias: 0, seguimientos: [true, true, true] },
    { id: 'i8', nombre: 'Valeria Soto', chat: 'c4', auto: 'onix20', puntaje: 90, entrega: 'No entrega', proximo: 'Saldo el 17/11', etapa: 'sena', vendedor: 'diego', dias: 1, seguimientos: [false, false, false] },
    { id: 'i9', nombre: 'Diego Rossi', auto: 'cronos21', puntaje: 88, entrega: 'Fiat Palio 2012', proximo: 'Papeles en curso', etapa: 'sena', vendedor: 'diego', dias: 3, seguimientos: [false, false, false] },
    { id: 'i6', nombre: 'Hernán Sosa', chat: 'c6', auto: 'toro19', puntaje: 72, entrega: 'Chevrolet Prisma 2016', proximo: 'Prueba el sábado 11:00', etapa: 'visita', vendedor: 'lucas', dias: 2, seguimientos: [true, false, false] },
    { id: 'i2', nombre: 'Javier Luna', chat: 'c3', auto: 'ranger17', puntaje: 64, entrega: 'Ford EcoSport 2015', proximo: 'Avisarle cuando esté la Ranger', etapa: 'consulta', vendedor: 'martin', dias: 0, seguimientos: [false, false, false] },
    { id: 'i4', nombre: 'Ana Ferreyra', chat: 'c7', auto: 'partner20', puntaje: 58, entrega: 'No entrega', proximo: 'Seguimiento día 1', etapa: 'consulta', vendedor: '', dias: 1, seguimientos: [false, false, false], hoy: 1 },
    { id: 'i3', nombre: 'Carla Díaz', chat: 'c5', auto: 'clio15', puntaje: 41, entrega: 'No entrega', proximo: 'Seguimiento día 3', etapa: 'consulta', vendedor: '', dias: 3, seguimientos: [true, false, false], hoy: 3 }
  ],
  motivosPerdida: ['Precio', 'Financiación', 'Compró en otra agencia', 'Tasación baja de su usado', 'Dejó de responder'],
  perdidos: [
    { nombre: 'Mariano Gil', auto: 'etios18', motivo: 'Compró en otra agencia' },
    { nombre: 'Lucía Vera', auto: 'kangoo19', motivo: 'Financiación' }
  ],

  // Pedidos sin stock: preguntaron por un auto que no había. «dias»: hace cuántos días preguntó.
  // Cuando entra al stock uno que coincide (mismo modelo, año en el rango, hasta 10 % arriba del presupuesto), aparece en Coincidencias.
  pedidos: [
    { id: 'p1', nombre: 'Javier Luna', chat: 'c3', tel: '358 ••• 1170', marca: 'Ford', modelo: 'Ranger', desde: 2016, hasta: 2019, presupuesto: 27000000, dias: 0, canal: 'Instagram', nota: 'Entrega una EcoSport' },
    { id: 'p2', nombre: 'Nicolás Ferrer', tel: '351 ••• 2290', marca: 'Ford', modelo: 'Ranger', desde: 2017, hasta: 2020, presupuesto: 30000000, dias: 9, canal: 'Instagram', nota: 'La quiere para el campo' },
    { id: 'p3', nombre: 'Raúl Herrera', tel: '353 ••• 6104', marca: 'Ford', modelo: 'Ranger', desde: 2015, hasta: 2018, presupuesto: 27000000, dias: 45, canal: 'WhatsApp', nota: 'Paga contado' },
    { id: 'p4', nombre: 'Micaela Bustos', tel: '351 ••• 9035', marca: 'Peugeot', modelo: '208', desde: 2019, hasta: 2022, presupuesto: 20000000, dias: 30, canal: 'Marketplace', nota: 'Primer auto, financiado' },
    { id: 'p5', nombre: 'Ramiro Castro', tel: '358 ••• 1176', marca: 'Peugeot', modelo: '208', desde: 2018, hasta: 2021, presupuesto: 19000000, dias: 75, canal: 'WhatsApp', nota: 'Entrega un Fiat Uno 2012' },
    { id: 'p6', nombre: 'Agustina Rey', tel: '351 ••• 4418', marca: 'Volkswagen', modelo: 'Gol Trend', desde: 2017, hasta: 2019, presupuesto: 12500000, dias: 25, canal: 'Mercado Libre', nota: 'Lo quiere para trabajar' },
    { id: 'p7', nombre: 'Daniela Bianchi', tel: '351 ••• 3318', marca: 'Chevrolet', modelo: 'Onix', desde: 2019, hasta: 2022, presupuesto: 16000000, dias: 12, canal: 'WhatsApp', nota: 'Pregunta por cuotas' },
    { id: 'p8', nombre: 'Cecilia Molina', tel: '351 ••• 6672', marca: 'Toyota', modelo: 'SW4', desde: 2018, hasta: 2021, presupuesto: 38000000, dias: 60, canal: 'Instagram', nota: 'Entrega una Hilux 2015' }
  ],

  // Lista de papeles por operación: los del auto que vendemos y, si hay, los del usado que entrega el cliente.
  papelesUsado: ['Título del usado', 'Cédula del usado', 'Formulario 08 firmado por el cliente', 'Informe de dominio del usado', 'Libre deuda del usado', 'Verificación policial del usado'],
  papeles: [
    { id: 'p1', comprador: 'Diego Rossi', dni: '•• ••• 412', auto: 'cronos21', fechaSena: '04/11', entrega: '22/11',
      usado: { desc: 'Fiat Palio 2012', patente: 'LKJ 204', km: '128.000 km', tomado: 4000000 },
      pasos: [
        ['Informe de dominio', 'listo', 'Agencia', '05/11'],
        ['Libre deuda de patentes y multas', 'listo', 'Agencia', '06/11'],
        ['Verificación policial', 'pedido', 'Gestor', 'Turno 18/11'],
        ['Formulario 08', 'listo', 'Gestor', '10/11'],
        ['Turno en el registro', 'falta', 'Gestor', '—'],
        ['Cédula y título', 'falta', 'Registro', '—'],
        ['Entrega', 'falta', 'Agencia', '22/11']],
      pasosUsado: [
        ['Título del usado', 'listo', 'Cliente', '04/11'],
        ['Cédula del usado', 'listo', 'Cliente', '04/11'],
        ['Formulario 08 firmado por el cliente', 'pedido', 'Gestor', 'Firma 18/11'],
        ['Informe de dominio del usado', 'listo', 'Agencia', '05/11'],
        ['Libre deuda del usado', 'falta', 'Agencia', '—'],
        ['Verificación policial del usado', 'falta', 'Gestor', '—']],
      docs: ['DNI del comprador (frente y dorso)', 'Título del Cronos', 'Título del Palio', 'Comprobante de seña'] },
    { id: 'p2', comprador: 'Valeria Soto', dni: '•• ••• 778', auto: 'onix20', fechaSena: '12/11', entrega: '28/11', alerta: 'Inhibición del titular anterior. Hay que levantarla antes de seguir.', usado: null,
      pasos: [
        ['Informe de dominio', 'problema', 'Agencia', '13/11'],
        ['Libre deuda de patentes y multas', 'pedido', 'Agencia', '—'],
        ['Verificación policial', 'falta', 'Gestor', '—'],
        ['Formulario 08', 'falta', 'Gestor', '—'],
        ['Turno en el registro', 'falta', 'Gestor', '—'],
        ['Cédula y título', 'falta', 'Registro', '—'],
        ['Entrega', 'falta', 'Agencia', '28/11']],
      docs: ['DNI de la compradora (frente y dorso)', 'Comprobante de seña'] },
    { id: 'p3', comprador: 'Paula Medina', dni: '•• ••• 093', auto: 'gol18', fechaSena: '20/10', entrega: '05/11', atrasada: 25, usado: null,
      pasos: [
        ['Informe de dominio', 'listo', 'Agencia', '21/10'],
        ['Libre deuda de patentes y multas', 'listo', 'Agencia', '22/10'],
        ['Verificación policial', 'listo', 'Gestor', '27/10'],
        ['Formulario 08', 'listo', 'Gestor', '28/10'],
        ['Turno en el registro', 'pedido', 'Gestor', 'Sin fecha'],
        ['Cédula y título', 'falta', 'Registro', '—'],
        ['Entrega', 'falta', 'Agencia', '—']],
      docs: ['DNI de la compradora (frente y dorso)', 'Título del Gol', 'Formulario 08 firmado'] }
  ],

  cobros: [
    { id: 'v1', comprador: 'Diego Rossi', tel: '351 ••• 1204', auto: 'cronos21', total: 17800000, reserva: 'Prenda a favor de la agencia', entrego: 'Fiat Palio 2012 · tomado en $ 4.000.000', pagos: [
      ['04/11', 'Seña', 1000000, 'Transferencia', 'pagada'],
      ['10/11', 'Usado entregado (Fiat Palio 2012)', 4000000, 'Usado', 'pagada'],
      ['10/11', 'Saldo contado', 4800000, 'Efectivo', 'pagada'],
      ['15/11', 'Cuota 1 de 4', 2000000, 'Cheque · Banco Nación · 15/11', 'semana'],
      ['15/12', 'Cuota 2 de 4', 2000000, 'Cheque · Banco Nación · 15/12', 'futura'],
      ['15/01', 'Cuota 3 de 4', 2000000, 'Pagaré', 'futura'],
      ['15/02', 'Cuota 4 de 4', 2000000, 'Pagaré', 'futura']] },
    { id: 'v2', comprador: 'Paula Medina', tel: '351 ••• 5517', auto: 'gol18', total: 11900000, reserva: 'Reserva de dominio', entrego: 'No entregó usado', pagos: [
      ['20/10', 'Seña', 1500000, 'Transferencia', 'pagada'],
      ['05/11', 'Saldo contado', 6400000, 'Transferencia', 'pagada'],
      ['05/11', 'Cuota 1 de 2', 2000000, 'Pagaré', 'vencida'],
      ['05/12', 'Cuota 2 de 2', 2000000, 'Pagaré', 'futura']] },
    { id: 'v3', comprador: 'Valeria Soto', tel: '351 ••• 3385', auto: 'onix20', total: 15500000, reserva: '', entrego: 'No entregó usado', pagos: [
      ['12/11', 'Seña', 1500000, 'Transferencia', 'pagada'],
      ['17/11', 'Saldo contado', 7000000, 'Transferencia', 'semana'],
      ['17/12', 'Cuota 1 de 3', 2333000, 'Cheque · Banco Galicia · 17/12', 'futura'],
      ['17/01', 'Cuota 2 de 3', 2333000, 'Cheque · Banco Galicia · 17/01', 'futura'],
      ['17/02', 'Cuota 3 de 3', 2334000, 'Pagaré', 'futura']] },
    { id: 'v4', comprador: 'Lucía Benítez', tel: '353 ••• 8820', auto: '', autoTxt: 'Renault Sandero 2017', total: 12600000, reserva: 'Prenda a favor de la agencia', entrego: 'Chevrolet Corsa 2008 · tomado en $ 2.900.000', pagos: [
      ['10/08', 'Seña', 1000000, 'Efectivo', 'pagada'],
      ['15/08', 'Usado entregado (Chevrolet Corsa 2008)', 2900000, 'Usado', 'pagada'],
      ['15/08', 'Saldo contado', 2700000, 'Transferencia', 'pagada'],
      ['15/09', 'Cuota 1 de 6', 1000000, 'Pagaré', 'pagada'],
      ['15/10', 'Cuota 2 de 6', 1000000, 'Pagaré', 'vencida'],
      ['15/11', 'Cuota 3 de 6', 1000000, 'Pagaré', 'semana'],
      ['15/12', 'Cuota 4 de 6', 1000000, 'Pagaré', 'futura'],
      ['15/01', 'Cuota 5 de 6', 1000000, 'Pagaré', 'futura'],
      ['15/02', 'Cuota 6 de 6', 1000000, 'Pagaré', 'futura']] }
  ],

  // Caja: cuentas, categorías propias y movimientos. Ganancia del mes = ingresos − egresos del 1 a hoy.
  caja: {
    cuentas: [['Efectivo', 4250000], ['Banco', 18640000], ['Mercado Pago', 610000]],
    categorias: ['Ventas', 'Señas', 'Compra de unidades', 'Preparación', 'Publicidad', 'Sueldos', 'Papeles', 'Otros'],
    movimientos: [
      ['13/11', 'Pintura paragolpes de la Toro', 'Preparación', 'Banco', -420000],
      ['13/11', 'Gestoría · transferencia del Gol', 'Papeles', 'Efectivo', -350000],
      ['12/11', 'Adelanto de sueldos', 'Sueldos', 'Efectivo', -2000000],
      ['12/11', 'Seña del Onix · Valeria Soto', 'Señas', 'Banco', 1500000],
      ['11/11', 'Service y cubiertas de la Ranger', 'Preparación', 'Banco', -780000],
      ['10/11', 'Saldo del Cronos · Diego Rossi', 'Ventas', 'Efectivo', 4800000],
      ['08/11', 'Pauta en Meta', 'Publicidad', 'Mercado Pago', -1200000],
      ['07/11', 'Lavado y detallado del Clio', 'Preparación', 'Efectivo', -180000],
      ['06/11', 'Compra del Renault Clio 2015', 'Compra de unidades', 'Banco', -6900000],
      ['05/11', 'Saldo del Gol · Paula Medina', 'Ventas', 'Banco', 6400000],
      ['04/11', 'Seña del Cronos · Diego Rossi', 'Señas', 'Banco', 1000000],
      ['03/11', 'Venta de la Saveiro 2015 · contado', 'Ventas', 'Banco', 9800000]
    ],
    meses: [
      { mes: 'Octubre', ingresos: 52300000, egresos: 44100000, cats: [['Compra de unidades', 26800000], ['Preparación', 5100000], ['Sueldos', 6200000], ['Publicidad', 3600000], ['Papeles', 1400000], ['Otros', 1000000]],
        movs: [['28/10', 'Venta de la Kangoo 2018', 'Ventas', 'Banco', 12400000], ['22/10', 'Compra del Peugeot Partner 2020', 'Compra de unidades', 'Banco', -12900000], ['20/10', 'Seña del Gol · Paula Medina', 'Señas', 'Banco', 1500000], ['15/10', 'Pauta en Meta', 'Publicidad', 'Mercado Pago', -1200000], ['05/10', 'Sueldos de septiembre', 'Sueldos', 'Banco', -6200000]] },
      { mes: 'Septiembre', ingresos: 47800000, egresos: 41900000, cats: [['Compra de unidades', 24500000], ['Preparación', 4300000], ['Sueldos', 6200000], ['Publicidad', 3400000], ['Papeles', 1500000], ['Otros', 2000000]],
        movs: [['26/09', 'Venta de la Ecosport 2016', 'Ventas', 'Banco', 13100000], ['18/09', 'Compra de la Toyota Hilux 2018', 'Compra de unidades', 'Banco', -24500000], ['10/09', 'Venta del Corsa 2010', 'Ventas', 'Efectivo', 5200000], ['05/09', 'Sueldos de agosto', 'Sueldos', 'Banco', -6200000]] },
      { mes: 'Agosto', ingresos: 39600000, egresos: 35200000, cats: [['Compra de unidades', 19800000], ['Preparación', 3900000], ['Sueldos', 6200000], ['Publicidad', 3000000], ['Papeles', 1300000], ['Otros', 1000000]],
        movs: [['15/08', 'Venta del Sandero 2017 · Lucía Benítez', 'Ventas', 'Transferencia', 2700000], ['10/08', 'Seña del Sandero', 'Señas', 'Efectivo', 1000000], ['05/08', 'Sueldos de julio', 'Sueldos', 'Banco', -6200000]] }
    ]
  },

  // Concesionarios amigos: comparten stock y se reparten la comisión cuando uno vende el auto del otro.
  amigos: [
    { id: 'sur', nombre: 'Autos del Sur', zona: 'Villa María', contacto: 'Gustavo', nosQuedamos: 3, seQuedan: 3, desde: 'agosto' },
    { id: 'norte', nombre: 'Norte Usados', zona: 'Río Cuarto', contacto: 'Marcela', nosQuedamos: 4, seQuedan: 3, desde: 'octubre' }
  ],
  stockAmigos: [
    { amigo: 'sur', modelo: 'Volkswagen Vento 2.0 TSI', anio: 2017, km: 98000, precio: 21500000, invertido: 19200000, minimo: 2.5 },
    { amigo: 'sur', modelo: 'Toyota Corolla XEi', anio: 2019, km: 72000, precio: 24900000, invertido: 22300000, minimo: 3 },
    { amigo: 'sur', modelo: 'Chevrolet S10 LTZ 4x4', anio: 2018, km: 130000, precio: 31800000, invertido: 28900000, minimo: 3 },
    { amigo: 'sur', modelo: 'Fiat Argo Drive', anio: 2020, km: 41000, precio: 15900000, invertido: 14100000, minimo: 2.5 },
    { amigo: 'norte', modelo: 'Ford EcoSport Titanium', anio: 2018, km: 88000, precio: 16800000, invertido: 14900000, minimo: 3 },
    { amigo: 'norte', modelo: 'Peugeot 2008 Allure', anio: 2019, km: 67000, precio: 19300000, invertido: 17200000, minimo: 3 },
    { amigo: 'norte', modelo: 'Renault Duster Privilege', anio: 2017, km: 105000, precio: 15200000, invertido: 13400000, minimo: 2.5 }
  ],

  metricas: {
    semanas: ['22/9', '29/9', '6/10', '13/10', '20/10', '27/10', '3/11', '10/11'],
    consultas: [52, 61, 58, 66, 71, 69, 78, 84],
    primeraRespuestaMin: [95, 88, 74, 41, 12, 4, 2, 1],
    senas: [3, 4, 3, 4, 5, 6, 6, 7],
    ventas: [2, 3, 3, 3, 4, 5, 5, 6],
    embudo: [['Consultas', 318], ['Visita o prueba', 74], ['Seña', 24], ['Venta', 19]],
    perdida: [['Precio', 34], ['Compró en otra agencia', 26], ['Financiación', 18], ['Tasación baja', 13], ['Dejó de responder', 9]],
    asistente: { atendidas: 318, primera: '1 min', pasadas: 74, seguimientos: 212, visitas: 46, fueraHorario: 41 }
  },

  equipo: [
    { id: 'lucas', nombre: 'Lucas', asignados: 92, primera: '2 min', visitas: 28, senas: 9, ventas: 7 },
    { id: 'sofia', nombre: 'Sofía', asignados: 84, primera: '3 min', visitas: 24, senas: 8, ventas: 6 },
    { id: 'diego', nombre: 'Diego', asignados: 64, primera: '11 min', visitas: 7, senas: 3, ventas: 3 },
    { id: 'martin', nombre: 'Martín', asignados: 78, primera: '6 min', visitas: 15, senas: 4, ventas: 3 }
  ],

  // Configuración del asistente
  bitacora: [
    ['09:14', 'Recibió un audio de Romina Paz', 'Lo transcribió: quiere la Hilux con $ 12 M de entrega.', 'c2'],
    ['08:55', 'Respondió a Javier Luna', 'Le explicó que la Ranger está en el taller y ofreció avisarle.', 'c3'],
    ['08:40', 'Pasó a Gabriel Ortiz a Sofía', 'Puntaje 81. Aviso al grupo de WhatsApp «Ventas».', 'c8'],
    ['08:30', 'Mandó el seguimiento del día 7', 'A Gabriel Ortiz, por la Amarok.', 'c8'],
    ['08:10', 'Respondió a Carla Díaz', 'Precio del Clio con los datos del stock.', 'c5'],
    ['ayer 22:51', 'Pasó a Pablo Ríos a Lucas', 'Puntaje 86. Agendó la prueba de manejo de hoy a las 10.', 'c1'],
    ['ayer 22:41', 'Mandó fotos del 208', 'Desde el stock, a Pablo Ríos.', 'c1']
  ],
  prompt: `Sos el asistente de ventas de ${'Agencia Ejemplo'}, una agencia de autos usados de Córdoba.

Cómo hablás
- En castellano de Argentina, de vos, cordial y corto. Sin signos de apertura de pregunta.
- Nunca inventes precios ni datos: todo sale del stock cargado.

Qué hacés
- Contestás si el auto sigue disponible, con precio, km y fotos.
- Preguntás para cuándo lo busca, cómo paga y si entrega un usado.
- Si entrega un usado, pedís fotos y km para tasarlo.
- Con puntaje 80 o más, invitás a la agencia y avisás al equipo.

Qué no hacés
- No confirmás precio final ni descuentos: eso lo cierra un vendedor.
- Si es un reclamo, pasás la conversación a una persona.`,
  conexiones: [
    ['WhatsApp de la agencia', 'API oficial de Meta. El asistente contesta desde el número de la agencia.', true],
    ['Grupo de WhatsApp «Ventas»', 'Ahí llega la ficha cuando un interesado pasa los 80 puntos.', true],
    ['Instagram', 'Mensajes directos de la cuenta de la agencia.', true],
    ['Mercado Libre', 'Preguntas de las publicaciones.', false],
    ['Telegram', 'Otra forma de avisarle al equipo.', false],
    ['Correo', 'Resumen diario y fichas por mail.', false],
    ['Google Calendar', 'Visitas y pruebas de manejo en el calendario de cada vendedor.', false],
    ['Otro sistema', 'Mandar la ficha a un sistema propio de la agencia.', false]
  ],

  // Patentes inventadas para la demo (formato nuevo desde 2016; las de antes, formato viejo).
  patentes: {
    gol18: 'AC 482 KD', '208_20': 'AE 115 PR', hilux18: 'AC 907 TZ', onix20: 'AE 340 JM', cronos21: 'AF 228 LB', ranger17: 'AB 615 HX',
    kangoo19: 'AD 774 SN', etios18: 'AC 351 WQ', amarok16: 'PEX 482', clio15: 'OKR 905', toro19: 'AD 129 FV', partner20: 'AE 563 GC'
  }
};
