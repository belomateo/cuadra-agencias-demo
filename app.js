// Demo navegable de Cuadra · Agencias. Sin backend: todo sale de datos.js y se guarda en el navegador.
(function () {
  const D = window.DATOS;
  const CLAVE = 'cuadra-agencias-demo-v3';
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plata = (n) => (n < 0 ? '− ' : '') + '$ ' + Math.round(Math.abs(n)).toLocaleString('es-AR');
  const millones = (n) => '$ ' + (n / 1e6).toLocaleString('es-AR', { maximumFractionDigits: 1 }) + ' M';
  const ahora = () => new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });
  const copia = (o) => JSON.parse(JSON.stringify(o));
  const auto = (id) => D.stock.find((a) => a.id === id);
  const nombreAuto = (a) => (a ? `${a.marca} ${a.modelo} ${a.anio}` : 'Sin definir');
  const vend = (id) => (D.vendedores.find((v) => v.id === id) || { nombre: 'Sin asignar' }).nombre;
  const primerNombre = (n) => String(n).split(' ')[0];
  const UMBRAL = 80;

  // ---------- Estado (se guarda en el navegador) ----------
  const inicial = () => ({
    tamano: 'mediana', chatSel: 'c2', filtro: 'todos', busca: '', papelSel: 'p1', stockSub: 'lista', plataSub: 'caja', cfgSub: 'bitacora',
    intVista: 'lista', intFiltro: 'todos', tipo: 'todos', parados: false, ronda: 0, simuladas: 0, buscaAmigos: '', amigoSel: 'sur',
    buscaDeudor: '', deudorSel: 'v2', mesSel: 'Octubre', catFiltro: 'Todas',
    chats: copia(D.chats), interesados: copia(D.interesados), perdidos: copia(D.perdidos), pedidos: copia(D.pedidos), agente: [], avisados: {}, listos: [], papeles: copia(D.papeles), cobros: copia(D.cobros),
    movimientos: copia(D.caja.movimientos), categorias: copia(D.caja.categorias), prompt: D.prompt, conexiones: copia(D.conexiones),
    tasa: { marca: 'Fiat', modelo: 'Palio', anio: 2014, km: 110000, estado: 'Bueno' }
  });
  let S;
  try { S = Object.assign(inicial(), JSON.parse(localStorage.getItem(CLAVE)) || {}); } catch (e) { S = inicial(); }
  S._escribiendo = null;
  // Autos cargados en la demo: viven en el navegador y se suman al stock de ejemplo.
  (S.autosNuevos || []).forEach((a) => { D.stock.unshift(a); D.patentes[a.id] = a.patente; });
  // Autos que en la demo terminaron la preparación: pasan a disponibles.
  S.listos.forEach((id) => { const a = auto(id); if (a) a.estado = 'Disponible'; });
  D.preparacion = D.preparacion.filter((p) => !S.listos.includes(p.auto));
  // Enlace por plan: ...?plan=chica | mediana | grande
  const planUrl = (location.search.match(/[?&]plan=(chica|mediana|grande)\b/) || [])[1];
  if (planUrl) S.tamano = planUrl;
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) { /* sin almacenamiento: la demo sigue igual */ } };

  // ---------- Pestañas y tamaños (máximo 8; Configuración y Equipo van en la ruedita) ----------
  const NIVEL = { chica: 1, mediana: 2, grande: 3 };
  const TABS = [
    { id: 'inicio', t: 'Inicio', n: 1 },
    { id: 'conversaciones', t: 'Conversaciones', corto: 'Chats', n: 1 },
    { id: 'interesados', t: 'Interesados', n: 1 },
    { id: 'stock', t: 'Stock y tasación', corto: 'Stock', n: 1 },
    { id: 'coincidencias', t: 'Coincidencias', n: 1 },
    { id: 'papeles', t: 'Papeles y entrega', corto: 'Papeles', n: 2 },
    { id: 'plata', t: 'Caja y cobros', corto: 'Plata', n: 2 },
    { id: 'metricas', t: 'Métricas', n: 2 }
  ];
  const visibles = () => TABS.filter((t) => t.n <= NIVEL[S.tamano]);
  const visible = (id) => visibles().some((t) => t.id === id);
  const BAJADA = {
    interesados: 'Ordenados por puntaje: arriba, los que están listos para comprar', stock: 'Unidades, preparación, tasación y concesionarios amigos',
    papeles: 'Los papeles de cada venta y del usado que entrega el cliente', plata: 'La caja a tu manera, lo que te deben y los meses anteriores',
    metricas: 'El asistente y los vendedores, y lo que quedó pendiente en cada panel', coincidencias: 'Los que pidieron un auto que no tenías, cruzados con lo que entra al stock', configuracion: 'Lo que hace el asistente, cómo habla y con qué se conecta'
  };

  // Grilla 2x2: cada pestaña llena un cuadro distinto (rota y se repite); la activa llena los cuatro.
  function iso(px, trazo, lleno, llenos) {
    const c = [[0, 0], [55, 0], [0, 55], [55, 55]];
    return `<svg width="${px}" height="${px}" viewBox="0 0 100 100" aria-hidden="true">${c.map(([x, y], i) => llenos.includes(i)
      ? `<rect x="${x}" y="${y}" width="45" height="45" fill="${lleno}"/>`
      : `<rect x="${x + 4}" y="${y + 4}" width="37" height="37" fill="none" stroke="${trazo}" stroke-width="8"/>`).join('')}</svg>`;
  }
  const icono = (tab, on, px = 18) => on ? iso(px, '#fff', '#FF6B3D', [0, 1, 2, 3]) : iso(px, '#0F1B3A', '#1F3F8F', [TABS.indexOf(tab) % 4]);
  const logo = (h) => `<svg height="${h}" viewBox="0 0 420 100" aria-hidden="true">${iso(100, '#EEF1F4', '#FF6B3D', [3]).replace(/<svg[^>]*>/, '<g>').replace('</svg>', '</g>')}<text x="118" y="80" font-family="Work Sans" font-weight="700" font-size="96" fill="#EEF1F4" textLength="296" lengthAdjust="spacingAndGlyphs">cuadra</text></svg>`;
  $('#logo').innerHTML = logo(26);

  // ---------- Piezas ----------
  const foto = (a, cls = '') => a && !a.sinFoto ? `<img class="${cls}" src="assets/autos/${a.id}.jpg" alt="${esc(nombreAuto(a))}" loading="lazy" decoding="async">` : `<span class="sin-foto ${cls}">Sin foto</span>`;
  const COLORES = ['#1F3F8F', '#C2502A', '#2E6E5E', '#5B6478', '#8A5A1F', '#0F1B3A'];
  function avatar(nombre, px = 42) {
    const ini = String(nombre).split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
    const c = COLORES[[...String(nombre)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % COLORES.length];
    return `<span class="avatar" style="width:${px}px;height:${px}px;background:${c}">${esc(ini)}</span>`;
  }
  const chip = (txt, cls = '') => `<span class="chip ${cls}">${esc(txt)}</span>`;
  const patente = (id) => (D.patentes[id] ? `<span class="patente">${esc(D.patentes[id])}</span>` : '');
  const patenteTxt = (txt) => (txt ? `<span class="patente">${esc(txt)}</span>` : '');
  function avance(n, etiqueta) {
    const c = [[0, 0], [55, 0], [0, 55], [55, 55]];
    const svg = `<svg width="16" height="16" viewBox="0 0 100 100" aria-hidden="true">${c.map(([x, y], k) => k < n
      ? `<rect x="${x}" y="${y}" width="45" height="45" fill="${k === n - 1 ? '#FF6B3D' : '#1F3F8F'}"/>`
      : `<rect x="${x + 5}" y="${y + 5}" width="35" height="35" fill="none" stroke="#0F1B3A" stroke-opacity=".35" stroke-width="10"/>`).join('')}</svg>`;
    return `<span class="avance" title="${n} de 4">${svg}<span>${esc(etiqueta)}</span></span>`;
  }
  const tira = (items) => `<div class="tira">${items.map(([l, v, h, alerta]) => `<${h ? `a href="${h}"` : 'div'} class="tira-item ${alerta ? 'alerta' : ''}"><b>${v}</b><span>${l}</span></${h ? 'a' : 'div'}>`).join('')}</div>`;
  const temperatura = (p) => (p >= UMBRAL ? ['Caliente', 'na'] : p >= 50 ? ['Tibio', ''] : ['Frío', 'gr']);
  const puntajeChip = (p) => `<span class="puntaje-chip ${p >= UMBRAL ? 'caliente' : p >= 50 ? 'tibio' : 'frio'}" title="Puntaje">${p}</span>`;
  const subtabs = (actual, items, attr) => `<div class="subtabs" role="tablist">${items.map(([k, l]) => `<button role="tab" aria-selected="${actual === k}" data-${attr}="${k}" class="${actual === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const dato = (k, v) => `<div class="dato"><span>${k}</span><span>${esc(v)}</span></div>`;
  // Íconos de la parte de chats, de trazo fino como los de WhatsApp Web.
  const svg = (d, px = 22) => `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICO = { lupa: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 18), mas: svg('<path d="M12 5v14M5 12h14"/>', 24), atras: svg('<path d="M20 12H5m6-7-7 7 7 7"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.01"/>'), cerrar: svg('<path d="M6 6l12 12M18 6 6 18"/>'), nuevo: svg('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', 16),
    prueba: svg('<path d="M8 5v14l11-7z"/>', 14), enviar: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 20.9 12 3.4 3.6v6.6l12.5 1.8-12.5 1.8z"/></svg>' };

  function aviso(txt) {
    const el = $('#aviso');
    el.textContent = txt; el.classList.add('on');
    clearTimeout(aviso.t); aviso.t = setTimeout(() => el.classList.remove('on'), 2800);
  }
  function modal(html) { const c = $('#capa'); c.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`; c.classList.add('on'); const f = c.querySelector('input,select,button'); if (f) f.focus(); }
  function cerrarModal() { $('#capa').classList.remove('on'); }
  $('#capa').addEventListener('click', (e) => { if (e.target.id === 'capa' || e.target.closest('[data-cerrar]')) cerrarModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarModal(); });

  // ---------- Cálculos ----------
  const seguirHoy = () => S.interesados.filter((i) => i.hoy && !i.seguimientos[[1, 3, 7].indexOf(i.hoy)]);
  const sinResponder = () => S.chats.filter((c) => c.estado === 'sin_responder');
  const listos = () => S.interesados.filter((i) => i.puntaje >= UMBRAL && i.etapa !== 'sena').sort((a, b) => b.puntaje - a.puntaje);
  const papelesRojos = () => S.papeles.filter((p) => p.pasos.some((x) => x[1] === 'problema') || p.atrasada);
  const pagosTodos = () => S.cobros.flatMap((v) => v.pagos.map((p, k) => ({ v, p, k })));
  const deuda = (v) => v.pagos.filter((p) => p[4] !== 'pagada').reduce((s, p) => s + p[2], 0);
  const teDeben = () => S.cobros.reduce((s, v) => s + deuda(v), 0);
  const vencido = () => pagosTodos().filter(({ p }) => p[4] === 'vencida');
  const semana = () => pagosTodos().filter(({ p }) => p[4] === 'semana');
  const ingresos = () => S.movimientos.filter((m) => m[4] > 0).reduce((s, m) => s + m[4], 0);
  const egresos = () => S.movimientos.filter((m) => m[4] < 0).reduce((s, m) => s - m[4], 0);
  const ganancia = () => ingresos() - egresos();
  const prepTotal = (p) => p.trabajos.reduce((s, t) => s + t[1], 0);
  const parados = () => D.stock.filter((a) => a.dias > 60 && a.estado === 'Disponible');
  // Coincidencias: pedidos de autos que no había, contra el stock. Mismo modelo, año en el rango y hasta 10 % arriba del presupuesto.
  const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  const encaja = (a, p) => norm(a.marca) === norm(p.marca) && norm(a.modelo).split(' ')[0] === norm(p.modelo).split(' ')[0]
    && a.anio >= p.desde && a.anio <= p.hasta && a.precio <= p.presupuesto * 1.1;
  // Cada auto (el que entró hace menos, primero) con los que lo pidieron, del que preguntó hace menos al que preguntó hace más.
  const cruce = (estado) => D.stock.filter((a) => a.estado === estado).sort((x, y) => x.dias - y.dias)
    .map((a) => ({ a, quienes: S.pedidos.filter((p) => encaja(a, p)).sort((x, y) => x.dias - y.dias) })).filter((x) => x.quienes.length);
  const porAvisar = () => new Set(cruce('Disponible').flatMap((x) => x.quienes.filter((p) => !S.avisados[p.id]).map((p) => p.id))).size;
  const hace = (d) => (d === 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`);
  const busca = (p) => `${p.marca} ${p.modelo} ${p.desde === p.hasta ? p.desde : p.desde + ' a ' + p.hasta}`;

  // ---------- Vistas ----------
  const V = {};

  // ----- Inicio: los 4 cuadros -----
  V.inicio = () => {
    const med = NIVEL[S.tamano] >= 2;
    const L = listos(), pa = porAvisar();
    const disp = D.stock.filter((a) => a.estado === 'Disponible').length;
    const prep = D.preparacion;
    const totalPrep = prep.reduce((s, p) => s + prepTotal(p), 0);
    const cuadro = (n, titulo, href, cuerpo) => `<${href ? `a href="${href}"` : 'div'} class="cuadro c${n}">
      <div class="cuadro-cab">${iso(18, '#0F1B3A', n === 4 ? '#0F1B3A' : '#1F3F8F', [n - 1])}<span>${titulo}</span>${href ? '<span class="ir" aria-hidden="true">→</span>' : ''}</div>${cuerpo}</${href ? 'a' : 'div'}>`;
    const c1 = cuadro(1, 'Listos para comprar', '#/interesados/calientes', `<b class="cuadro-num">${L.length}</b><span class="cuadro-sub">con puntaje de ${UMBRAL} o más</span>
      <div class="cuadro-lista">${L.slice(0, 3).map((i) => `<div class="cl-fila">${foto(auto(i.auto), 'mini')}<span class="cl-txt"><b>${esc(i.nombre)}</b><span>${esc(auto(i.auto).modelo)} · ${i.entrega === 'No entrega' ? 'no entrega usado' : 'entrega ' + esc(i.entrega)}</span></span>${puntajeChip(i.puntaje)}</div>`).join('') || '<p class="vacio">Nadie todavía.</p>'}</div>`);
    const c2 = cuadro(2, 'Stock', '#/stock/lista', `<b class="cuadro-num">${disp}</b><span class="cuadro-sub">disponibles de ${D.stock.length} unidades</span>
      <div class="cuadro-lista"><span class="lbl">Lo que más preguntan</span>${D.categorias.map(([c, p]) => `<div class="barra-cat"><span>${c}</span><div><i style="width:${p * 2.2}%"></i></div><b>${p} %</b></div>`).join('')}</div>`);
    const c3 = cuadro(3, 'En preparación', '#/stock/preparacion', `<b class="cuadro-num">${prep.length}</b><span class="cuadro-sub">autos · ${plata(totalPrep)} invertido</span>
      <div class="cuadro-lista">${prep.map((p) => `<div class="cl-fila">${foto(auto(p.auto), 'mini')}<span class="cl-txt"><b>${esc(auto(p.auto).marca)} ${esc(auto(p.auto).modelo)}</b><span>${esc(p.estado)} · ${esc(p.trabajos.map((t) => t[0].split(' ')[0].toLowerCase()).join(', '))}</span></span><b class="cl-plata">${plata(prepTotal(p))}</b></div>`).join('')}</div>`);
    const c4 = cuadro(4, 'Ganancia del mes', visible('plata') ? '#/plata/caja' : '', `<b class="cuadro-num grande">${plata(ganancia())}</b><span class="cuadro-sub">del 1 al 14 de ${D.mes} · se renueva cada mes</span>
      <div class="cuadro-lista"><div class="cl-par"><span>Entró</span><b>${plata(ingresos())}</b></div><div class="cl-par"><span>Salió</span><b>${plata(egresos())}</b></div>${med ? `<div class="cl-par"><span>Te deben</span><b>${millones(teDeben())}</b></div>` : ''}</div>`);
    const tareas = [
      ...seguirHoy().map((i) => [`Seguimiento del día ${i.hoy} a ${i.nombre}`, nombreAuto(auto(i.auto)), '#/interesados', chip('Seguir', 'na')]),
      ...sinResponder().map((c) => [`${c.nombre} espera respuesta`, c.mensajes[c.mensajes.length - 1].txt, '#/conversaciones/' + c.id, chip('Sin responder', 'ro')]),
      ...(pa ? [[`${pa} ${pa === 1 ? 'cliente espera' : 'clientes esperan'} que les avises`, 'Pidieron un auto que no tenías y ya entró', '#/coincidencias', chip('Coincidencias', 'na')]] : []),
      ...(med ? S.papeles.filter((p) => p.pasos.some((x) => x[1] === 'problema')).map((p) => [`${nombreAuto(auto(p.auto))}: papeles con problema`, p.alerta || 'Revisar el paso marcado', '#/papeles/' + p.id, chip('Papeles', 'ro')]) : []),
      ...(med ? S.papeles.filter((p) => p.atrasada).map((p) => [`Papeles de ${p.comprador}: ${p.atrasada} días`, 'El turno en el registro sigue sin fecha', '#/papeles/' + p.id, chip('Atrasado', 'na')]) : []),
      ...(med ? vencido().map(({ v, p }) => [`Cuota vencida de ${v.comprador}`, `${p[1]} · ${plata(p[2])}`, '#/plata/cobros', chip('Vencida', 'ro')]) : []),
      ...parados().map((a) => [`${nombreAuto(a)}: ${a.dias} días en stock`, 'Revisá el precio o volvé a publicarla', '#/stock/lista', chip('Parada', 'gr')])
    ];
    return `<div class="saludo-linea"><h2 class="saludo">Buen día, ${esc(D.usuario.nombre)}</h2><span class="mono">${esc(D.hoy)} · ${esc(D.agencia)}</span></div>
    <section class="cuadros" aria-label="Resumen en cuatro cuadros">${c1}${c2}${c3}${c4}</section>
    <div class="inicio-grid">
      <section class="caja"><div class="cab-caja"><h2>Para hacer hoy</h2><span class="mono">${tareas.length} cosas · en orden de urgencia</span></div>
        ${tareas.map(([t, d, h, c]) => `<a class="fila tarea" href="${h}"><span class="txt"><b>${esc(t)}</b><br><span class="mono">${esc(d)}</span></span>${c}</a>`).join('') || '<p class="vacio">Nada pendiente. Bien ahí.</p>'}</section>
      <section class="caja"><div class="cab-caja"><h2>Hoy en la agencia</h2><span class="mono">4 visitas</span></div>
        <div class="fila"><span class="hora">10:00</span><span class="txt"><b>Prueba de manejo</b> · Peugeot 208 · Pablo Ríos</span>${chip('Lucas')}</div>
        <div class="fila"><span class="hora">12:00</span><span class="txt"><b>Tasación</b> · Palio 2014 que entrega Pablo</span>${chip('Diego')}</div>
        <div class="fila"><span class="hora">16:00</span><span class="txt"><b>Visita</b> · Toyota Hilux · Romina Paz</span>${chip('Sofía')}</div>
        <div class="fila"><span class="hora">18:00</span><span class="txt"><b>Retirar</b> · Ranger del Taller Ruiz</span>${chip('Martín')}</div>
        <a class="btn sec" href="#/stock/tasar" style="margin-top:14px">Tasar un usado</a></section>
    </div>`;
  };

  // ----- Conversaciones -----
  const RESPUESTAS_DIA = { 1: 'Hola {n}, cómo va? Te escribo por el {a}. Querés que te pase más fotos o te venís a verlo?', 3: 'Hola {n}, seguís buscando el {a}? Si querés te armo el precio financiado.', 7: 'Hola {n}, el {a} todavía está en el salón. Si ya no lo buscás, avisame así no te molesto.' };

  function responderConStock(txt) {
    const t = txt.toLowerCase();
    const anio = (t.match(/20\d\d/) || [])[0];
    const candidatos = D.stock.filter((a) => t.includes(a.modelo.toLowerCase().split(' ')[0]));
    const a = candidatos.find((x) => !anio || String(x.anio) === anio) || candidatos[0];
    if (!a) return { txt: 'Hola, gracias por escribir. Ese modelo ahora no lo tenemos. Querés que te pase los que tenemos parecidos?', auto: '' };
    if (a.estado === 'Vendida' || a.estado === 'Señada') {
      const alt = D.stock.filter((x) => x.estado === 'Disponible' && x.tipo === a.tipo && Math.abs(x.precio - a.precio) < 5e6).slice(0, 2);
      return { txt: `Hola, gracias por escribir. El ${a.marca} ${a.modelo} ${a.anio} ya está ${a.estado.toLowerCase()}. Tenemos ${alt.map((x) => `${x.marca} ${x.modelo} ${x.anio} a ${plata(x.precio)}`).join(' y ')}. Te paso fotos?`, auto: alt[0] ? alt[0].id : '' };
    }
    return { txt: `Hola, buenas. Sí, sigue disponible: ${a.marca} ${a.modelo} ${a.version} ${a.anio}, ${a.km.toLocaleString('es-AR')} km, ${a.combustible.toLowerCase()}, a ${plata(a.precio)}. Está en el salón. Lo pagarías contado o financiado?`, auto: a.id };
  }

  function listaChats() {
    const f = S.filtro, q = S.busca.toLowerCase();
    return S.chats.filter((c) => (f === 'todos' || (f === 'sin_responder' && c.estado === 'sin_responder') || (f === 'calientes' && c.ficha.puntaje >= UMBRAL) || (f === 'asistente' && c.estado === 'asistente'))
      && (!q || c.nombre.toLowerCase().includes(q) || c.mensajes.some((m) => String(m.txt).toLowerCase().includes(q))));
  }
  const previa = (m) => m.tipo === 'foto' || m.tipo === 'fotoCliente' ? '📷 Foto' : m.tipo === 'audio' ? `🎤 Audio (${m.dur})` : m.txt;

  function itemChat(c) {
    const ult = [...c.mensajes].reverse().find((m) => m.de !== 'sis') || c.mensajes[c.mensajes.length - 1];
    const pref = ult.de === 'asis' ? 'Asistente: ' : '';
    const tilde = ult.de === 'asis' || ult.de === 'vend' ? `<span class="tilde ${ult.leido !== false ? 'leido' : ''}" aria-hidden="true">✓✓</span> ` : '';
    return `<button class="wa-chat ${c.id === S.chatSel ? 'on' : ''}" data-chat="${c.id}">${avatar(c.nombre, 49)}
      <span class="med"><span class="linea1"><b>${esc(c.nombre)}</b><span class="h ${c.noLeidos ? 'nueva' : ''}">${esc(c.hora)}</span></span>
      <span class="linea1"><span class="ult">${tilde}${esc(pref + previa(ult))}</span><span class="der">${puntajeChip(c.ficha.puntaje)}${c.noLeidos ? `<span class="burbuja-n">${c.noLeidos}</span>` : ''}</span></span></span></button>`;
  }

  // cola: primera burbuja de una tanda del mismo que escribe (lleva la puntita, como en WhatsApp).
  function burbuja(m, cola) {
    if (m.de === 'sis') return `<div class="msg-sis">${esc(m.txt)}<span>${esc(m.hora)}</span></div>`;
    const cls = m.de === 'cli' ? 'cli' : m.de === 'asis' ? 'asis' : 'yo';
    const tilde = m.de === 'cli' ? '' : `<span class="tilde ${m.leido !== false ? 'leido' : ''}" aria-label="${m.leido !== false ? 'Leído' : 'Enviado'}">✓✓</span>`;
    let cuerpo = esc(m.txt);
    if (m.tipo === 'foto') cuerpo = `<span class="msg-foto">${foto(auto(m.auto))}</span>${m.txt ? `<span class="pie">${esc(m.txt)}</span>` : ''}`;
    if (m.tipo === 'fotoCliente') cuerpo = `<span class="msg-foto cliente"><span aria-hidden="true">📷</span><span>${esc(m.txt)}</span></span>`;
    if (m.tipo === 'audio') cuerpo = `<span class="msg-audio"><span class="play" aria-hidden="true">▶</span><span class="onda" aria-hidden="true">${'<i></i>'.repeat(26)}</span><span class="dur">${esc(m.dur)}</span></span><span class="transcripcion"><b>Transcripción</b> ${esc(m.txt)}</span>`;
    return `<div class="msg ${cls} ${cola ? 'cola' : ''} ${m.tipo ? 'con-' + m.tipo : ''}">${m.de === 'asis' && cola ? '<span class="por">Respondido por el asistente</span>' : ''}${cuerpo}<span class="meta">${esc(m.hora)}${tilde}</span></div>`;
  }
  function burbujas(c, escribiendo) {
    let fecha = '', antes = '';
    return c.mensajes.map((m) => {
      const sep = m.fecha !== fecha ? `<span class="fecha-sep">${esc(m.fecha)}</span>` : '';
      const cola = !!sep || m.de !== antes; fecha = m.fecha; antes = m.de;
      return sep + burbuja(m, cola);
    }).join('') + (escribiendo ? '<div class="escribiendo"><i></i><i></i><i></i></div>' : '');
  }

  function fichaChat(c) {
    const f = c.ficha, a = auto(f.auto), [temp, tc] = temperatura(f.puntaje);
    const n = { Consulta: 1, 'Visita o prueba': 2, 'Seña': 3 }[f.etapa] || 1;
    const u = f.usadoDet, p = S.pedidos.find((x) => x.chat === c.id);
    return `<div class="ficha-top">${avatar(c.nombre, 88)}<div><h3>${esc(c.nombre)}</h3><span class="mono">${esc(c.tel)} · ${esc(c.canal)}</span></div></div>
      <section class="ficha-bloque"><div class="puntaje"><b>${f.puntaje}</b><div class="puntaje-der"><div class="barra-p"><div style="width:${f.puntaje}%"></div><span style="left:${UMBRAL}%"></span></div><span class="mono">${chip(temp, tc)} pasa a un vendedor desde ${UMBRAL}</span></div></div></section>
      <section class="ficha-bloque"><span class="lbl">Le interesa</span>${a ? `<div class="auto-mini">${foto(a)}<span><b>${esc(nombreAuto(a))}</b><br><span class="mono">${plata(a.precio)} · ${a.km.toLocaleString('es-AR')} km</span><br>${patente(a.id)}</span></div>` : '<p class="mono">Todavía no eligió</p>'}</section>
      <section class="ficha-bloque"><span class="lbl">Qué busca</span>${dato('Presupuesto', f.presupuesto || '—')}${dato('Cómo paga', f.pago)}${dato('Entrega', f.anticipo || '—')}${dato('Cuotas', f.cuotas || '—')}${dato('Para cuándo', f.plazo || '—')}</section>
      ${p ? `<section class="ficha-bloque"><span class="lbl">Pidió sin stock</span>${dato('Busca', busca(p))}${dato('Hasta', plata(p.presupuesto))}${dato('Aviso', S.avisados[p.id] ? 'Enviado ' + S.avisados[p.id] : 'Pendiente')}<a class="btn sec chico" href="#/coincidencias" style="margin-top:8px">Ver en Coincidencias</a></section>` : ''}
      <section class="ficha-bloque"><span class="lbl">Usado que entrega</span>${u ? `${dato('Auto', u.desc)}${dato('Kilómetros', u.km)}${dato('Estado', u.estado)}${dato('Fotos', u.fotos ? u.fotos + ' recibidas' : 'Ninguna todavía')}${dato('Tasación', u.tasacion)}<a class="btn sec chico" href="#/stock/tasar" style="margin-top:8px">Tasar este usado</a>` : '<p class="mono">No entrega usado</p>'}</section>
      <section class="ficha-bloque"><span class="lbl">La persona</span>${dato('Zona', f.zona || '—')}${dato('Llegó por', f.origen || c.canal)}${dato('Primera consulta', f.primera || '—')}</section>
      <section class="ficha-bloque"><span class="lbl">Etapa y vendedor</span><div class="dato"><span>Etapa</span><span>${avance(n, f.etapa)}</span></div>
        <div class="dato"><span>Vendedor</span><span><select data-vend="${c.id}" aria-label="Vendedor">${['', ...D.vendedores.map((v) => v.id)].map((id) => `<option value="${id}" ${id === f.vendedor ? 'selected' : ''}>${id ? vend(id) : 'Sin asignar'}</option>`).join('')}</select></span></div></section>
      <section class="ficha-bloque"><label class="lbl" for="nota-${c.id}">Notas</label><textarea id="nota-${c.id}" class="nota-txt" data-nota="${c.id}" rows="2" placeholder="Algo para recordar de esta persona">${esc(f.notas || '')}</textarea></section>
      <section class="ficha-bloque"><span class="lbl">Historial</span><ol class="historial">${(f.historial || []).map(([h, t]) => `<li><span class="mono">${esc(h)}</span>${esc(t)}</li>`).join('')}</ol></section>`;
  }

  V.conversaciones = (param) => {
    if (param && S.chats.some((c) => c.id === param)) S.chatSel = param;
    const c = S.chats.find((x) => x.id === S.chatSel);
    if (c && c.noLeidos && param) { c.noLeidos = 0; guardar(); }
    const filtros = [['todos', 'Todos'], ['sin_responder', 'Sin responder'], ['calientes', `Calientes ${UMBRAL}+`], ['asistente', 'Asistente']];
    let banda = '';
    if (c) {
      if (c.estado === 'prueba') banda = `<div class="banda"><span><b>Modo prueba.</b> Escribí como comprador: contesta el asistente de verdad, con el stock de la agencia.</span><span class="banda-btns"><button class="btn chico" data-accion="prueba-reiniciar">Empezar de nuevo</button><button class="btn sec chico" data-accion="prueba-clave">Cambiar clave</button></span></div>`;
      else if (c.estado === 'asistente' && c.ficha.puntaje >= UMBRAL) banda = `<div class="banda caliente"><span><b>Puntaje ${c.ficha.puntaje}: listo para comprar.</b> El asistente lo invitó a la agencia y le avisó al equipo.</span><span class="banda-btns"><button class="btn chico" data-accion="tomar">Contesto yo desde este número</button><button class="btn chico na" data-accion="derivar">Pasar a un vendedor</button></span></div>`;
      else if (c.estado === 'asistente') banda = `<div class="banda"><span>El asistente está atendiendo esta conversación.</span><button class="btn chico" data-accion="tomar">Tomar la conversación</button></div>`;
      else if (c.estado === 'atendido') banda = `<div class="banda tomada"><span>La atendés vos desde el número de la agencia. El asistente está apagado en este chat.</span><button class="btn sec chico" data-accion="devolver">Devolver al asistente</button></div>`;
      else if (c.estado === 'derivado') banda = `<div class="banda tomada"><span>La ficha se le mandó a <b>${esc(vend(c.ficha.vendedor))}</b>, que le escribe desde su número. El asistente está en pausa.</span><button class="btn sec chico" data-accion="devolver">Devolver al asistente</button></div>`;
      else banda = `<div class="banda"><span>Esperando respuesta.</span><button class="btn chico na" data-accion="asistir">Que conteste el asistente</button></div>`;
    }
    const escribe = c && S._escribiendo === c.id;
    const estado = c && (escribe ? 'escribiendo…' : { asistente: 'Atiende el asistente', derivado: 'Lo sigue ' + vend(c.ficha.vendedor), sin_responder: 'Sin responder', atendido: 'Lo atendés vos', prueba: 'Vos sos el comprador' }[c.estado] || c.canal);
    return `<div class="wa ${param ? 'abierto' : ''}" id="wa">
      <section class="wa-lista" aria-label="Chats">
        <div class="wa-cab"><div class="wa-titulo"><h2>Chats</h2><span class="wa-acciones"><button class="wa-pill" data-accion="simular">${ICO.nuevo}Nueva consulta</button><button class="wa-pill" data-accion="prueba">${ICO.prueba}Modo prueba</button></span></div>
          <label class="wa-buscar">${ICO.lupa}<input id="buscar" placeholder="Buscar un chat o un mensaje" value="${esc(S.busca)}" aria-label="Buscar"></label>
          <div class="wa-filtros">${filtros.map(([k, l]) => `<button data-filtro="${k}" class="${S.filtro === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        <div class="wa-chats" id="chats">${listaChats().map(itemChat).join('') || '<p class="vacio">No hay chats con ese filtro.</p>'}</div>
      </section>
      <section class="wa-centro" aria-label="Chat">${c ? `
        <div class="wa-centro-cab"><button class="wa-ico volver" data-accion="volver" aria-label="Volver a la lista">${ICO.atras}</button>
          <button class="wa-quien" data-accion="ficha" aria-label="Info. del contacto">${avatar(c.nombre, 40)}<span class="med"><b>${esc(c.nombre)}</b><small class="${escribe ? 'escribe' : ''}">${esc(estado)}</small></span></button>
          ${puntajeChip(c.ficha.puntaje)}<button class="wa-ico ver-ficha" data-accion="ficha" aria-label="Info. del contacto">${ICO.info}</button></div>
        <div class="wa-msgs" id="msgs">${burbujas(c, escribe)}</div>
        ${banda}
        <div class="wa-pie">
          <div class="wa-rapidas" id="rapidas"><button class="rapida-accion" data-accion="mandar-fotos">📷 Mandar fotos del auto</button><button class="rapida-accion" data-accion="mandar-seguimiento">↻ Mandar seguimiento</button>${D.respuestasRapidas.map((r) => `<button data-rapida="${esc(r)}">${esc(r)}</button>`).join('')}</div>
          <form class="wa-escribir" id="escribir"><button type="button" class="wa-ico" data-accion="rapidas" aria-label="Fotos, seguimiento y respuestas rápidas">${ICO.mas}</button><input id="texto" placeholder="Escribí un mensaje" autocomplete="off" aria-label="Mensaje"><button class="wa-enviar" aria-label="Enviar">${ICO.enviar}</button></form>
        </div>`
      : '<div class="wa-vacio"><b>Elegí un chat</b><span>O tocá «Nueva consulta» para ver al asistente en acción.</span></div>'}</section>
      <aside class="wa-ficha" aria-label="Info. del contacto">${c ? `<div class="wa-ficha-cab"><button class="wa-ico" data-accion="ficha" aria-label="Cerrar">${ICO.cerrar}</button><b>Info. del contacto</b></div><div class="wa-ficha-cuerpo">${fichaChat(c)}</div>` : ''}</aside>
    </div>`;
  };

  function agregarInteresado(c) {
    if (S.interesados.some((i) => i.chat === c.id)) return;
    const etapa = c.ficha.etapa === 'Seña' ? 'sena' : c.ficha.etapa === 'Visita o prueba' ? 'visita' : 'consulta';
    S.interesados.unshift({ id: 'i' + c.id, nombre: c.nombre, chat: c.id, auto: c.ficha.auto || 'gol18', puntaje: c.ficha.puntaje, entrega: c.ficha.usadoDet ? c.ficha.usadoDet.desc : 'No entrega', proximo: 'Visita mañana 17:00', etapa, vendedor: c.ficha.vendedor, dias: 0, seguimientos: [false, false, false] });
  }

  const NUEVOS = [['Martina Gómez', '351 ••• 5530'], ['Federico Álvarez', '351 ••• 8812'], ['Lorena Quiroga', '358 ••• 4407']];
  function simularConsulta() {
    const [nombre, tel] = NUEVOS[S.simuladas % NUEVOS.length];
    S.simuladas++;
    const id = 'sim' + Date.now();
    const c = { id, nombre, tel, canal: 'WhatsApp', hora: ahora(), noLeidos: 1, estado: 'sin_responder', caliente: false,
      ficha: { puntaje: 35, auto: '', pago: 'A confirmar', usado: 'A confirmar', etapa: 'Consulta', vendedor: '', zona: 'Córdoba capital', origen: 'Anuncio de Instagram', primera: 'hoy ' + ahora(), presupuesto: 'A confirmar', anticipo: 'A confirmar', cuotas: 'A confirmar', plazo: 'A confirmar', usadoDet: null, notas: '', historial: [['hoy ' + ahora(), 'Primera consulta por el Gol']] },
      mensajes: [{ de: 'cli', txt: 'buenas sigue disponible el gol 2018?', hora: ahora(), fecha: 'Hoy' }] };
    S.chats.unshift(c); S.chatSel = id; S.filtro = 'todos'; S.busca = '';
    guardar(); location.hash = '#/conversaciones/' + id; aviso('Entró una consulta nueva por WhatsApp');
    const paso = (ms, fn) => setTimeout(() => { fn(); guardar(); if (location.hash.startsWith('#/conversaciones')) render(); }, ms);
    paso(700, () => { S._escribiendo = id; });
    paso(2000, () => {
      const r = responderConStock(c.mensajes[0].txt);
      S._escribiendo = null; c.noLeidos = 0; c.estado = 'asistente';
      c.mensajes.push({ de: 'asis', txt: r.txt, hora: ahora(), fecha: 'Hoy' }, { de: 'asis', tipo: 'foto', auto: r.auto, txt: 'Así está hoy en el salón.', hora: ahora(), fecha: 'Hoy' });
      Object.assign(c.ficha, { auto: r.auto, puntaje: 55 });
    });
    paso(4400, () => { c.mensajes.push({ de: 'cli', tipo: 'audio', dur: '0:14', txt: 'Sí, lo quiero financiado. Tengo un Corsa 2012 para dejar y mañana a la tarde puedo pasar.', hora: ahora(), fecha: 'Hoy' }); S._escribiendo = id; });
    paso(6400, () => {
      S._escribiendo = null;
      const orden = ranking().slice(0, 2).map((v) => v.id);
      const v = orden[S.ronda % orden.length]; S.ronda++;
      c.mensajes.push({ de: 'asis', txt: `Buenísimo. Te espero mañana a las 17 en la agencia para que lo veas y lo pruebes, te atiende ${vend(v)}. Traé el Corsa así te lo tasamos en el momento.`, hora: ahora(), fecha: 'Hoy' },
        { de: 'sis', txt: `Puntaje 84: listo para comprar. Se avisó al grupo de WhatsApp «Ventas» y se asignó a ${vend(v)}.`, hora: ahora(), fecha: 'Hoy' });
      Object.assign(c.ficha, { puntaje: 84, pago: 'Financiado', usado: 'Chevrolet Corsa 2012', etapa: 'Visita o prueba', vendedor: v, presupuesto: 'Hasta $ 12 M', anticipo: 'El Corsa + efectivo', cuotas: 'A definir', plazo: 'Esta semana',
        usadoDet: { desc: 'Chevrolet Corsa 2012', km: 'A confirmar', estado: 'A revisar', fotos: 0, tasacion: 'En la visita' } });
      c.ficha.historial.push(['hoy ' + ahora(), 'Mandó un audio: financiado, entrega un Corsa'], ['hoy ' + ahora(), `Puntaje 84 · aviso al grupo «Ventas» · ${vend(v)}`]);
      c.caliente = true; agregarInteresado(c);
      aviso(`Puntaje 84: se le avisó al equipo y quedó en Interesados con ${vend(v)}`);
    });
  }

  // ----- Modo prueba: vos escribís como comprador y contesta el asistente de verdad (IA por OpenRouter) -----
  // La clave NO va en el codigo (el repo es publico): se pega una vez y queda solo en este navegador.
  const CLAVE_OR = 'cuadra-openrouter-key', MODELO_OR = 'openai/gpt-4o-mini';
  function promptAgente() {
    const disp = D.stock.filter((a) => a.estado === 'Disponible')
      .map((a) => `- ${a.marca} ${a.modelo} ${a.version} ${a.anio}, ${a.km.toLocaleString('es-AR')} km, ${a.combustible || ''}, ${plata(a.precio)}`).join('\n');
    const otros = D.stock.filter((a) => a.estado !== 'Disponible').map((a) => `- ${a.marca} ${a.modelo} ${a.anio}: ${a.estado.toLowerCase()}`).join('\n');
    return `Sos el asistente de WhatsApp de ${D.agencia}, una agencia de autos usados de Córdoba. Le contestás a compradores que escriben por un auto.

CÓMO TENÉS QUE ESCRIBIR
- Español rioplatense, de vos, cálido y directo, como un vendedor con experiencia.
- Mensajes cortos: máximo 3 frases. Una sola pregunta por mensaje.
- No uses los signos de apertura (¿ ¡). Como mucho un emoji cada tanto.

LA ESTRUCTURA DE LA CHARLA (seguila en orden)
1. Respondé lo que te preguntan con los datos del stock: modelo, versión, año, kilómetros y precio. Si el auto no está o ya se vendió, decilo y ofrecé hasta 2 parecidos del stock.
2. Calificá, de a una pregunta: si lo paga contado o financiado; si entrega un usado (cuál, año y kilómetros); para cuándo lo necesita.
3. Cuando ya sabés eso, ofrecé que venga a verlo o a probarlo, con dos horarios concretos (por ejemplo, mañana a las 11 o a las 17).
4. Si acepta, confirmá día y hora, decile que lo atiende un vendedor del equipo y que traiga el usado si entrega uno, para tasarlo en el momento.

REGLAS QUE NO SE ROMPEN
- Nunca inventes autos, precios, tasas, cuotas exactas, descuentos ni tasaciones. Si te preguntan algo que no sabés, decí que un vendedor se lo confirma en la visita.
- No negocies el precio. Si pide descuento, decí que eso lo ve el vendedor cuando venga.
- Si pide hablar con una persona, se enoja o es un reclamo, decile que ya le pasás la conversación a un vendedor del equipo.
- Si te preguntan si sos una persona o un bot, decí la verdad: sos el asistente virtual de la agencia y un vendedor sigue la charla cuando haga falta.

STOCK DISPONIBLE HOY
${disp}

NO DISPONIBLES (no los ofrezcas)
${otros}`;
  }
  function claveOR(nueva) {
    let k = ''; try { k = localStorage.getItem(CLAVE_OR) || ''; } catch (e) { /* sin almacenamiento */ }
    if (!k || nueva) {
      k = (window.prompt('Modo prueba: pegá tu clave de OpenRouter (queda guardada solo en este navegador)') || '').trim();
      if (k) try { localStorage.setItem(CLAVE_OR, k); } catch (e) { /* sin almacenamiento */ }
    }
    return k;
  }
  function abrirPrueba(reiniciar) {
    if (!claveOR()) { aviso('Sin la clave no puede contestar el asistente'); return; }
    let c = S.chats.find((x) => x.id === 'prueba');
    if (c && reiniciar) { S.chats = S.chats.filter((x) => x !== c); c = null; }
    if (!c) {
      c = { id: 'prueba', nombre: 'Modo prueba', tel: 'vos sos el comprador', canal: 'Simulación', hora: ahora(), noLeidos: 0, estado: 'prueba', caliente: false,
        ficha: { puntaje: 0, auto: '', pago: 'A confirmar', usado: 'A confirmar', etapa: 'Consulta', vendedor: '', zona: '—', origen: 'Modo prueba', primera: 'hoy ' + ahora(), presupuesto: '', anticipo: '', cuotas: '', plazo: '', usadoDet: null, notas: '', historial: [] },
        mensajes: [{ de: 'sis', txt: 'Modo prueba: escribí como si fueras un comprador (por ejemplo «hola, sigue disponible el 208?»). Te contesta el asistente de la agencia.', hora: ahora(), fecha: 'Hoy' }] };
      S.chats.unshift(c);
    }
    S.chatSel = 'prueba'; S.filtro = 'todos'; S.busca = ''; guardar(); location.hash = '#/conversaciones/prueba'; render();
  }
  async function contestarPrueba(c) {
    const historial = c.mensajes.filter((m) => m.de === 'cli' || m.de === 'asis').map((m) => ({ role: m.de === 'cli' ? 'user' : 'assistant', content: String(m.txt) }));
    S._escribiendo = c.id; render();
    let txt;
    try {
      const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + claveOR(), 'Content-Type': 'application/json', 'X-Title': 'Cuadra demo' },
        body: JSON.stringify({ model: MODELO_OR, temperature: 0.6, max_tokens: 220, messages: [{ role: 'system', content: promptAgente() }, ...historial.slice(-20)] }),
      });
      const j = await r.json();
      txt = r.ok ? (j.choices && j.choices[0] && j.choices[0].message.content || '').replace(/[¿¡]/g, '').trim() : '';
      if (!r.ok) aviso(r.status === 401 ? 'La clave de OpenRouter no anda: tocá «Cambiar clave»' : 'El asistente no pudo contestar (' + r.status + ')');
    } catch (e) { aviso('Sin conexión con el asistente'); }
    S._escribiendo = null;
    if (txt) { c.mensajes.push({ de: 'asis', txt, hora: ahora(), fecha: 'Hoy' }); c.hora = ahora(); }
    guardar(); if (location.hash.startsWith('#/conversaciones')) render();
  }

  function enviar(txt) {
    const c = S.chats.find((x) => x.id === S.chatSel);
    if (!c || !txt.trim()) return;
    if (c.estado === 'prueba') {
      c.mensajes.push({ de: 'cli', txt: txt.trim().slice(0, 600), hora: ahora(), fecha: 'Hoy' }); guardar();
      contestarPrueba(c); return;
    }
    const m = { de: 'vend', txt: txt.trim().slice(0, 1000), hora: ahora(), fecha: 'Hoy', leido: false };
    c.mensajes.push(m); if (c.estado !== 'derivado') c.estado = 'atendido'; c.hora = m.hora; guardar(); render();
    setTimeout(() => { m.leido = true; guardar(); if (location.hash.startsWith('#/conversaciones')) render(); }, 1400);
  }

  // ----- Interesados -----
  const ETAPAS = [['consulta', 'Consulta'], ['visita', 'Visita o prueba de manejo'], ['sena', 'Seña']];
  function tarjetaInteresado(i) {
    const a = auto(i.auto);
    const n = { consulta: 1, visita: 2, sena: 3 }[i.etapa];
    const seg = [1, 3, 7].map((d, k) => `<span class="${i.seguimientos[k] ? 'hecho' : i.hoy === d ? 'hoy' : ''}">Día ${d}${i.seguimientos[k] ? ' ✓' : i.hoy === d ? ' · hoy' : ''}</span>`).join('');
    const sig = { consulta: 'Pasar a visita', visita: 'Pasar a seña', sena: 'Vendido' }[i.etapa];
    return `<article class="tarjeta ${i.puntaje >= UMBRAL ? 'caliente' : ''}"><div class="t1">${foto(a, 'mini')}<span class="quien"><b>${esc(i.nombre)}</b><span class="mono">${esc(nombreAuto(a))}</span></span>${puntajeChip(i.puntaje)}</div>
      <div class="t2">${avance(n, ['', 'Consulta', 'Visita o prueba', 'Seña'][n])}${patente(i.auto)}</div>
      <span class="mono">${i.vendedor ? 'Vendedor: ' + esc(vend(i.vendedor)) : 'Sin vendedor'} · ${i.entrega === 'No entrega' ? 'no entrega usado' : 'entrega ' + esc(i.entrega)}</span>
      ${i.etapa !== 'sena' ? `<div class="seguim" title="Seguimiento si deja de responder">${seg}</div>` : ''}
      <div class="acciones"><button class="btn chico" data-avanzar="${i.id}">${sig}</button><button class="btn sec chico" data-perder="${i.id}">Se perdió</button></div></article>`;
  }
  V.interesados = (param) => {
    if (param === 'calientes') S.intFiltro = 'calientes';
    const hoy = seguirHoy();
    const motivos = {};
    S.perdidos.forEach((p) => { motivos[p.motivo] = (motivos[p.motivo] || 0) + 1; });
    const filtroOk = (i) => S.intFiltro === 'todos' || (S.intFiltro === 'calientes' && i.puntaje >= UMBRAL) || (S.intFiltro === 'tibios' && i.puntaje >= 50 && i.puntaje < UMBRAL) || (S.intFiltro === 'frios' && i.puntaje < 50);
    const lista = S.interesados.filter(filtroOk).sort((a, b) => b.puntaje - a.puntaje);
    const cuenta = (f) => S.interesados.filter((i) => f(i.puntaje)).length;
    const cabecera = `<div class="barra-filtros">${subtabs(S.intFiltro, [['todos', `Todos (${S.interesados.length})`], ['calientes', `Calientes ${UMBRAL}+ (${cuenta((p) => p >= UMBRAL)})`], ['tibios', `Tibios 50 a 79 (${cuenta((p) => p >= 50 && p < UMBRAL)})`], ['frios', `Fríos (${cuenta((p) => p < 50)})`]], 'intfiltro')}
      <div class="vista-toggle" role="group" aria-label="Vista"><button data-intvista="lista" class="${S.intVista === 'lista' ? 'on' : ''}">Lista</button><button data-intvista="etapas" class="${S.intVista === 'etapas' ? 'on' : ''}">Por etapa</button></div></div>`;
    const filas = lista.map((i) => {
      const a = auto(i.auto); const [temp, tc] = temperatura(i.puntaje);
      return `<div class="int-fila ${i.puntaje >= UMBRAL ? 'caliente' : ''}">
        <div class="int-auto">${foto(a, 'mini')}<span><b>${esc(i.nombre)}</b><span class="mono">${esc(nombreAuto(a))}</span></span></div>
        <div class="int-puntaje">${puntajeChip(i.puntaje)}${chip(temp, tc)}</div>
        <div class="int-dato"><span class="lbl">Entrega</span><b>${esc(i.entrega)}</b></div>
        <div class="int-dato"><span class="lbl">Próximo paso</span><b>${esc(i.proximo)}</b></div>
        <div class="int-dato"><span class="lbl">Vendedor</span><b>${esc(i.vendedor ? vend(i.vendedor) : 'Sin asignar')}</b></div>
        <div class="int-acc">${i.chat ? `<a class="btn sec chico" href="#/conversaciones/${i.chat}">Abrir chat</a>` : ''}<button class="btn sec chico" data-perder="${i.id}" aria-label="Marcar a ${esc(i.nombre)} como perdido">Se perdió</button></div></div>`;
    }).join('') || '<p class="vacio">No hay interesados en este grupo.</p>';
    return `${hoy.length ? `<section class="caja hoy-seguir"><div class="cab-caja"><h2>Seguimientos para hoy</h2>${chip(hoy.length + ' para aprobar', 'na')}</div>
      ${hoy.map((i) => `<div class="fila"><span class="txt"><b>${esc(i.nombre)} · día ${i.hoy}</b><br><span class="mono">«${esc(RESPUESTAS_DIA[i.hoy].replace('{n}', primerNombre(i.nombre)).replace('{a}', auto(i.auto).modelo))}»</span></span><button class="btn chico" data-seguir="${i.id}">Aprobar y enviar</button></div>`).join('')}</section>` : ''}
    <details class="explica"><summary>Cómo funciona el puntaje</summary><div class="explica-cuerpo">
      <p>Cada consulta entra por Conversaciones. El asistente le pone un puntaje de 0 a 100 según cuándo quiere comprar, cómo paga, si entrega un usado y si contesta.</p>
      <ul><li>${chip('Caliente', 'na')} <b>${UMBRAL} o más:</b> el asistente lo invita a la agencia y le avisa al equipo.</li><li>${chip('Tibio')} <b>50 a 79:</b> seguimientos automáticos a los 1, 3 y 7 días.</li><li>${chip('Frío', 'gr')} <b>Menos de 50:</b> un mensaje por mes con novedades.</li></ul></div></details>
    ${cabecera}
    ${S.intVista === 'lista' ? `<section class="int-lista">${filas}</section>` : `<div class="kanban">${ETAPAS.map(([k, t]) => { const l = lista.filter((i) => i.etapa === k); return `<section class="columna"><header><b>${t}</b>${chip(String(l.length), 'gr')}</header>${l.map(tarjetaInteresado).join('') || '<p class="vacio">Nadie en esta etapa.</p>'}</section>`; }).join('')}</div>`}
    <section class="caja perdidos"><div class="cab-caja"><h2>Se perdieron</h2>${chip(S.perdidos.length + ' este mes', 'gr')}</div>
      ${S.perdidos.map((p) => `<div class="fila"><span class="txt"><b>${esc(p.nombre)}</b> · ${esc(nombreAuto(auto(p.auto)))}</span>${chip(p.motivo, 'gr')}</div>`).join('')}
      <p class="nota">Por qué se pierden: ${Object.entries(motivos).map(([m, n]) => `${esc(m)} (${n})`).join(' · ')}</p></section>`;
  };

  // ----- Stock, preparación, tasación y concesionarios amigos -----
  V.stock = (param) => {
    if (['lista', 'preparacion', 'tasar', 'amigos'].includes(param)) S.stockSub = param;
    const sub = subtabs(S.stockSub, [['lista', 'Stock'], ['preparacion', 'En preparación'], ['tasar', 'Tasar un usado'], ['amigos', 'Concesionarios amigos']], 'stocksub');
    if (S.stockSub === 'tasar') return sub + vistaTasar();
    if (S.stockSub === 'preparacion') return sub + vistaPreparacion();
    if (S.stockSub === 'amigos') return sub + vistaAmigos();
    const q = (S.buscaStock || '').toLowerCase();
    const lista = D.stock.filter((a) => (S.tipo === 'todos' || a.tipo === S.tipo) && (!S.parados || a.dias > 60) && (!q || nombreAuto(a).toLowerCase().includes(q)));
    const prom = Math.round(D.stock.reduce((s, a) => s + a.dias, 0) / D.stock.length);
    const cls = { Disponible: 've', Señada: 'na', Vendida: 'gr', 'En preparación': '' };
    const masPreg = [...D.stock].sort((a, b) => b.consultas - a.consultas).slice(0, 3);
    return sub + tira([['Unidades', D.stock.length], ['Días promedio en stock', prom], ['Más de 60 días', D.stock.filter((a) => a.dias > 60).length, '', true], ['Sin publicar', D.stock.filter((a) => !a.publicada.length).length]])
      + `<section class="caja mas-preg"><div><span class="lbl">Lo que más preguntan · por categoría</span><div class="cats">${D.categorias.map(([c, p]) => `<div class="barra-cat"><span>${c}</span><div><i style="width:${p * 2.2}%"></i></div><b>${p} %</b></div>`).join('')}</div></div>
        <div><span class="lbl">Los autos más consultados</span>${masPreg.map((a) => `<div class="cl-fila">${foto(a, 'mini')}<span class="cl-txt"><b>${esc(a.marca)} ${esc(a.modelo)}</b><span>${a.anio}</span></span><b>${a.consultas} consultas</b></div>`).join('')}</div></section>
      <div class="filtros"><input id="buscaStock" placeholder="Buscar marca o modelo" value="${esc(S.buscaStock || '')}" aria-label="Buscar en el stock">
        ${[['todos', 'Todos'], ['auto', 'Autos'], ['camioneta', 'Camionetas'], ['utilitario', 'Utilitarios']].map(([k, l]) => `<button data-tipo="${k}" class="${S.tipo === k ? 'on' : ''}">${l}</button>`).join('')}
        <button data-parados="1" class="${S.parados ? 'on' : ''}">Más de 60 días</button><button class="btn chico agregar-auto" data-accion="agregar-auto">+ Agregar vehículo</button></div>
      <div class="autos">${lista.map((a) => `<article class="auto"><div class="foto">${foto(a)}${chip(a.estado, cls[a.estado])}<span class="dias">${chip(a.dias + ' días', a.dias > 60 ? 'na' : 'gr')}</span></div>
        <div class="info"><b>${esc(a.marca)} ${esc(a.modelo)} ${esc(a.version)}</b><span class="cartel">${plata(a.precio)}</span><span class="mono">${a.anio} · ${a.km.toLocaleString('es-AR')} km · ${esc(a.combustible)} · ${esc(a.donde)}</span>
        ${patente(a.id)}
        <div class="pub">${a.publicada.length ? a.publicada.map((p) => chip(p)).join('') : chip('Sin publicar', 'gr')}</div></div></article>`).join('') || '<p class="vacio">No hay unidades con ese filtro.</p>'}</div>`;
  };

  function vistaPreparacion() {
    const total = D.preparacion.reduce((s, p) => s + prepTotal(p), 0);
    const pendientes = D.preparacion.reduce((s, p) => s + p.trabajos.filter((t) => t[2] !== 'hecho').length, 0);
    const est = { hecho: ['Hecho', 've'], 'en curso': ['En curso', 'na'], falta: ['Falta', 'gr'] };
    return tira([['Autos en preparación', D.preparacion.length], ['Invertido en preparación', plata(total)], ['Trabajos sin terminar', pendientes, '', pendientes > 0]])
      + `<div class="prep-grid">${D.preparacion.map((p) => { const a = auto(p.auto); return `<article class="caja prep">
        <div class="prep-cab">${foto(a, 'prep-foto')}<div><b>${esc(nombreAuto(a))}</b><span class="mono">${esc(p.donde)}</span>${patente(a.id)}</div>${chip(p.estado, 'na')}</div>
        <table><tr><th>Trabajo</th><th class="n">Costo</th><th>Estado</th></tr>${p.trabajos.map((t) => `<tr><td>${esc(t[0])}</td><td class="n">${plata(t[1])}</td><td>${chip(est[t[2]][0], est[t[2]][1])}</td></tr>`).join('')}
        <tr class="total"><td>Invertido en este auto</td><td class="n">${plata(prepTotal(p))}</td><td></td></tr></table></article>`; }).join('')}</div>
      <p class="nota">Cada gasto que se carga acá pasa solo a la Caja, en la categoría Preparación.</p>`;
  }

  function tasar(t) {
    const tipo = /hilux|ranger|amarok|toro|s10|frontier/i.test(t.modelo) ? 'camioneta' : /kangoo|partner|berlingo|fiorino/i.test(t.modelo) ? 'utilitario' : 'auto';
    const base = { auto: 21000000, camioneta: 36000000, utilitario: 19000000 }[tipo];
    const edad = Math.max(0, 2026 - t.anio);
    const kmF = 1 - Math.min(Math.max((t.km - edad * 15000) / 100000 * 0.08, -0.05), 0.15);
    const estF = { 'Muy bueno': 1.04, Bueno: 1, Regular: 0.9 }[t.estado];
    const reventa = Math.round(base * Math.pow(0.9, edad) * kmF * estF / 10000) * 10000;
    const prep = tipo === 'auto' ? 350000 : 550000;
    const margen = Math.round(reventa * 0.12 / 10000) * 10000;
    const toma = reventa - prep - margen;
    const comps = [[-1, 1.15, 0.94, 12], [0, 0.9, 1, 25], [1, 1.05, 1.07, 40]].map(([d, k, p, dias]) => ({ txt: `${t.marca} ${t.modelo} ${t.anio + d} · ${(Math.round(t.km * k / 1000) * 1000).toLocaleString('es-AR')} km`, precio: Math.round(reventa * p / 10000) * 10000, dias }));
    return { reventa, prep, margen, toma, min: Math.round(toma * 0.96 / 10000) * 10000, max: Math.round(toma * 1.04 / 10000) * 10000, comps };
  }
  function vistaTasar() {
    const t = S.tasa, r = tasar(t);
    const marcas = ['Chevrolet', 'Fiat', 'Ford', 'Peugeot', 'Renault', 'Toyota', 'Volkswagen'];
    return `<div class="tasar"><form class="caja" id="tasar"><h2>Datos del usado</h2>
      <div class="campo"><label for="t-marca">Marca</label><select id="t-marca" name="marca">${marcas.map((m) => `<option ${m === t.marca ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
      <div class="campo"><label for="t-modelo">Modelo</label><input id="t-modelo" name="modelo" value="${esc(t.modelo)}"></div>
      <div class="dos"><div class="campo"><label for="t-anio">Año</label><select id="t-anio" name="anio">${Array.from({ length: 18 }, (_, k) => 2025 - k).map((y) => `<option ${y === +t.anio ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
      <div class="campo"><label for="t-km">Kilómetros</label><input id="t-km" name="km" inputmode="numeric" value="${t.km}"></div></div>
      <div class="campo"><label for="t-estado">Estado general</label><select id="t-estado" name="estado">${['Muy bueno', 'Bueno', 'Regular'].map((e) => `<option ${e === t.estado ? 'selected' : ''}>${e}</option>`).join('')}</select></div>
      <button class="btn" style="width:100%">Tasar</button></form>
      <section class="caja"><span class="lbl">Valor de toma sugerido</span><div class="valor-grande">${plata(r.toma)}</div>
        <p class="mono" style="margin-bottom:12px">${esc(t.marca)} ${esc(t.modelo)} ${t.anio} · ${(+t.km).toLocaleString('es-AR')} km · ${esc(t.estado.toLowerCase())}</p>
        <div class="dato"><span>Rango para negociar</span><span>${plata(r.min)} a ${plata(r.max)}</span></div>
        <div class="dato"><span>Reventa estimada</span><span>${plata(r.reventa)}</span></div>
        <div class="dato"><span>Preparación estimada</span><span>${plata(r.prep)}</span></div>
        <div class="dato"><span>Margen de la agencia (12 %)</span><span>${plata(r.margen)}</span></div>
        <h2 style="margin:16px 0 6px;font-size:16px">Comparables</h2>
        ${r.comps.map((c) => `<div class="fila"><span class="txt">${esc(c.txt)}<br><span class="mono">vendido hace ${c.dias} días · ejemplo</span></span><b>${plata(c.precio)}</b></div>`).join('')}
        <div class="acciones" style="margin-top:12px"><button class="btn" data-accion="usar-tasa">Usar como parte de pago</button><button class="btn sec" data-accion="enviar-tasa">Mandarle la tasación al cliente</button></div>
        <p class="nota">Los valores salen de tus ventas y de los comparables que cargás vos.</p></section></div>`;
  }

  function vistaAmigos() {
    const am = (id) => D.amigos.find((x) => x.id === id);
    const q = S.buscaAmigos.toLowerCase();
    const nuestros = D.stock.filter((a) => a.estado === 'Disponible').map((a) => ({ nuestro: true, modelo: `${a.marca} ${a.modelo} ${a.version}`, anio: a.anio, km: a.km, precio: a.precio, a }));
    const deEllos = D.stockAmigos.map((x) => ({ nuestro: false, ...x }));
    const res = [...nuestros, ...deEllos].filter((x) => !q || `${x.modelo} ${x.anio}`.toLowerCase().includes(q)).sort((a, b) => a.precio - b.precio);
    const seQuedan = Math.min(...D.amigos.map((x) => x.seQuedan));
    const sel = am(S.amigoSel) || D.amigos[0];
    const panel = D.stockAmigos.filter((x) => x.amigo === sel.id);
    return `<section class="caja amigos-intro"><p>Compartís tu stock con concesionarios amigos y ves el de ellos. <b>Si vendés un auto de ellos, te quedás con tu porcentaje; si ellos venden uno tuyo, se quedan con el suyo.</b> Siempre es un porcentaje del precio de venta.</p>
        <button class="btn" data-accion="invitar-amigo">Invitar a otro concesionario</button></section>
      <input class="buscador" id="buscaConces" placeholder="Buscar concesionario amigo por nombre, zona o contacto" value="${esc(S.buscaConces || '')}" aria-label="Buscar concesionario amigo">
      <div class="amigos-grid">${D.amigos.filter((x) => !S.buscaConces || `${x.nombre} ${x.zona} ${x.contacto}`.toLowerCase().includes(S.buscaConces.toLowerCase())).map((x) => `<article class="caja amigo"><div class="amigo-cab">${avatar(x.nombre, 40)}<div><b>${esc(x.nombre)}</b><span class="mono">${esc(x.zona)} · ${esc(x.contacto)} · desde ${esc(x.desde)}</span></div></div>
        <div class="comision"><div><span class="lbl">Si vendemos uno de ellos</span><b>nos quedamos ${x.nosQuedamos} %</b></div><div><span class="lbl">Si venden uno nuestro</span><b>se quedan ${x.seQuedan} %</b></div></div>
        <div class="amigo-pie"><span class="mono">${D.stockAmigos.filter((s) => s.amigo === x.id).length} autos compartidos</span><button class="btn sec chico" data-veramigo="${x.id}">Ver cómo lo ve</button></div></article>`).join('') || '<p class="vacio">No hay ningún concesionario con ese nombre.</p>'}</div>
      <section class="caja"><div class="cab-caja"><h2>Buscar en nuestro stock y en el de los amigos</h2><span class="mono">${res.length} autos</span></div>
        <input class="buscador" id="buscaAmigos" placeholder="Por ejemplo: Corolla, S10, 2019" value="${esc(S.buscaAmigos)}" aria-label="Buscar autos">
        <div class="tabla-scroll"><table><tr><th>Auto</th><th>De quién</th><th>Año · km</th><th class="n">Precio</th><th class="n">Para nosotros</th><th class="n">Para ellos</th></tr>
        ${res.map((x) => { const a = x.nuestro ? null : am(x.amigo); const nos = x.nuestro ? x.precio * (1 - seQuedan / 100) : x.precio * a.nosQuedamos / 100; const ellos = x.nuestro ? x.precio * seQuedan / 100 : x.precio - nos;
          return `<tr><td><div class="cl-fila">${x.nuestro ? foto(x.a, 'mini') : '<span class="sin-foto mini">Sin foto</span>'}<b>${esc(x.modelo)}</b></div></td><td>${x.nuestro ? chip('Nuestro', 've') : chip(a.nombre)}</td><td class="mono">${x.anio} · ${x.km.toLocaleString('es-AR')}</td><td class="n">${plata(x.precio)}</td>
          <td class="n">${plata(nos)}<br><span class="mono">${x.nuestro ? 'si lo vende un amigo' : a.nosQuedamos + ' % si lo vendemos'}</span></td><td class="n">${plata(ellos)}<br><span class="mono">${x.nuestro ? seQuedan + ' % de comisión' : 'lo que les queda'}</span></td></tr>`; }).join('')}</table></div></section>
      <section class="caja panel-amigo" id="panel-amigo"><div class="cab-caja"><h2>Así lo ve ${esc(sel.nombre)}</h2>${subtabs(sel.id, D.amigos.map((x) => [x.id, x.nombre]), 'amigo')}</div>
        <p class="mono" style="margin-bottom:12px">Panel que le damos al concesionario amigo. Ve su stock, la red y sus comisiones; nunca tus costos, tus clientes ni tu caja.</p>
        <div class="marco-amigo">
          <div class="ma-top">${logo(20)}<span class="ma-nombre">${esc(sel.nombre)}</span><span class="chip">Concesionario amigo</span></div>
          <div class="ma-cuerpo">${subtabs(S.amigoVista || 'stock', [['stock', 'Mi stock'], ['red', 'Red de agencias'], ['comisiones', 'Mis comisiones']], 'amigovista')}${panelAmigo(sel, panel)}</div>
        </div></section>`;
  }

  // Lo que ve el concesionario amigo en su propio panel (demo).
  function panelAmigo(sel, panel) {
    const vista = S.amigoVista || 'stock';
    if (vista === 'red') {
      const q = (S.buscaRed || '').toLowerCase();
      const otros = D.amigos.filter((x) => x.id !== sel.id);
      const red = [
        ...D.stock.filter((a) => a.estado === 'Disponible').map((a) => ({ modelo: `${a.marca} ${a.modelo} ${a.version}`, anio: a.anio, km: a.km, precio: a.precio, de: D.agencia, a, pct: sel.seQuedan })),
        ...D.stockAmigos.filter((x) => otros.some((o) => o.id === x.amigo)).map((x) => ({ ...x, de: otros.find((o) => o.id === x.amigo).nombre, pct: 3 }))
      ].filter((x) => !q || `${x.modelo} ${x.anio} ${x.de}`.toLowerCase().includes(q)).sort((a, b) => b.precio * b.pct - a.precio * a.pct);
      return `<input class="buscador" id="buscaRed" placeholder="Buscar en la red: marca, modelo, año o agencia" value="${esc(S.buscaRed || '')}" aria-label="Buscar en la red de agencias">
        <div class="red-grid">${red.map((x) => `<article class="red-auto">${x.a ? foto(x.a, 'red-foto') : '<span class="sin-foto red-foto">Sin foto</span>'}
          <div class="red-info"><b>${esc(x.modelo)}</b><span class="mono">${x.anio} · ${x.km.toLocaleString('es-AR')} km · de ${esc(x.de)}</span><span class="cartel chico">${plata(x.precio)}</span>
          <span class="red-gana">Si lo vendés vos: <b>${plata(x.precio * x.pct / 100)}</b> (${x.pct} %)</span>
          <button class="btn sec chico" data-ok="Pedido enviado a ${esc(x.de)}: el auto queda reservado 48 h para tu cliente">Pedir para un cliente</button></div></article>`).join('') || '<p class="vacio">No hay autos con esa búsqueda en la red.</p>'}</div>`;
    }
    if (vista === 'comisiones') {
      const ej = D.stock.find((a) => a.id === 'etios18');
      const filas = [
        ['10/11', `Vendiste el Chevrolet Prisma 2017 de ${D.agencia}`, ej.precio * sel.seQuedan / 100, 'Por cobrar'],
        ['02/11', `${D.agencia} vendió tu Fiat Siena 2016`, -panel[0].precio * sel.nosQuedamos / 100, 'Le pagaste'],
        ['21/10', `Vendiste un auto de otra agencia de la red`, 412000, 'Cobrada'],
        ['05/10', `Vendiste un auto de ${D.agencia}`, 336000, 'Cobrada']];
      const cobrado = filas.filter((f) => f[3] === 'Cobrada').reduce((s, f) => s + f[2], 0);
      const porCobrar = filas.filter((f) => f[3] === 'Por cobrar').reduce((s, f) => s + f[2], 0);
      const pagado = -filas.filter((f) => f[2] < 0).reduce((s, f) => s + f[2], 0);
      return tira([['Cobrado', plata(cobrado)], ['Por cobrar', plata(porCobrar), '', porCobrar > 0], ['Pagado a la red', plata(pagado)]])
        + `<div class="tabla-scroll"><table><tr><th>Fecha</th><th>Qué pasó</th><th class="n">Comisión</th><th>Estado</th></tr>
        ${filas.map((f) => `<tr><td class="mono">${f[0]}</td><td>${esc(f[1])}</td><td class="n ${f[2] > 0 ? 'pos' : 'neg'}">${f[2] > 0 ? '+ ' : ''}${plata(f[2])}</td><td>${chip(f[3], f[3] === 'Cobrada' ? 've' : f[3] === 'Por cobrar' ? 'na' : 'gr')}</td></tr>`).join('')}</table></div>
        <p class="nota">Cada comisión sale del porcentaje acordado entre las dos agencias.</p>`;
    }
    const inv = panel.reduce((s, x) => s + x.invertido, 0), venta = panel.reduce((s, x) => s + x.precio, 0);
    return tira([['Autos en la red', panel.length], ['Invertido', plata(inv)], ['En venta', plata(venta)], ['Margen esperado', plata(venta - inv)]])
      + `<div class="tabla-scroll"><table><tr><th>Auto</th><th class="n">Invertido</th><th class="n">Precio de venta</th><th class="n">Margen</th><th class="n">Comisión mínima</th><th>En la red</th></tr>
      ${panel.map((x) => `<tr><td><b>${esc(x.modelo)}</b> <span class="mono">${x.anio} · ${x.km.toLocaleString('es-AR')} km</span></td><td class="n">${plata(x.invertido)}</td><td class="n">${plata(x.precio)}</td><td class="n">${plata(x.precio - x.invertido)}</td><td class="n">${String(x.minimo).replace('.', ',')} %</td><td>${chip('Compartido', 've')}</td></tr>`).join('')}</table></div>
      <div class="acciones" style="margin-top:12px"><button class="btn" data-ok="Carga fotos, precio, lo invertido y su comisión mínima">+ Cargar un auto</button></div>
      <p class="nota">Lo invertido y el margen los ve solo ${esc(sel.nombre)}. A la red le llega el auto, el precio y la comisión.</p>`;
  }

  // ----- Papeles y entrega -----
  const EST_PAPEL = [['falta', 'Falta', 'gr'], ['pedido', 'Pedido', ''], ['listo', 'Listo', 've'], ['problema', 'Con problema', 'ro']];
  const PASOS_BASE = ['Informe de dominio', 'Libre deuda de patentes y multas', 'Verificación policial', 'Formulario 08', 'Turno en el registro', 'Cédula y título', 'Entrega'];
  function avisoComprador(p) {
    const a = auto(p.auto), n = primerNombre(p.comprador);
    if (p.pasos.some((x) => x[1] === 'problema')) return null;
    const ult = p._ultimo != null ? (p._lista === 'usado' ? p.pasosUsado : p.pasos)[p._ultimo] : [...p.pasos].reverse().find((x) => x[1] === 'listo' || x[1] === 'pedido');
    const modelo = a ? a.modelo : 'auto';
    if (!ult) return `Hola ${n}, arrancamos con los papeles de tu ${modelo}. Te vamos avisando cada paso.`;
    if (ult[1] === 'listo') return `Hola ${n}, ya está listo: ${ult[0].toLowerCase()}. Seguimos con el próximo paso y te avisamos.`;
    if (ult[1] === 'pedido') return `Hola ${n}, ya pedimos ${ult[0].toLowerCase()}. ${ult[3] && ult[3] !== '—' ? 'Fecha: ' + ult[3] + '. ' : ''}Te avisamos apenas esté.`;
    return `Hola ${n}, te contamos cómo van los papeles de tu ${modelo}.`;
  }
  const listaPasos = (pasos, lista) => pasos.map((s, k) => `<div class="paso"><span class="num ${s[1]}">${s[1] === 'listo' ? '✓' : s[1] === 'problema' ? '!' : k + 1}</span>
    <span class="txt"><b>${esc(s[0])}</b><br><span class="mono">${esc(s[2])} · ${esc(s[3])}</span></span>
    <select data-paso="${k}" data-lista="${lista}" aria-label="Estado de ${esc(s[0])}">${EST_PAPEL.map(([v, l]) => `<option value="${v}" ${v === s[1] ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`).join('');
  V.papeles = (param) => {
    if (param && S.papeles.some((p) => p.id === param)) S.papelSel = param;
    const p = S.papeles.find((x) => x.id === S.papelSel) || S.papeles[0];
    const a = auto(p.auto);
    const listos = (x) => x.pasos.filter((s) => s[1] === 'listo').length;
    const estadoVenta = (x) => x.pasos.some((s) => s[1] === 'problema') ? chip('Con problema', 'ro') : x.atrasada ? chip(`Atrasada ${x.atrasada} días`, 'na') : avance(Math.max(1, Math.round(listos(x) / x.pasos.length * 4)), `${listos(x)} de ${x.pasos.length} pasos`);
    const problema = p.pasos.find((s) => s[1] === 'problema');
    const msj = avisoComprador(p);
    return `<div class="papeles">
      <section><div class="cab-caja"><span class="lbl">Ventas en curso</span><button class="btn chico" data-accion="nueva-operacion">+ Nueva operación</button></div>
        ${S.papeles.map((x) => `<button class="venta-item ${x.id === p.id ? 'on' : ''} ${x.pasos.some((s) => s[1] === 'problema') ? 'rojo' : ''}" data-papel="${x.id}"><b>${esc(nombreAuto(auto(x.auto)))}</b><br><span class="mono">${esc(x.comprador)} · seña ${esc(x.fechaSena)}</span><div style="margin-top:6px">${estadoVenta(x)}</div></button>`).join('')}</section>
      <section class="caja"><div class="cab-caja"><h2>${esc(nombreAuto(a))} · ${esc(p.comprador)}</h2>${chip('Entrega ' + p.entrega)}</div>
        ${problema ? `<div class="alerta-roja">${esc(problema[0])} con problema. ${esc(p.alerta || 'Revisalo antes de seguir.')}</div>` : ''}
        ${p.atrasada ? `<div class="alerta-roja suave">Pasaron ${p.atrasada} días desde la seña. Al comprador se le avisa si pasan 7 días sin novedades.</div>` : ''}
        <div class="dos-autos">
          <div class="auto-op">${foto(a, 'op-foto')}<div><span class="lbl">Auto que vendemos</span><b>${esc(nombreAuto(a))}</b>${patente(p.auto)}</div></div>
          <div class="auto-op ${p.usado ? '' : 'vacio-op'}">${p.usado ? `<span class="sin-foto op-foto">Usado</span><div><span class="lbl">Auto que entrega el cliente</span><b>${esc(p.usado.desc)}</b><span class="mono">${esc(p.usado.km)}${p.usado.tomado ? ' · tomado en ' + plata(p.usado.tomado) : ''}</span>${patenteTxt(p.usado.patente)}</div>` : '<div><span class="lbl">Auto que entrega el cliente</span><b>No entrega usado</b></div>'}</div>
        </div>
        <h3 class="sub-h">Papeles del ${esc(a ? a.modelo : 'auto')}</h3>${listaPasos(p.pasos, 'nuestro')}
        ${p.usado ? `<h3 class="sub-h">Papeles del usado (${esc(p.usado.desc)})</h3>${listaPasos(p.pasosUsado, 'usado')}` : ''}
        <h3 class="sub-h">Documentos</h3>
        <div class="docs">${(p.docs || []).map((d) => `<span class="doc"><span class="doc-ic">PDF</span>${esc(d)}</span>`).join('')}<button class="doc agregar" data-accion="agregar-doc">+ Agregar foto o PDF</button></div>
        <div class="acciones" style="margin-top:12px"><button class="btn" data-accion="carpeta">Armar la carpeta en PDF</button><button class="btn sec" data-accion="enviar-carpeta">Mandarla por WhatsApp o mail</button></div>
        <p class="nota">La carpeta junta los datos de la operación, la lista de papeles y las copias de los documentos, lista para imprimir o mandar. El formulario 08 es oficial: va escaneado, no se genera.</p></section>
      <section class="col-aviso"><span class="lbl">Aviso al comprador</span><div class="telefono" style="margin-top:8px"><div class="cab-tel">${esc(D.agencia)}</div><div class="pantalla">
        ${msj ? `<div class="msg cli" style="max-width:100%">${esc(msj)}<span class="meta">${ahora()}</span></div>` : '<div class="msg cli" style="max-width:100%;background:var(--rojo-f)">Con un paso en problema el aviso no sale solo. Lo hablás vos con el comprador.</div>'}
      </div></div>${msj ? '<button class="btn" data-accion="enviar-aviso" style="margin-top:10px;width:100%">Aprobar y enviar</button>' : ''}
      <p class="nota">Sale en cada cambio de estado. Lo aprobás vos, o sale solo si lo activás.</p></section></div>`;
  };
  function abrirCarpeta(p) {
    const a = auto(p.auto);
    const filas = (l) => l.map((s) => `<tr><td>${esc(s[0])}</td><td>${esc(s[2])}</td><td>${esc(s[3])}</td><td>${esc((EST_PAPEL.find((e) => e[0] === s[1]) || [])[1])}</td></tr>`).join('');
    const html = `<!doctype html><html lang="es-AR"><meta charset="utf-8"><title>Carpeta · ${esc(nombreAuto(a))} · ${esc(p.comprador)}</title>
      <style>body{font:14px/1.5 system-ui,sans-serif;color:#0F1B3A;max-width:760px;margin:32px auto;padding:0 20px}h1{font-size:22px;margin:0}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #0F1B3A;padding-bottom:4px}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ccd;padding:6px;text-align:left}.demo{background:#FF6B3D;padding:2px 8px;font:11px monospace;display:inline-block;margin-bottom:10px}button{margin-top:20px;padding:8px 14px}@media print{button{display:none}}</style>
      <h1>Carpeta de la operación</h1><p>${esc(D.agencia)} · ${esc(nombreAuto(a))} · patente ${esc(D.patentes[p.auto] || '')}</p>
      <h2>Comprador</h2><p>${esc(p.comprador)} · DNI ${esc(p.dni || '')} · seña ${esc(p.fechaSena)} · entrega ${esc(p.entrega)}</p>
      <h2>Papeles del auto que vendemos</h2><table><tr><th>Paso</th><th>Quién</th><th>Fecha</th><th>Estado</th></tr>${filas(p.pasos)}</table>
      ${p.usado ? `<h2>Usado que entrega el cliente</h2><p>${esc(p.usado.desc)} · patente ${esc(p.usado.patente)} · ${esc(p.usado.km)}${p.usado.tomado ? ' · tomado en ' + esc(plata(p.usado.tomado)) : ''}</p><table><tr><th>Paso</th><th>Quién</th><th>Fecha</th><th>Estado</th></tr>${filas(p.pasosUsado)}</table>` : ''}
      <h2>Documentos adjuntos</h2><ul>${(p.docs || []).map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
      <button onclick="window.print()">Imprimir o guardar como PDF</button></html>`;
    const w = window.open('', '_blank');
    if (!w) { aviso('El navegador bloqueó la ventana. Permití las ventanas emergentes.'); return; }
    w.document.write(html); w.document.close();
  }

  // ----- Caja y cobros -----
  const EST_PAGO = { pagada: ['Pagada', 've'], semana: ['Vence esta semana', 'na'], vencida: ['Vencida', 'ro'], futura: ['Más adelante', 'gr'] };
  V.plata = (param) => {
    if (['caja', 'cobros', 'meses'].includes(param)) S.plataSub = param;
    const sub = subtabs(S.plataSub, [['caja', 'Caja'], ['cobros', 'Cobros'], ['meses', 'Meses anteriores']], 'platasub');
    if (S.plataSub === 'cobros') return sub + vistaCobros();
    if (S.plataSub === 'meses') return sub + vistaMeses();
    const movs = S.movimientos.filter((m) => S.catFiltro === 'Todas' || m[2] === S.catFiltro);
    return sub + `<section class="ganancia-hero"><div><span class="lbl">Ganancia del mes · del 1 al 14 de ${D.mes}</span><b>${plata(ganancia())}</b><span>Entró ${plata(ingresos())} · salió ${plata(egresos())}. El 1 de cada mes arranca de cero; los meses anteriores quedan guardados.</span></div>${iso(64, '#0F1B3A', '#0F1B3A', [3])}</section>
      ${tira(D.caja.cuentas.map(([c, v]) => [c, plata(v)]))}
      <section class="caja"><div class="cab-caja"><h2>Nuevo movimiento</h2><span class="mono">se suma a la caja de ${D.mes}</span></div>
        <form id="mov" class="form-mov">
          <input name="concepto" placeholder="Concepto (por ejemplo: lavado del Etios)" required aria-label="Concepto" maxlength="80">
          <select name="cat" aria-label="Categoría">${S.categorias.map((c) => `<option>${esc(c)}</option>`).join('')}</select>
          <select name="cuenta" aria-label="Cuenta">${D.caja.cuentas.map(([c]) => `<option>${esc(c)}</option>`).join('')}</select>
          <select name="tipo" aria-label="Tipo"><option value="egreso">Salió plata</option><option value="ingreso">Entró plata</option></select>
          <input name="monto" placeholder="Monto" inputmode="numeric" required aria-label="Monto">
          <button class="btn">Agregar</button></form></section>
      <section class="caja"><div class="cab-caja"><h2>Movimientos de ${D.mes}</h2><span class="mono">${movs.length} movimientos</span></div>
        <div class="cats-edit">${['Todas', ...S.categorias].map((c) => `<button data-cat="${esc(c)}" class="${S.catFiltro === c ? 'on' : ''}">${esc(c)}</button>`).join('')}
          <form id="nueva-cat" class="nueva-cat"><input name="cat" placeholder="+ Categoría propia" aria-label="Nueva categoría" maxlength="30"></form></div>
        <div class="tabla-scroll"><table><tr><th>Fecha</th><th>Concepto</th><th>Categoría</th><th>Cuenta</th><th class="n">Monto</th></tr>
        ${movs.map((m) => `<tr><td class="mono">${esc(m[0])}</td><td>${esc(m[1])}</td><td>${chip(m[2], 'gr')}</td><td>${esc(m[3])}</td><td class="n ${m[4] > 0 ? 'pos' : 'neg'}">${m[4] > 0 ? '+ ' : ''}${plata(m[4])}</td></tr>`).join('') || '<tr><td colspan="5" class="vacio">Sin movimientos en esta categoría.</td></tr>'}</table></div>
        <p class="nota">La caja es tuya: agregá las categorías y cuentas que uses. Los gastos de Preparación y las señas entran solos.</p></section>`;
  };

  function vistaCobros() {
    const q = S.buscaDeudor.toLowerCase();
    const deudores = S.cobros.filter((v) => deuda(v) > 0 && (!q || `${v.comprador} ${v.autoTxt || nombreAuto(auto(v.auto))}`.toLowerCase().includes(q)));
    const v = S.cobros.find((x) => x.id === S.deudorSel) || deudores[0];
    const a = v && auto(v.auto);
    const cuotasDebe = v ? v.pagos.filter((p) => p[4] !== 'pagada' && /cuota/i.test(p[1])).length : 0;
    return tira([['Te deben', plata(teDeben())], ['Vencido', plata(vencido().reduce((s, { p }) => s + p[2], 0)), '', vencido().length > 0], ['Entra esta semana', plata(semana().reduce((s, { p }) => s + p[2], 0))], ['Clientes que deben', S.cobros.filter((x) => deuda(x) > 0).length]])
      + `<div class="cobros-grid"><section class="caja"><input class="buscador" id="buscaDeudor" placeholder="Buscar cliente o auto" value="${esc(S.buscaDeudor)}" aria-label="Buscar cliente">
        ${deudores.map((x) => { const venc = x.pagos.filter((p) => p[4] === 'vencida').length; return `<button class="deudor ${v && x.id === v.id ? 'on' : ''}" data-deudor="${x.id}">${avatar(x.comprador, 36)}<span class="cl-txt"><b>${esc(x.comprador)}</b><span>${esc(x.autoTxt || nombreAuto(auto(x.auto)))}</span></span><span class="deudor-der"><b>${plata(deuda(x))}</b>${venc ? chip(venc + (venc > 1 ? ' vencidas' : ' vencida'), 'ro') : chip('Al día', 've')}</span></button>`; }).join('') || '<p class="vacio">Nadie con ese nombre.</p>'}</section>
      ${v ? `<section class="caja ficha-deudor"><div class="fd-cab">${avatar(v.comprador, 52)}<div><h2>${esc(v.comprador)}</h2><span class="mono">${esc(v.tel)}</span></div><b class="fd-debe">${plata(deuda(v))}<span>te debe</span></b></div>
        <div class="dos-autos"><div class="auto-op">${a ? foto(a, 'op-foto') : '<span class="sin-foto op-foto">Sin foto</span>'}<div><span class="lbl">Compró</span><b>${esc(v.autoTxt || nombreAuto(a))}</b>${a ? patente(a.id) : ''}<span class="mono">Total ${plata(v.total)}</span></div></div>
          <div class="auto-op"><span class="sin-foto op-foto">Usado</span><div><span class="lbl">Entregó</span><b>${esc(v.entrego)}</b>${v.reserva ? chip(v.reserva) : ''}</div></div></div>
        ${tira([['Cuotas que debe', cuotasDebe], ['Vencidas', v.pagos.filter((p) => p[4] === 'vencida').length, '', true], ['Ya pagó', plata(v.total - deuda(v))]])}
        <div class="tabla-scroll"><table><tr><th>Fecha</th><th>Concepto</th><th class="n">Monto</th><th>Medio</th><th>Estado</th><th></th></tr>
        ${v.pagos.map((p, k) => `<tr><td class="mono">${p[0]}</td><td>${esc(p[1])}</td><td class="n">${plata(p[2])}</td><td>${esc(p[3])}</td><td>${chip(EST_PAGO[p[4]][0], EST_PAGO[p[4]][1])}</td>
          <td class="acc-pago">${p[4] !== 'pagada' ? `<button class="btn sec chico" data-pagar="${v.id}:${k}">Marcar pagada</button>` : ''} ${p[4] === 'vencida' ? `<button class="btn chico" data-reclamar="${v.id}:${k}">Avisar</button>` : ''}</td></tr>`).join('')}</table></div>
        <p class="nota">El día anterior a cada cuota el cliente recibe un recordatorio. Es un control interno, no una factura.</p></section>` : ''}</div>`;
  }

  function vistaMeses() {
    const m = D.caja.meses.find((x) => x.mes === S.mesSel) || D.caja.meses[0];
    const max = Math.max(...m.cats.map((c) => c[1]));
    return `${subtabs(m.mes, D.caja.meses.map((x) => [x.mes, x.mes]), 'mes')}
      ${tira([['Entró', plata(m.ingresos)], ['Salió', plata(m.egresos)], ['Ganancia', plata(m.ingresos - m.egresos)]])}
      <div class="metricas-grid"><section class="caja"><h2>En qué se fue la plata · ${m.mes}</h2>${m.cats.map(([c, v]) => `<div class="barra-cat ancha"><span>${c}</span><div><i style="width:${v / max * 100}%"></i></div><b>${plata(v)}</b></div>`).join('')}</section>
      <section class="caja"><h2>Movimientos principales</h2><table>${m.movs.map((x) => `<tr><td class="mono">${x[0]}</td><td>${esc(x[1])}</td><td class="n ${x[4] > 0 ? 'pos' : 'neg'}">${x[4] > 0 ? '+ ' : ''}${plata(x[4])}</td></tr>`).join('')}</table></section></div>`;
  }

  // ----- Métricas -----
  function barras(vals, etiquetas) {
    const max = Math.max(...vals);
    return `<div class="barras">${vals.map((v, k) => `<div class="b ${k === vals.length - 1 ? 'ult' : ''}"><em>${v}</em><div style="height:${Math.max(3, v / max * 100)}%"></div><span>${etiquetas[k]}</span></div>`).join('')}</div>`;
  }
  const ranking = () => [...D.equipo].map((v) => ({ ...v, cierre: v.ventas / v.asignados * 100 })).sort((a, b) => b.cierre - a.cierre);
  V.metricas = () => {
    const M = D.metricas, A = M.asistente, u = M.semanas.length - 1;
    const pend = [
      ['Conversaciones sin responder', sinResponder().length, '#/conversaciones'],
      ['Seguimientos para hoy', seguirHoy().length, '#/interesados'],
      ['Listos para comprar sin vendedor', listos().filter((i) => !i.vendedor).length, '#/interesados/calientes'],
      ['Autos parados (60+ días)', parados().length, '#/stock/lista'],
      ['Autos en preparación', D.preparacion.length, '#/stock/preparacion'],
      ['Papeles trabados', papelesRojos().length, '#/papeles'],
      ['Cuotas vencidas', vencido().length, '#/plata/cobros']];
    return `<div class="metricas-grid">
      <section class="caja"><div class="cab-caja"><h2>El asistente</h2>${chip('Este mes', 'gr')}</div>
        <div class="stat-grid">${[['Consultas atendidas', A.atendidas], ['Primera respuesta', A.primera], ['Pasadas a un vendedor', A.pasadas], ['Seguimientos enviados', A.seguimientos], ['Visitas agendadas', A.visitas], ['Fuera de horario', A.fueraHorario + ' %']].map(([l, v]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div></section>
      <section class="caja"><div class="cab-caja"><h2>Los vendedores</h2>${chip('Este mes', 'gr')}</div>
        <div class="tabla-scroll"><table><tr><th>Vendedor</th><th class="n">1ª respuesta</th><th class="n">Visitas</th><th class="n">Señas</th><th class="n">Ventas</th><th class="n">Cierre</th></tr>
        ${ranking().map((v) => `<tr><td><b>${esc(v.nombre)}</b></td><td class="n">${v.primera}</td><td class="n">${v.visitas}</td><td class="n">${v.senas}</td><td class="n">${v.ventas}</td><td class="n">${v.cierre.toLocaleString('es-AR', { maximumFractionDigits: 1 })} %</td></tr>`).join('')}</table></div></section></div>
      <section class="caja"><div class="cab-caja"><h2>Pendientes de cada panel</h2><span class="mono">tocá para ir</span></div>
        <div class="pend-grid">${pend.map(([l, n, h]) => `<a class="pend ${n ? 'hay' : ''}" href="${h}"><b>${n}</b><span>${l}</span></a>`).join('')}</div></section>
      <div class="metricas-grid">
        <section class="caja"><h2>Consultas por semana</h2>${barras(M.consultas, M.semanas)}</section>
        <section class="caja"><h2>Minutos hasta la primera respuesta</h2>${barras(M.primeraRespuestaMin, M.semanas)}<p class="nota">Antes del asistente eran ${M.primeraRespuestaMin[0]} minutos; ahora, ${M.primeraRespuestaMin[u]}.</p></section>
        <section class="caja embudo"><h2>De la consulta a la venta · último mes</h2>${M.embudo.map(([l, n]) => `<div class="e"><span>${l}</span><div style="width:${Math.max(8, n / M.embudo[0][1] * 100)}%">${n}</div></div>`).join('')}</section>
        <section class="caja"><h2>Por qué se pierden las ventas</h2>${M.perdida.map(([l, p]) => `<div class="dato"><span>${l}</span><span>${p} %</span></div>`).join('')}</section>
      </div>`;
  };

  // ----- Coincidencias: quién pidió un auto que no había, y ya entró -----
  const textoAviso = (p, a) => {
    const [un, lo] = a.tipo === 'auto' ? ['un', 'lo'] : ['una', 'la'];
    return `Hola ${primerNombre(p.nombre)}, cómo va? Te escribo de ${D.agencia}. Nos habías preguntado por ${un} ${p.modelo} y acaba de entrar ${un}: ${[a.marca, a.modelo, a.version, a.anio].filter(Boolean).join(' ')}, ${a.km.toLocaleString('es-AR')} km, a ${plata(a.precio)}. Te paso fotos o venís a ver${lo}?`;
  };
  function filaPedido(p, a) {
    const ok = S.avisados[p.id];
    return `<li class="coin-fila">${avatar(p.nombre, 38)}<span class="coin-quien"><b>${esc(p.nombre)}</b><span class="mono">${esc(busca(p))} · hasta ${millones(p.presupuesto)} · ${esc(p.canal)}</span>${p.nota ? `<span class="coin-nota">${esc(p.nota)}</span>` : ''}</span>
      <span class="coin-cuando ${p.dias <= 7 ? 'reciente' : ''}">Preguntó ${hace(p.dias)}</span>
      <span class="coin-acc">${a ? (ok ? chip('Avisado ' + ok, 've') : `<button class="btn chico" data-avisar="${p.id}" data-auto="${a.id}">Avisarle</button>`) : ''}<button class="btn sec chico" data-pedido="${p.id}">Ver ficha</button></span></li>`;
  }
  V.coincidencias = () => {
    const ya = cruce('Disponible'), pronto = cruce('En preparación');
    const conAuto = new Set(ya.flatMap((x) => x.quienes.map((p) => p.id)));
    const enCamino = new Set(pronto.flatMap((x) => x.quienes.map((p) => p.id)));
    const esperan = S.pedidos.filter((p) => !conAuto.has(p.id) && !enCamino.has(p.id)).sort((x, y) => x.dias - y.dias);
    const cuenta = {};
    S.pedidos.forEach((p) => { const k = `${p.marca} ${p.modelo}`; cuenta[k] = (cuenta[k] || 0) + 1; });
    const n = porAvisar();
    const tarjeta = ({ a, quienes }, listo) => {
      const faltan = quienes.filter((p) => !S.avisados[p.id]).length;
      return `<article class="caja coin ${listo ? '' : 'pronto'}">
        <div class="coin-cab">${foto(a, 'coin-foto')}<span class="coin-auto"><b>${esc(nombreAuto(a))}</b><span class="mono">${esc(a.version)} · ${a.km.toLocaleString('es-AR')} km · ${plata(a.precio)}</span>${patente(a.id)}</span>
          ${listo ? chip('En stock', 've') : chip('En preparación', 'na')}</div>
        <span class="lbl">${listo ? `Coinciden ${quienes.length} ${quienes.length === 1 ? 'pedido' : 'pedidos'}` : `${quienes.length} ${quienes.length === 1 ? 'pedido espera' : 'pedidos esperan'} que salga del taller`} · del más reciente al más viejo</span>
        <ol class="coin-lista">${quienes.map((p) => filaPedido(p, listo ? a : null)).join('')}</ol>
        ${listo ? (faltan > 1 ? `<div class="coin-pie"><button class="btn" data-avisartodos="${a.id}">Avisar a los ${faltan}</button></div>` : '') : `<div class="coin-pie"><button class="btn na" data-listo="${a.id}">Terminó la preparación</button></div>`}</article>`;
    };
    return tira([['Para avisar', n, '', n > 0], ['Pedidos anotados', S.pedidos.length], ['Ya tienen auto', conAuto.size], ['Siguen esperando', S.pedidos.length - conAuto.size]])
      + `<details class="explica"><summary>Cómo funciona</summary><div class="explica-cuerpo">
        <p>Cuando alguien pregunta por un auto que no tenés (o que está en el taller), el asistente lo anota acá: qué modelo busca, de qué años y hasta cuánto paga.</p>
        <p>Cuando cargás uno que coincide, o termina la preparación, aparece arriba con la lista de los que lo pidieron: primero el que preguntó hace menos, después el que preguntó hace más. Coincide si es el mismo modelo, el año está dentro de lo que busca y el precio no pasa en más de un 10 % su presupuesto.</p>
        <p>Vos aprobás el mensaje y el asistente le escribe por donde había consultado.</p></div></details>
      ${ya.length ? `<h2 class="coin-tit">Entraron y alguien los había pedido</h2><div class="coin-grid">${ya.map((x) => tarjeta(x, true)).join('')}</div>` : ''}
      ${pronto.length ? `<h2 class="coin-tit">En preparación, con gente esperando</h2><div class="coin-grid">${pronto.map((x) => tarjeta(x, false)).join('')}</div>` : ''}
      <div class="coin-bajo"><section class="caja"><div class="cab-caja"><h2>Todavía sin auto</h2><span class="mono">${esperan.length} · del más reciente al más viejo</span></div>
          ${esperan.length ? `<ol class="coin-lista">${esperan.map((p) => filaPedido(p, null)).join('')}</ol>` : '<p class="vacio">Todos los pedidos ya tienen auto.</p>'}</section>
        <section class="caja"><h2>Lo más buscado</h2>${Object.entries(cuenta).sort((x, y) => y[1] - x[1]).map(([k, v]) => dato(esc(k), `${v} ${v === 1 ? 'pedido' : 'pedidos'}`)).join('')}
          <p class="nota">Sirve para decidir qué conviene comprar o tomar como parte de pago.</p></section></div>`;
  };
  // Manda el aviso aprobado; si la persona tiene chat, el mensaje queda en la conversación.
  function avisar(p, a, txt) {
    S.avisados[p.id] = ahora();
    const c = p.chat && S.chats.find((x) => x.id === p.chat);
    if (c) {
      c.mensajes.push({ de: 'asis', txt: String(txt).trim().slice(0, 600) || textoAviso(p, a), hora: ahora(), fecha: 'Hoy' });
      c.hora = ahora(); c.ficha.historial.push(['hoy ' + ahora(), `Aviso: entró ${nombreAuto(a)}`]);
      const i = S.interesados.find((x) => x.chat === c.id); if (i) i.proximo = `Avisado: entró ${a.modelo} ${a.anio}`;
    }
    guardar(); aviso(`Aviso enviado a ${p.nombre}`);
  }

  // ----- Equipo: reparto por rendimiento -----
  V.equipo = () => {
    const r = ranking();
    const top = r.slice(0, 2).map((v) => v.id);
    const toca = top[S.ronda % top.length];
    return `<section class="caja reparto"><div><h2>Reparto por rendimiento</h2>
        <p>Los interesados con puntaje de ${UMBRAL} o más van a los dos vendedores que más venden (por % de cierre), turnándose. El resto se reparte parejo entre todos.</p>
        <p class="mono" style="margin-top:6px">El ranking se recalcula cada semana: el que cierra más, recibe los mejores.</p></div>
        <div class="reparto-der">${chip('El próximo caliente va a ' + vend(toca), 'na')}<button class="btn sec" data-accion="pasar-turno">Pasar el turno</button></div></section>
      <section class="caja"><h2>Ranking del mes</h2><div class="tabla-scroll"><table><tr><th>#</th><th>Vendedor</th><th class="n">Interesados</th><th class="n">Ventas</th><th class="n">% de cierre</th><th class="n">1ª respuesta</th><th>Recibe</th></tr>
      ${r.map((v, k) => `<tr><td class="mono">${k + 1}</td><td><b>${esc(v.nombre)}</b></td><td class="n">${v.asignados}</td><td class="n">${v.ventas}</td><td class="n">${v.cierre.toLocaleString('es-AR', { maximumFractionDigits: 1 })} %</td><td class="n">${v.primera}</td><td>${top.includes(v.id) ? chip(`Calientes (${UMBRAL}+)`, 'na') : chip('Ronda pareja', 'gr')}</td></tr>`).join('')}</table></div></section>`;
  };

  // ----- Configuración (ruedita) -----
  V.configuracion = (param) => {
    const grande = NIVEL[S.tamano] >= 3;
    if (['bitacora', 'instrucciones', 'conexiones', 'equipo'].includes(param)) S.cfgSub = param;
    if (S.cfgSub === 'equipo' && !grande) S.cfgSub = 'bitacora';
    const sub = subtabs(S.cfgSub, [['bitacora', 'Bitácora del asistente'], ['instrucciones', 'Instrucciones del asistente'], ['conexiones', 'Conexiones'], ...(grande ? [['equipo', 'Equipo y reparto']] : [])], 'cfgsub');
    if (S.cfgSub === 'equipo') return sub + V.equipo();
    if (S.cfgSub === 'instrucciones') return sub + `<section class="caja"><div class="cab-caja"><h2>Cómo habla y qué hace el asistente</h2><span class="mono">se puede editar</span></div>
        <textarea id="prompt" class="prompt" rows="18" aria-label="Instrucciones del asistente">${esc(S.prompt)}</textarea>
        <div class="acciones" style="margin-top:10px"><button class="btn" data-accion="guardar-prompt">Guardar</button><button class="btn sec" data-accion="restaurar-prompt">Volver al original</button></div>
        <p class="nota">Puntaje para pasar a un vendedor: ${UMBRAL}. Lo que cambies acá lo usa el asistente desde el próximo mensaje.</p></section>`;
    if (S.cfgSub === 'conexiones') return sub + `<div class="conex-grid">${S.conexiones.map(([n, d, on], k) => `<article class="caja conex ${on ? 'on' : ''}"><div><b>${esc(n)}</b><p>${esc(d)}</p></div>
        <div class="conex-pie">${on ? chip('Conectado', 've') : chip('Sin conectar', 'gr')}<button class="btn ${on ? 'sec' : ''} chico" data-conex="${k}">${on ? 'Desconectar' : 'Conectar'}</button></div></article>`).join('')}</div>`;
    return sub + `<section class="caja"><div class="cab-caja"><h2>Lo que hizo el asistente hoy</h2><span class="mono">${D.bitacora.length} acciones</span></div>
      <ol class="bitacora">${D.bitacora.map(([h, t, d, c]) => `<li><span class="mono">${esc(h)}</span><div><b>${esc(t)}</b><span>${esc(d)}</span></div><a class="btn sec chico" href="#/conversaciones/${c}">Ver chat</a></li>`).join('')}</ol></section>`;
  };

  // ----- Probar agente: simulador de WhatsApp con el asistente real (vos sos el comprador) -----
  const EJEMPLOS = ['hola, sigue disponible el 208?', 'buenas, la hilux la financian?', 'tengo un corsa 2012 para entregar, que tienen?', 'me pasas fotos del gol?'];
  function burbujaSim(m, cola) {
    const yo = m.de === 'cli';
    const cuerpo = m.tipo === 'foto' ? `<span class="msg-foto">${foto(auto(m.auto))}</span><span class="pie">${esc(nombreAuto(auto(m.auto)))}</span>` : esc(m.txt);
    return `<div class="msg ${yo ? 'yo' : 'cli'} ${cola ? 'cola' : ''} ${m.tipo === 'foto' ? 'con-foto' : ''}">${cuerpo}<span class="meta">${esc(m.hora)}${yo ? '<span class="tilde leido">✓✓</span>' : ''}</span></div>`;
  }
  V.agente = () => {
    let antes = '';
    const msgs = S.agente.map((m) => { const c = m.de !== antes; antes = m.de; return burbujaSim(m, c); }).join('');
    return `<div class="sim">
      <div class="sim-tel wa">
        <div class="wa-centro-cab"><span class="sim-logo" aria-hidden="true">${iso(22, '#fff', '#FF6B3D', [3])}</span>
          <span class="wa-quien"><span class="med"><b>${esc(D.agencia)}</b><small class="${S._simEscribe ? 'escribe' : ''}">${S._simEscribe ? 'escribiendo…' : 'en línea'}</small></span></span>
          <button class="wa-ico" data-accion="sim-reiniciar" title="Empezar de nuevo" aria-label="Empezar de nuevo">${svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>')}</button></div>
        <div class="wa-msgs" id="msgs"><span class="fecha-sep">Hoy</span>${msgs || '<div class="msg-sis">Escribí como si fueras un comprador. Te contesta el agente de la agencia.</div>'}${S._simEscribe ? '<div class="escribiendo sim-esc"><i></i><i></i><i></i></div>' : ''}</div>
        ${S.agente.length ? '' : `<div class="sim-ejemplos">${EJEMPLOS.map((t) => `<button data-ejemplo="${esc(t)}">${esc(t)}</button>`).join('')}</div>`}
        <div class="wa-pie"><form class="wa-escribir" id="sim-escribir"><input id="sim-texto" placeholder="Escribí un mensaje" autocomplete="off" aria-label="Mensaje"><button class="wa-enviar" aria-label="Enviar">${ICO.enviar}</button></form></div>
      </div>
      <aside class="caja sim-info"><h2>Probar agente</h2>
        <p>Vos sos el comprador. Contesta el agente de verdad, con el stock y las reglas de la agencia.</p>
        <ul><li>Primero te pregunta el nombre.</li><li>Responde por los autos del stock, con precio y kilómetros.</li><li>Manda fotos cuando se las pedís.</li><li>Se acuerda de toda la charla (queda guardada en la base de datos).</li><li>Si no sabe algo, dice «dejame chequear, todavía no tengo esa información».</li><li>Te califica y te ofrece venir a verlo, con dos horarios.</li></ul>
        <div class="acciones"><button class="btn sec chico" data-accion="sim-reiniciar">Empezar de nuevo</button></div></aside>
    </div>`;
  };
  // El agente corre en Supabase (función «agente»): ahí están la clave de OpenRouter, las instrucciones y la memoria.
  // Esta clave es la pública (anon) del proyecto: solo sirve para llamar a la función.
  const AGENTE_URL = 'https://drixxnsgskxkuatwrdhy.supabase.co/functions/v1/agente';
  const AGENTE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRyaXh4bnNnc2t4a3VhdHdyZGh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MzkwNTMsImV4cCI6MjExMTIxNTA1M30.brY1dzLr2_0IsmyEfX_2RPcNUs9h-zxykye5c1EwS3c';
  async function enviarSim(txt) {
    txt = String(txt || '').trim();
    if (!txt || S._simEscribe) return;
    S.agente.push({ de: 'cli', txt: txt.slice(0, 600), hora: ahora() });
    S._simEscribe = true; guardar(); render();
    let partes = [];
    try {
      const res = await fetch(AGENTE_URL, { method: 'POST', headers: { Authorization: 'Bearer ' + AGENTE_ANON, 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversacion: S.agenteConv || null, mensaje: txt }) });
      const j = await res.json();
      if (j.conversacion) S.agenteConv = j.conversacion;
      partes = (j.mensajes || []).map((m) => (m.tipo === 'foto' && auto(m.auto) ? { de: 'asis', tipo: 'foto', auto: m.auto } : { de: 'asis', txt: m.txt }));
    } catch (e) { partes = [{ de: 'asis', txt: 'Uh, se me cortó un segundo. Me lo repetís?' }]; }
    partes.forEach((p, k) => setTimeout(() => {
      S.agente.push({ ...p, hora: ahora() });
      if (k === partes.length - 1) S._simEscribe = false;
      guardar(); if (location.hash.startsWith('#/agente')) render();
    }, 400 + k * 900));
    if (!partes.length) { S._simEscribe = false; render(); }
  }

  // ---------- Render y navegación ----------
  function ruta() { const [, id, param] = (location.hash || '#/inicio').split('/'); return { id: id || 'inicio', param }; }
  function render() {
    let { id, param } = ruta();
    const vis = visibles();
    if (id !== 'configuracion' && id !== 'agente' && !vis.some((t) => t.id === id)) { id = 'inicio'; param = undefined; }
    const tab = TABS.find((t) => t.id === id) || (id === 'agente' ? { id, t: 'Probar agente' } : { id: 'configuracion', t: 'Configuración' });
    document.title = tab.t + ' · Cuadra';
    $('#usuario').innerHTML = `${avatar(D.usuario.nombre, 34)}<span>${esc(D.usuario.nombre)}<small>${esc(D.usuario.rol)}</small></span>`;
    $('#ruedita').classList.toggle('on', id === 'configuracion');
    $('#probar').classList.toggle('on', id === 'agente');
    const cuenta = (t) => t.id === 'conversaciones' ? S.chats.reduce((a, c) => a + c.noLeidos, 0) : t.id === 'coincidencias' ? porAvisar() : 0;
    $('#nav').innerHTML = vis.map((t) => `<a class="tab ${t.id === id ? 'on' : ''}" href="#/${t.id}" ${t.id === id ? 'aria-current="page"' : ''}>${icono(t, t.id === id)}${t.t}${cuenta(t) ? `<span class="cuenta">${cuenta(t)}</span>` : ''}</a>`).join('');
    const enBarra = vis.length > 5 ? vis.slice(0, 4) : vis;
    const enMas = !enBarra.some((t) => t.id === id);
    $('#nav-movil').innerHTML = enBarra.map((t) => `<a class="${t.id === id ? 'on' : ''}" href="#/${t.id}">${icono(t, t.id === id, 20)}${t.corto || t.t}</a>`).join('')
      + (vis.length > 5 ? `<button data-accion="mas" class="${enMas ? 'on' : ''}">${enMas ? iso(20, '#fff', '#FF6B3D', [0, 1, 2, 3]) : iso(20, '#0F1B3A', '#1F3F8F', [])}Más</button>` : '');
    $('#tamanos').innerHTML = [['chica', 'Chica'], ['mediana', 'Mediana'], ['grande', 'Grande']].map(([k, l]) => `<button data-tamano="${k}" class="${S.tamano === k ? 'on' : ''}" aria-pressed="${S.tamano === k}">${l}</button>`).join('');
    const vista = $('#vista');
    vista.classList.toggle('sin-pad', id === 'conversaciones');
    if (id === 'agente') { const t = $('#sim-texto'); if (t) t.focus(); }
    vista.innerHTML = (BAJADA[id] ? `<div class="cab-pag"><h1>${esc(tab.t)}</h1><span>${esc(BAJADA[id])}</span></div>` : '') + V[id](param);
    if (id === 'conversaciones' || id === 'agente') { const m = $('#msgs'); if (m) m.scrollTop = m.scrollHeight; }
  }

  // ---------- Eventos ----------
  const c0 = () => S.chats.find((x) => x.id === S.chatSel);
  document.addEventListener('click', (e) => {
    const wa = $('#wa');
    if (wa && !e.target.closest('#rapidas,[data-accion="rapidas"]')) wa.classList.remove('con-rapidas');
    const b = e.target.closest('button,[data-chat]');
    if (!b) return;
    const d = b.dataset;
    if (d.tamano) { S.tamano = d.tamano; guardar(); aviso(`Plan ${b.textContent}: ${visibles().length} pestañas`); render(); return; }
    if (d.chat) { const c = S.chats.find((x) => x.id === d.chat); c.noLeidos = 0; S.chatSel = d.chat; guardar(); location.hash = '#/conversaciones/' + d.chat; return; }
    if (d.filtro) { S.filtro = d.filtro; guardar(); render(); return; }
    if (d.rapida) { const t = $('#texto'); t.value = d.rapida; t.focus(); $('#wa').classList.remove('con-rapidas'); return; }
    if (d.intfiltro) { S.intFiltro = d.intfiltro; guardar(); if (location.hash !== '#/interesados') location.hash = '#/interesados'; else render(); return; }
    if (d.intvista) { S.intVista = d.intvista; guardar(); render(); return; }
    if (d.avanzar) {
      const i = S.interesados.find((x) => x.id === d.avanzar);
      if (i.etapa === 'sena') { S.interesados = S.interesados.filter((x) => x !== i); aviso(`${i.nombre} compró. ${NIVEL[S.tamano] >= 2 ? 'Arrancan los papeles.' : ''}`); }
      else { i.etapa = i.etapa === 'consulta' ? 'visita' : 'sena'; i.dias = 0; aviso(`${i.nombre} pasó a ${i.etapa === 'visita' ? 'visita o prueba' : 'seña'}`); }
      guardar(); render(); return;
    }
    if (d.perder) { modal(`<h3>Por qué se perdió</h3><div class="opciones">${D.motivosPerdida.map((m) => `<button data-motivo="${esc(m)}" data-id="${d.perder}">${esc(m)}</button>`).join('')}</div><button class="btn sec" data-cerrar>Cancelar</button>`); return; }
    if (d.motivo) {
      const i = S.interesados.find((x) => x.id === d.id);
      S.interesados = S.interesados.filter((x) => x !== i); S.perdidos.unshift({ nombre: i.nombre, auto: i.auto, motivo: d.motivo });
      cerrarModal(); guardar(); aviso('Anotado. Suma en «por qué se pierden».'); render(); return;
    }
    if (d.seguir) { const i = S.interesados.find((x) => x.id === d.seguir); i.seguimientos[[1, 3, 7].indexOf(i.hoy)] = true; i.dias = 0; guardar(); aviso(`Seguimiento enviado a ${i.nombre}`); render(); return; }
    if (d.stocksub) { S.stockSub = d.stocksub; guardar(); location.hash = '#/stock/' + d.stocksub; return; }
    if (d.platasub) { S.plataSub = d.platasub; guardar(); location.hash = '#/plata/' + d.platasub; return; }
    if (d.cfgsub) { S.cfgSub = d.cfgsub; guardar(); location.hash = '#/configuracion/' + d.cfgsub; return; }
    if (d.amigo) { S.amigoSel = d.amigo; guardar(); render(); return; }
    if (d.amigovista) { S.amigoVista = d.amigovista; guardar(); render(); return; }
    if (d.veramigo) { S.amigoSel = d.veramigo; S.amigoVista = 'stock'; guardar(); render(); const p = $('#panel-amigo'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (d.mes) { S.mesSel = d.mes; guardar(); render(); return; }
    if (d.cat) { S.catFiltro = d.cat; guardar(); render(); return; }
    if (d.deudor) { S.deudorSel = d.deudor; guardar(); render(); return; }
    if (d.tipo) { S.tipo = d.tipo; guardar(); render(); return; }
    if (d.parados) { S.parados = !S.parados; guardar(); render(); return; }
    if (d.papel) { S.papelSel = d.papel; guardar(); location.hash = '#/papeles/' + d.papel; return; }
    if (d.conex) { const k = +d.conex; S.conexiones[k][2] = !S.conexiones[k][2]; guardar(); aviso(S.conexiones[k][2] ? `${S.conexiones[k][0]}: conectado` : `${S.conexiones[k][0]}: desconectado`); render(); return; }
    if (d.pagar) { const [v, k] = d.pagar.split(':'); S.cobros.find((x) => x.id === v).pagos[k][4] = 'pagada'; guardar(); aviso('Pago registrado'); render(); return; }
    if (d.reclamar) {
      const [v, k] = d.reclamar.split(':'); const venta = S.cobros.find((x) => x.id === v); const p = venta.pagos[k];
      modal(`<h3>Aviso de cuota vencida</h3><div class="msg cli" style="max-width:100%;background:var(--papel)">Hola ${esc(primerNombre(venta.comprador))}, cómo va? Te recordamos que la ${esc(p[1].toLowerCase())} de ${plata(p[2])} venció el ${p[0]}. Cuando puedas, avisanos cómo la abonás.</div>
        <div class="acciones" style="margin-top:14px"><button class="btn" data-cerrar data-ok="Mensaje enviado al cliente">Aprobar y enviar</button><button class="btn sec" data-cerrar>Cancelar</button></div>`);
      return;
    }
    if (d.canal) {
      const c = c0(); const v = $('#der-vend').value;
      c.estado = 'derivado'; c.ficha.vendedor = v;
      c.mensajes.push({ de: 'sis', txt: `Ficha enviada a ${vend(v)} por ${d.canal}. Le escribe desde su número; el asistente queda en pausa.`, hora: ahora(), fecha: 'Hoy' });
      c.ficha.historial.push(['hoy ' + ahora(), `Ficha enviada a ${vend(v)} por ${d.canal}`]);
      const i = S.interesados.find((x) => x.chat === c.id); if (i) i.vendedor = v;
      cerrarModal(); guardar(); aviso(`Listo: ${vend(v)} recibió la ficha por ${d.canal}`); render(); return;
    }
    if (d.avisar) {
      const p = S.pedidos.find((x) => x.id === d.avisar), a = auto(d.auto);
      modal(`<h3>Avisarle a ${esc(p.nombre)}</h3><p class="mono" style="margin-bottom:8px">Le llega por ${esc(p.canal)} · ${esc(p.tel)}. Lo podés cambiar antes de mandarlo.</p>
        <textarea id="aviso-txt" class="nota-txt" rows="6" maxlength="600" aria-label="Mensaje">${esc(textoAviso(p, a))}</textarea>
        <div class="acciones" style="margin-top:12px"><button class="btn" data-mandar="${p.id}" data-auto="${a.id}">Aprobar y enviar</button><button class="btn sec" data-cerrar>Cancelar</button></div>`);
      return;
    }
    if (d.mandar) { avisar(S.pedidos.find((x) => x.id === d.mandar), auto(d.auto), $('#aviso-txt').value); cerrarModal(); render(); return; }
    if (d.avisartodos) {
      const a = auto(d.avisartodos), l = S.pedidos.filter((p) => encaja(a, p) && !S.avisados[p.id]);
      modal(`<h3>Avisar a los ${l.length}</h3><p class="mono" style="margin-bottom:10px">A cada uno le llega el mensaje con su nombre. Por ejemplo:</p>
        <div class="msg cli" style="max-width:100%;background:var(--papel)">${esc(textoAviso(l[0], a))}</div>
        <div class="acciones" style="margin-top:14px"><button class="btn" data-mandartodos="${a.id}">Aprobar y enviar a los ${l.length}</button><button class="btn sec" data-cerrar>Cancelar</button></div>`);
      return;
    }
    if (d.mandartodos) {
      const a = auto(d.mandartodos), l = S.pedidos.filter((p) => encaja(a, p) && !S.avisados[p.id]);
      l.forEach((p) => avisar(p, a, textoAviso(p, a))); cerrarModal(); aviso(`Aviso enviado a los ${l.length}`); render(); return;
    }
    if (d.listo) {
      const a = auto(d.listo); a.estado = 'Disponible'; S.listos.push(a.id);
      D.preparacion = D.preparacion.filter((p) => p.auto !== a.id);
      const n = S.pedidos.filter((p) => encaja(a, p)).length;
      guardar(); aviso(`${nombreAuto(a)} ya está en stock: ${n} ${n === 1 ? 'pedido coincide' : 'pedidos coinciden'}`); render(); return;
    }
    if (d.pedido) {
      const p = S.pedidos.find((x) => x.id === d.pedido);
      if (p.chat) { location.hash = '#/conversaciones/' + p.chat; return; }
      modal(`<div class="ficha-top">${avatar(p.nombre, 56)}<div><h3>${esc(p.nombre)}</h3><span class="mono">${esc(p.tel)} · ${esc(p.canal)}</span></div></div>
        <section class="ficha-bloque" style="margin-top:12px"><span class="lbl">Pidió sin stock</span>${dato('Busca', busca(p))}${dato('Hasta', plata(p.presupuesto))}${dato('Preguntó', hace(p.dias))}${dato('Nota', p.nota || '—')}${dato('Aviso', S.avisados[p.id] ? 'Enviado ' + S.avisados[p.id] : 'Todavía no')}</section>
        <div class="acciones" style="margin-top:14px"><button class="btn sec" data-cerrar>Cerrar</button></div>`);
      return;
    }
    if (d.ejemplo) { enviarSim(d.ejemplo); return; }
    if (d.ok) { aviso(d.ok); return; }
    const acc = d.accion;
    if (!acc) return;
    const c = c0();
    if (acc === 'simular') simularConsulta();
    else if (acc === 'prueba') abrirPrueba(false);
    else if (acc === 'prueba-reiniciar') abrirPrueba(true);
    else if (acc === 'prueba-clave') { if (claveOR(true)) aviso('Clave guardada en este navegador'); }
    else if (acc === 'tomar') { c.estado = 'atendido'; c.mensajes.push({ de: 'sis', txt: 'Lo tomó una persona del equipo desde el número de la agencia. El asistente se apagó en este chat.', hora: ahora(), fecha: 'Hoy' }); guardar(); aviso('Tomaste la conversación. El asistente se apagó en este chat.'); render(); }
    else if (acc === 'devolver') { c.estado = 'asistente'; guardar(); aviso('El asistente vuelve a atender este chat'); render(); }
    else if (acc === 'derivar') {
      const canales = S.conexiones.filter((x, k) => [1, 4, 5, 7].includes(k));
      modal(`<h3>Pasar a un vendedor</h3><p class="mono" style="margin-bottom:10px">Le llega la ficha completa y le escribe desde su propio número.</p>
        <div class="campo"><label for="der-vend">Vendedor</label><select id="der-vend">${D.vendedores.map((v) => `<option value="${v.id}" ${v.id === c.ficha.vendedor ? 'selected' : ''}>${v.nombre}</option>`).join('')}</select></div>
        <span class="lbl">Por dónde le mandamos la ficha</span><div class="opciones">${canales.map(([n, , on]) => `<button data-canal="${esc(n)}">${esc(n)}${on ? '' : ' <span class="mono">(sin conectar)</span>'}</button>`).join('')}</div>
        <button class="btn sec" data-cerrar>Cancelar</button>`);
    }
    else if (acc === 'asistir') {
      c.noLeidos = 0; S._escribiendo = c.id; render();
      setTimeout(() => {
        S._escribiendo = null;
        const ult = [...c.mensajes].reverse().find((m) => m.de === 'cli');
        if (/financ|cuotas/i.test(ult.txt) && c.ficha.auto) {
          c.mensajes.push({ de: 'asis', txt: `Hola ${primerNombre(c.nombre)}, buen día. Sí, financiamos. Con $ 12 M de entrega te armo el resto en 12 o 18 cuotas. La Hilux está en el salón: te espero hoy a las 16 para que la veas? Te atiende ${vend(c.ficha.vendedor || 'sofia')}.`, hora: ahora(), fecha: 'Hoy' },
            { de: 'asis', tipo: 'foto', auto: c.ficha.auto, txt: 'Te paso una foto de cómo está hoy.', hora: ahora(), fecha: 'Hoy' });
          if (c.ficha.puntaje >= UMBRAL) c.mensajes.push({ de: 'sis', txt: `Puntaje ${c.ficha.puntaje}: listo para comprar. Se avisó al grupo de WhatsApp «Ventas» y se asignó a ${vend(c.ficha.vendedor || 'sofia')}.`, hora: ahora(), fecha: 'Hoy' });
        } else if (/partner|kangoo|laburar|trabajo/i.test(ult.txt)) {
          c.mensajes.push({ de: 'asis', txt: `Hola ${primerNombre(c.nombre)}, buen día. Tenemos una Peugeot Partner 2020 a ${plata(14600000)} y una Renault Kangoo 2019 a ${plata(13200000)}. Te paso fotos de las dos.`, hora: ahora(), fecha: 'Hoy' },
            { de: 'asis', tipo: 'foto', auto: 'partner20', txt: 'Peugeot Partner 2020', hora: ahora(), fecha: 'Hoy' }, { de: 'asis', tipo: 'foto', auto: 'kangoo19', txt: 'Renault Kangoo 2019', hora: ahora(), fecha: 'Hoy' });
        } else c.mensajes.push({ de: 'asis', txt: responderConStock(ult.txt).txt, hora: ahora(), fecha: 'Hoy' });
        c.estado = 'asistente'; guardar(); render();
      }, 1500);
    }
    else if (acc === 'mandar-fotos') {
      const a = auto(c.ficha.auto);
      if (!a) { aviso('Primero elegí en la ficha qué auto le interesa'); return; }
      c.mensajes.push({ de: 'asis', tipo: 'foto', auto: a.id, txt: `${a.marca} ${a.modelo} ${a.anio} · ${plata(a.precio)}`, hora: ahora(), fecha: 'Hoy' }); guardar(); aviso('El asistente mandó la foto del auto'); render();
    }
    else if (acc === 'mandar-seguimiento') {
      const a = auto(c.ficha.auto);
      c.mensajes.push({ de: 'asis', txt: `Hola ${primerNombre(c.nombre)}, cómo va? ${a ? `El ${a.modelo} sigue disponible. ` : ''}Si querés, te espero en la agencia esta semana para que lo veas. Qué día te queda bien?`, hora: ahora(), fecha: 'Hoy' });
      guardar(); aviso('Seguimiento enviado'); render();
    }
    else if (acc === 'sim-reiniciar') { S.agente = []; S.agenteConv = null; S._simEscribe = false; guardar(); render(); }
    else if (acc === 'rapidas') $('#wa').classList.toggle('con-rapidas');
    else if (acc === 'volver') location.hash = '#/conversaciones';
    else if (acc === 'ficha') $('#wa').classList.toggle('con-ficha');
    else if (acc === 'usar-tasa') aviso('Tasación guardada como parte de pago');
    else if (acc === 'enviar-tasa') aviso('Tasación lista para mandar · la aprobás vos');
    else if (acc === 'enviar-aviso') aviso('Aviso enviado al comprador');
    else if (acc === 'pasar-turno') { S.ronda++; guardar(); render(); }
    else if (acc === 'carpeta') abrirCarpeta(S.papeles.find((x) => x.id === S.papelSel));
    else if (acc === 'enviar-carpeta') aviso('Carpeta lista para mandar · la aprobás vos');
    else if (acc === 'agregar-doc') aviso('Se sube la foto o el PDF desde el celular o la compu');
    else if (acc === 'invitar-amigo') modal(`<h3>Invitar a un concesionario</h3><div class="msg cli" style="max-width:100%;background:var(--papel)">Hola, te invito a sumarte a nuestra red en Cuadra. Compartimos stock: si vendés uno de los nuestros te quedás con tu comisión, y al revés. Además tenés un panel para tu stock, lo invertido y tus comisiones.</div>
      <div class="acciones" style="margin-top:14px"><button class="btn" data-cerrar data-ok="Invitación lista para mandar por WhatsApp">Mandar por WhatsApp</button><button class="btn sec" data-cerrar>Cancelar</button></div>`);
    else if (acc === 'nueva-operacion') modal(`<h3>Nueva operación de papeles</h3><form id="nueva-op">
      <div class="campo"><label for="op-auto">Auto que vendemos</label><select id="op-auto" name="auto">${D.stock.filter((a) => a.estado !== 'Vendida').map((a) => `<option value="${a.id}">${esc(nombreAuto(a))} · ${esc(D.patentes[a.id])}</option>`).join('')}</select></div>
      <div class="campo"><label for="op-comp">Comprador</label><input id="op-comp" name="comprador" required maxlength="60" placeholder="Nombre y apellido"></div>
      <div class="campo"><label for="op-usado">Usado que entrega (si entrega)</label><input id="op-usado" name="usado" maxlength="60" placeholder="Por ejemplo: Ford Ka 2014"></div>
      <div class="acciones"><button class="btn">Crear</button><button type="button" class="btn sec" data-cerrar>Cancelar</button></div></form>`);
    else if (acc === 'agregar-auto') modal(`<h3>Agregar vehículo al stock</h3><form id="nuevo-auto" class="form-auto">
      <div class="campo"><label for="na-marca">Marca</label><input id="na-marca" name="marca" required maxlength="30" placeholder="Por ejemplo: Ford"></div>
      <div class="campo"><label for="na-modelo">Modelo</label><input id="na-modelo" name="modelo" required maxlength="30" placeholder="Por ejemplo: Ka"></div>
      <div class="campo"><label for="na-version">Versión</label><input id="na-version" name="version" maxlength="40" placeholder="Por ejemplo: 1.5 SE"></div>
      <div class="campo"><label for="na-anio">Año</label><input id="na-anio" name="anio" required inputmode="numeric" maxlength="4" placeholder="2017"></div>
      <div class="campo"><label for="na-km">Kilómetros</label><input id="na-km" name="km" required inputmode="numeric" maxlength="9" placeholder="85.000"></div>
      <div class="campo"><label for="na-precio">Precio de venta</label><input id="na-precio" name="precio" required inputmode="numeric" maxlength="14" placeholder="$ 12.500.000"></div>
      <div class="campo"><label for="na-pat">Patente</label><input id="na-pat" name="patente" maxlength="9" placeholder="AB 123 CD"></div>
      <div class="campo"><label for="na-tipo">Tipo</label><select id="na-tipo" name="tipo"><option value="auto|Hatchback">Auto · Hatchback</option><option value="auto|Sedán">Auto · Sedán</option><option value="camioneta|Camionetas">Camioneta</option><option value="utilitario|Utilitarios">Utilitario</option></select></div>
      <div class="campo"><label for="na-comb">Combustible</label><select id="na-comb" name="combustible"><option>Nafta</option><option>Diésel</option><option>GNC</option><option>Híbrido</option></select></div>
      <div class="campo"><label for="na-estado">Cómo está</label><select id="na-estado" name="estado"><option>Disponible</option><option>En preparación</option></select></div>
      <div class="campo ancho"><span class="lbl">Fotos</span><button type="button" class="btn sec" data-ok="Subí las fotos desde el celular o la compu">Subir fotos</button></div>
      <div class="acciones ancho"><button class="btn">Agregar al stock</button><button type="button" class="btn sec" data-cerrar>Cancelar</button></div></form>`);
    else if (acc === 'guardar-prompt') { S.prompt = $('#prompt').value.slice(0, 6000); guardar(); aviso('Instrucciones guardadas'); }
    else if (acc === 'restaurar-prompt') { S.prompt = D.prompt; guardar(); render(); aviso('Volvieron las instrucciones originales'); }
    else if (acc === 'mas') {
      const vis = visibles().slice(4);
      modal(`<h3>Más secciones</h3><div class="opciones">${vis.map((t) => `<a class="btn sec" style="justify-content:flex-start;gap:10px" href="#/${t.id}" data-cerrar>${iso(18, '#0F1B3A', '#1F3F8F', [TABS.indexOf(t) % 4])}${t.t}</a>`).join('')}<a class="btn sec" style="justify-content:flex-start;gap:10px" href="#/configuracion" data-cerrar>⚙ Configuración</a></div><button class="btn sec" data-cerrar>Cerrar</button>`);
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.vend) { const c = S.chats.find((x) => x.id === t.dataset.vend); c.ficha.vendedor = t.value; const i = S.interesados.find((x) => x.chat === c.id); if (i) i.vendedor = t.value; guardar(); aviso('Vendedor asignado'); }
    if (t.dataset.nota) { S.chats.find((x) => x.id === t.dataset.nota).ficha.notas = t.value.slice(0, 500); guardar(); aviso('Nota guardada'); }
    if (t.dataset.paso != null) {
      const p = S.papeles.find((x) => x.id === S.papelSel);
      const lista = t.dataset.lista === 'usado' ? p.pasosUsado : p.pasos;
      lista[t.dataset.paso][1] = t.value; p._ultimo = +t.dataset.paso; p._lista = t.dataset.lista;
      if (t.value === 'problema') p.alerta = p.alerta || 'Revisalo antes de seguir.';
      guardar(); aviso(t.value === 'problema' ? 'La venta quedó en rojo en Inicio' : 'Aviso listo para el comprador'); render();
    }
  });
  // Buscadores que vuelven a dibujar la pantalla: se conserva el foco y la posición del cursor.
  const BUSCADORES = { buscaStock: (v) => { S.buscaStock = v; }, buscaAmigos: (v) => { S.buscaAmigos = v; }, buscaDeudor: (v) => { S.buscaDeudor = v; }, buscaConces: (v) => { S.buscaConces = v; }, buscaRed: (v) => { S.buscaRed = v; } };
  document.addEventListener('input', (e) => {
    const id = e.target.id;
    if (id === 'buscar') { S.busca = e.target.value; $('#chats').innerHTML = listaChats().map(itemChat).join('') || '<p class="vacio">No hay chats con ese filtro.</p>'; return; }
    if (BUSCADORES[id]) { BUSCADORES[id](e.target.value); const pos = e.target.selectionStart; render(); const i = $('#' + id); if (i) { i.focus(); i.setSelectionRange(pos, pos); } }
  });
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.id === 'escribir') enviar($('#texto').value);
    if (f.id === 'sim-escribir') enviarSim($('#sim-texto').value);
    if (f.id === 'tasar') {
      const x = new FormData(f);
      const km = parseInt(String(x.get('km')).replace(/\D/g, ''), 10);
      if (!km || km > 600000) { aviso('Revisá los kilómetros'); return; }
      S.tasa = { marca: x.get('marca'), modelo: String(x.get('modelo')).slice(0, 40) || 'Sin modelo', anio: +x.get('anio'), km, estado: x.get('estado') };
      guardar(); render();
    }
    if (f.id === 'mov') {
      const x = new FormData(f);
      const monto = parseInt(String(x.get('monto')).replace(/\D/g, ''), 10);
      if (!monto) { aviso('Poné un monto'); return; }
      S.movimientos.unshift(['14/11', String(x.get('concepto')).slice(0, 80), x.get('cat'), x.get('cuenta'), x.get('tipo') === 'egreso' ? -monto : monto]);
      guardar(); aviso('Movimiento agregado. La ganancia del mes se actualizó.'); render();
    }
    if (f.id === 'nueva-cat') {
      const v = String(new FormData(f).get('cat')).trim().slice(0, 30);
      if (v && !S.categorias.includes(v)) { S.categorias.push(v); guardar(); aviso(`Categoría «${v}» agregada`); render(); }
    }
    if (f.id === 'nuevo-auto') {
      const x = new FormData(f);
      const num = (k) => parseInt(String(x.get(k)).replace(/\D/g, ''), 10) || 0;
      const txt = (k, n) => String(x.get(k) || '').trim().slice(0, n);
      const anio = num('anio'), km = num('km'), precio = num('precio');
      if (anio < 1980 || anio > 2027) { aviso('Revisá el año'); return; }
      if (km > 900000) { aviso('Revisá los kilómetros'); return; }
      if (precio < 100000) { aviso('Revisá el precio'); return; }
      const [tipo, categoria] = String(x.get('tipo')).split('|');
      const a = { id: 'n' + Date.now(), marca: txt('marca', 30), modelo: txt('modelo', 30), version: txt('version', 40), anio, km, precio, tipo, categoria, dias: 0, donde: 'Salón',
        publicada: [], estado: x.get('estado'), combustible: x.get('combustible'), consultas: 0, sinFoto: true, patente: txt('patente', 9).toUpperCase() };
      (S.autosNuevos = S.autosNuevos || []).push(a);
      D.stock.unshift(a); D.patentes[a.id] = a.patente;
      cerrarModal(); guardar();
      // Si alguien lo había pedido, se va directo a Coincidencias.
      const n = S.pedidos.filter((p) => encaja(a, p)).length;
      if (n) { location.hash = '#/coincidencias'; aviso(`${a.marca} ${a.modelo} agregado: ${n} ${n === 1 ? 'pedido coincide' : 'pedidos coinciden'}`); }
      else { render(); aviso(`${a.marca} ${a.modelo} agregado al stock`); }
    }
    if (f.id === 'nueva-op') {
      const x = new FormData(f);
      const comprador = String(x.get('comprador')).trim().slice(0, 60);
      if (!comprador) return;
      const usado = String(x.get('usado')).trim().slice(0, 60);
      const quien = (n) => (/08|registro|policial/.test(n) ? 'Gestor' : 'Agencia');
      const p = { id: 'p' + Date.now(), comprador, dni: '—', auto: x.get('auto'), fechaSena: '14/11', entrega: 'A definir', pasos: PASOS_BASE.map((n) => [n, 'falta', quien(n), '—']), docs: ['DNI del comprador (frente y dorso)'],
        usado: usado ? { desc: usado, patente: '', km: 'A confirmar', tomado: 0 } : null, pasosUsado: usado ? D.papelesUsado.map((n) => [n, 'falta', /Título|Cédula/.test(n) ? 'Cliente' : quien(n), '—']) : [] };
      S.papeles.unshift(p); S.papelSel = p.id; cerrarModal(); guardar(); aviso('Operación creada con su lista de papeles'); location.hash = '#/papeles/' + p.id;
    }
  });
  $('#reiniciar').addEventListener('click', () => { try { localStorage.removeItem(CLAVE); } catch (e) { /* nada */ } location.hash = '#/inicio'; location.reload(); });
  window.addEventListener('hashchange', render);
  render();
  // Enlace para mostrar la simulación apenas abre: ...?simular
  if (/[?&]simular\b/.test(location.search)) setTimeout(simularConsulta, 500);
})();
