/* =========================================================
   VITROX ESPEJOS LED · comportamiento (versión completa)
   Índice:
   1. Datos: número, modelos, galería, reseñas, preguntas  ← edita aquí el contenido
   2. Ayudantes (WhatsApp, escapar texto)
   3. Modelos y filtros
   4. Galería
   5. Ventana de vista previa (dialog)
   6. Comparador de luz
   7. Formularios (cotizador y visita técnica)
   8. Reseñas y preguntas frecuentes
   9. Horario "abierto ahora"
   10. Menú, cabecera y animaciones al hacer scroll
   11. Estadísticas (visitas y clics a WhatsApp)
   Todo va dentro de { } para que las variables no choquen con otros scripts.
   ========================================================= */
{
  // Marca que JS funciona: el CSS solo esconde los elementos animados si existe esta clase
  document.documentElement.classList.add('js');

  // ---------- 1. DATOS ----------

  // WhatsApp con código de Bolivia (591), sin "+" ni espacios
  const WHATSAPP = '59160702084';

  // true = la web corre con el servidor (panel y estadísticas).
  // false = web estática sola (por ejemplo, demo en GitHub Pages): usa los datos de este archivo.
  const USAR_SERVIDOR = false;

  // Modelos. "tipo" se usa para los filtros.
  // PENDIENTE: nombres y descripciones son supuestos a partir de las fotos; confirmarlos.
  // No ponemos precio por modelo: lo único confirmado es "desde Bs 400".
  let modelos = [
    { nombre: 'Redondo con diseño grabado', tipo: 'Redondos', foto: 'img/redondo-grabado.jpg',
      texto: 'Patrón decorativo iluminado alrededor del espejo. Una pieza que se vuelve el centro del baño.' },
    { nombre: 'Cápsula', tipo: 'Cápsula', foto: 'img/capsula-pasillo.jpg',
      texto: 'Marco negro y luz trasera. Ideal para pasillos, baños y oficinas.' },
    { nombre: 'Cápsula doble', tipo: 'Cápsula', foto: 'img/capsulas-dobles.jpg',
      texto: 'Par de cápsulas para lavamanos dobles o baños amplios.' },
    { nombre: 'Rectangular bordes curvos', tipo: 'Rectangulares', foto: 'img/rectangular-bordes-curvos.jpg',
      texto: 'Marco de luz frontal con esquinas suaves, clásico y elegante.' },
    { nombre: 'Rectangular doble marco', tipo: 'Rectangulares', foto: 'img/rectangular-doble-marco.jpg',
      texto: 'Líneas de luz que se cruzan en las esquinas.' },
    { nombre: 'Orgánico', tipo: 'Especiales', foto: 'img/organico.jpg',
      texto: 'Forma suave e irregular, muy moderna.' },
    { nombre: 'Con greca', tipo: 'Especiales', foto: 'img/greca-griega.jpg',
      texto: 'Greca iluminada en todo el borde, estilo clásico.' },
    { nombre: 'Grande a medida', tipo: 'Rectangulares', foto: 'img/bano-grande-calido.jpg',
      texto: 'Para tocadores dobles, de pared a pared o con medidas especiales.' },
  ];

  // Galería de trabajos
  let trabajos = [
    { texto: 'Cápsula en oficina', foto: 'img/oficina-capsula.jpg' },
    { texto: 'Cápsulas dobles en lavamanos de piedra', foto: 'img/capsulas-dobles.jpg' },
    { texto: 'Rectangular con luz fría', foto: 'img/rectangular-luz-fria.jpg' },
    { texto: 'Tocador doble con luz cálida', foto: 'img/bano-grande-calido.jpg' },
    { texto: 'Greca iluminada sobre piedra', foto: 'img/greca-griega.jpg' },
    { texto: 'Redondo grabado', foto: 'img/redondo-grabado.jpg' },
    { texto: 'Espejo de pared a pared', foto: 'img/bano-grande-neutro.jpg' },
    { texto: 'Orgánico en baño de visitas', foto: 'img/organico.jpg' },
    { texto: 'Rectangular de bordes curvos', foto: 'img/rectangular-bordes-curvos.jpg' },
  ];

  // Reseñas REALES. PENDIENTE: llenar con reseñas verdaderas (con permiso). Ejemplo de formato:
  // { nombre: 'María P.', texto: 'Quedó hermoso mi baño…', estrellas: 5 },
  const resenas = [];

  // Preguntas frecuentes. Las respuestas usan solo datos confirmados;
  // lo que falta confirmar está marcado con PENDIENTE.
  const preguntas = [
    ['¿Cuánto cuesta un espejo LED?',
     'Los modelos con entrega inmediata cuestan desde Bs 400. Los espejos a medida se cotizan según tamaño, forma y diseño: envíanos las medidas por WhatsApp y te respondemos con el precio.'],
    ['¿Hacen espejos a medida?',
     'Sí. Fabricamos espejos a medida y personalizados. Usa el cotizador de esta página o escríbenos con las medidas y una foto del lugar.'],
    ['¿Cuánto tarda un espejo a medida?',
     'Depende del modelo y de la medida. Te confirmamos el plazo exacto al cotizar.'], // PENDIENTE: plazo típico en días
    ['¿Instalan el espejo?',
     'Sí, hacemos instalación profesional. También puedes pedir entrega a domicilio sin instalación o recogerlo en la tienda.'],
    ['¿Hacen envíos a otras ciudades?',
     'Sí, hacemos envíos. Escríbenos tu ciudad por WhatsApp y te confirmamos costo y tiempo.'], // PENDIENTE: ciudades y forma de envío
    ['¿Cómo se paga?',
     'Para espejos a medida se deja un anticipo al confirmar el pedido. Coordinamos el pago por WhatsApp.'], // PENDIENTE: métodos (QR, efectivo, transferencia)
    ['¿Trabajan con empresas y edificios?',
     'Sí. Tenemos contratos con edificios, empresas y particulares. Pide una visita técnica y te hacemos una propuesta por volumen.'],
    ['¿Tienen garantía?',
     'Sí, garantía de calidad en cada detalle. Pregúntanos las condiciones para tu modelo.'], // PENDIENTE: duración de la garantía
  ];

  // ---------- 2. AYUDANTES ----------

  // Arma el enlace de WhatsApp con el mensaje ya escrito
  const enlaceWA = (mensaje) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

  // Convierte símbolos especiales para poder meter texto dentro de HTML sin romperlo
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Pone el enlace en todos los elementos con data-wa (se llama otra vez tras crear tarjetas)
  const activarWA = () => {
    document.querySelectorAll('[data-wa]').forEach((a) => {
      a.href = enlaceWA(a.dataset.wa);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  };

  const $ = (id) => document.getElementById(id); // atajo para no escribir getElementById cada vez

  // Estadísticas: avisa al servidor de una visita o de un clic a WhatsApp.
  // No usa cookies ni guarda datos de la persona. Si no hay servidor, no pasa nada.
  const registrar = (tipo, origen = '') => {
    if (!USAR_SERVIDOR) return;
    fetch('/api/evento', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo, origen }),
      keepalive: true, // permite terminar el envío aunque se abra WhatsApp o se cierre la página
    }).catch(() => {});
  };

  // ---------- 3. MODELOS Y FILTROS ----------

  // Dibuja las tarjetas, los filtros y el select del cotizador.
  // Se llama al cargar (con los datos de arriba) y otra vez cuando llegan los del servidor.
  const pintarModelos = () => {
    $('listaModelos').innerHTML = modelos.map((m, i) => `
      <article class="tarjeta revelar" data-tipo="${esc(m.tipo)}">
        <button class="ver" type="button" data-modelo="${i}" aria-label="Ver ${esc(m.nombre)} en grande">
          <img src="${esc(m.foto)}" alt="Espejo LED ${esc(m.nombre)}" loading="lazy" width="540" height="405">
          <span>Vista previa</span>
        </button>
        <div class="cuerpo">
          <span class="tipo">${esc(m.tipo)}</span>
          <h3>${esc(m.nombre)}</h3>
          <p>${esc(m.texto)}</p>
          <a class="btn btn-wa" href="#" data-origen="modelo: ${esc(m.nombre)}" data-wa="Hola Vitrox, me interesa el espejo ${esc(m.nombre)}. ¿Qué medidas y precios tienen?">Consultar este modelo</a>
        </div>
      </article>`).join('');

    // Filtros: "Todos" + cada tipo sin repetir (Set quita los repetidos)
    const tipos = ['Todos', ...new Set(modelos.map((m) => m.tipo))];
    $('filtros').innerHTML = tipos.map((t, i) =>
      `<button type="button" data-filtro="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('');

    // El select del cotizador usa los mismos modelos
    $('selForma').innerHTML = modelos.map((m) => `<option>${esc(m.nombre)}</option>`).join('') +
      '<option>Otro / no sé todavía</option>';
  };

  $('filtros').addEventListener('click', (e) => {
    const boton = e.target.closest('button');
    if (!boton) return;
    const filtro = boton.dataset.filtro;
    $('filtros').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === boton));
    document.querySelectorAll('.tarjeta').forEach((t) => {
      t.hidden = filtro !== 'Todos' && t.dataset.tipo !== filtro;
    });
  });

  // ---------- 4. GALERÍA ----------

  const pintarGaleria = () => {
    $('galeria').innerHTML = trabajos.map((t, i) => `
      <button type="button" class="revelar" data-foto="${i}" aria-label="Ampliar: ${esc(t.texto)}">
        <img src="${esc(t.foto)}" alt="${esc(t.texto)}" loading="lazy">
        <span>${esc(t.texto)}</span>
      </button>`).join('');
  };

  pintarModelos();
  pintarGaleria();

  // Si la página corre en el servidor, pide los modelos y fotos que el cliente
  // administra desde el panel. Si falla (por ejemplo, abriendo el HTML suelto),
  // se quedan los datos de arriba y la página funciona igual.
  if (USAR_SERVIDOR) Promise.all([fetch('/api/modelos'), fetch('/api/trabajos')])
    .then(async ([rm, rt]) => {
      if (!rm.ok || !rt.ok) return;
      const [m, t] = await Promise.all([rm.json(), rt.json()]);
      if (Array.isArray(m) && m.length) { modelos = m; pintarModelos(); }
      if (Array.isArray(t) && t.length) { trabajos = t; pintarGaleria(); }
      // Lo nuevo aparece sin animación y con los enlaces de WhatsApp activos
      document.querySelectorAll('#listaModelos .revelar, #galeria .revelar').forEach((el) => el.classList.add('visible'));
      activarWA();
      actualizarPrevia();
    })
    .catch(() => { /* sin servidor: se usan los datos locales */ });

  // ---------- 5. VENTANA DE VISTA PREVIA ----------
  // Sirve para dos cosas: ver un modelo (con cambio de luz) o ampliar una foto de la galería.

  const visor = $('visor');
  let lista = [];      // elementos que se están mostrando (modelos o fotos)
  let actual = 0;      // posición actual dentro de la lista
  let modo = 'modelo'; // 'modelo' o 'foto'

  const pintarVisor = () => {
    const item = lista[actual];
    const img = $('visorImg');
    img.src = item.foto;
    img.alt = item.nombre;
    $('visorTitulo').textContent = item.nombre;
    $('visorTexto').textContent = item.texto || '';
    $('visorWa').href = enlaceWA(`Hola Vitrox, me interesa el espejo ${item.nombre}. ¿Qué medidas y precios tienen?`);
    ponerLuz('calida');
    img.className = modo === 'modelo' ? 'calida' : '';
  };

  const abrirVisor = (nuevaLista, indice, nuevoModo) => {
    lista = nuevaLista;
    actual = indice;
    modo = nuevoModo;
    visor.classList.toggle('solo-foto', modo === 'foto');
    pintarVisor();
    visor.showModal();
  };

  const mover = (paso) => {
    actual = (actual + paso + lista.length) % lista.length; // da la vuelta al llegar al final
    pintarVisor();
  };

  // Botones de luz dentro del visor
  const ponerLuz = (luz) => {
    $('visorLuz').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.luz === luz));
    if (modo === 'modelo') $('visorImg').className = luz;
  };
  $('visorLuz').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) ponerLuz(b.dataset.luz);
  });

  // Abrir desde una tarjeta de modelo o desde la galería
  $('listaModelos').addEventListener('click', (e) => {
    const b = e.target.closest('[data-modelo]');
    if (b) abrirVisor(modelos, Number(b.dataset.modelo), 'modelo');
  });
  $('galeria').addEventListener('click', (e) => {
    const b = e.target.closest('[data-foto]');
    if (!b) return;
    const fotos = trabajos.map((t) => ({ foto: t.foto, nombre: t.texto }));
    abrirVisor(fotos, Number(b.dataset.foto), 'foto');
  });

  $('visorAnt').addEventListener('click', () => mover(-1));
  $('visorSig').addEventListener('click', () => mover(1));
  $('visorCerrar').addEventListener('click', () => visor.close());
  // Cerrar al tocar el fondo oscuro (fuera de la caja)
  visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
  // Flechas del teclado
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mover(-1);
    if (e.key === 'ArrowRight') mover(1);
  });

  // ---------- 6. COMPARADOR DE LUZ ----------
  // El range va de 0 a 100; guardamos el valor en la variable CSS --corte
  $('rangoLuz').addEventListener('input', (e) => {
    $('comparador').style.setProperty('--corte', `${e.target.value}%`);
  });

  // ---------- 7. FORMULARIOS ----------

  // Abre WhatsApp; si el navegador bloquea la ventana, deja un botón visible para abrirlo a mano
  const abrirWhatsApp = (form, mensaje) => {
    const url = enlaceWA(mensaje);
    let respaldo = form.querySelector('.respaldo');
    if (!respaldo) {
      respaldo = document.createElement('a');
      respaldo.className = 'btn btn-borde respaldo';
      respaldo.target = '_blank';
      respaldo.rel = 'noopener';
      respaldo.textContent = 'Si WhatsApp no se abrió, toca aquí';
      form.append(respaldo);
    }
    respaldo.href = url;
    registrar('whatsapp', form.id === 'formCotizar' ? 'cotizador' : 'visita técnica');
    try { window.open(url, '_blank', 'noopener'); } catch (err) { /* queda el botón de respaldo */ }
  };

  // Cotizador: arma el texto con lo que la persona llenó
  const formCot = $('formCotizar');
  const mensajeCotizacion = () => {
    const d = Object.fromEntries(new FormData(formCot));
    return [
      'Hola Vitrox, quiero cotizar un espejo LED:',
      `• Forma: ${d.forma}`,
      d.ancho || d.alto ? `• Medidas: ${d.ancho || '?'} x ${d.alto || '?'} cm (ancho x alto)` : '',
      `• Luz: ${d.luz}`,
      `• Entrega: ${d.entrega}`,
      d.zona ? `• Zona: ${d.zona}` : '',
      d.detalle ? `• Detalles: ${d.detalle}` : '',
      d.nombre ? `Mi nombre es ${d.nombre}.` : '',
    ].filter(Boolean).join('\n'); // filter(Boolean) quita las líneas vacías
  };
  // Vista previa en vivo: se actualiza con cada tecla o clic
  const actualizarPrevia = () => { $('previaMensaje').textContent = mensajeCotizacion(); };
  formCot.addEventListener('input', actualizarPrevia);
  actualizarPrevia();

  formCot.addEventListener('submit', (e) => {
    e.preventDefault(); // evita que la página se recargue
    abrirWhatsApp(formCot, mensajeCotizacion());
  });

  // Visita técnica: revisa campos obligatorios antes de enviar
  const formVis = $('formVisita');
  formVis.addEventListener('submit', (e) => {
    e.preventDefault();
    const obligatorios = [...formVis.querySelectorAll('[required]')];
    const vacios = obligatorios.filter((c) => !c.value.trim());
    obligatorios.forEach((c) => c.setAttribute('aria-invalid', vacios.includes(c)));
    formVis.querySelector('.error').textContent = vacios.length ? 'Completa los campos marcados con *.' : '';
    if (vacios.length) { vacios[0].focus(); return; }

    const d = Object.fromEntries(new FormData(formVis));
    const mensaje = [
      'Hola Vitrox, quisiera una visita técnica para un proyecto:',
      `• Empresa / edificio: ${d.empresa}`,
      `• Contacto: ${d.contacto}`,
      `• Tipo: ${d.tipo}`,
      d.cantidad ? `• Cantidad aproximada: ${d.cantidad} espejos` : '',
      d.zona ? `• Lugar de la obra: ${d.zona}` : '',
    ].filter(Boolean).join('\n');
    abrirWhatsApp(formVis, mensaje);
  });

  // ---------- 8. RESEÑAS Y PREGUNTAS ----------

  // Si todavía no hay reseñas reales, se muestran 3 espacios vacíos marcados
  $('listaResenas').innerHTML = resenas.length
    ? resenas.map((r) => `
        <figure class="resena revelar">
          <div class="estrellas" aria-label="${r.estrellas} de 5 estrellas">${'★'.repeat(r.estrellas)}</div>
          <blockquote>${esc(r.texto)}</blockquote>
          <figcaption>${esc(r.nombre)}</figcaption>
        </figure>`).join('')
    : [1, 2, 3].map(() =>
        '<div class="resena pendiente revelar">Espacio para una reseña real de cliente<br>(pendiente)</div>').join('');

  $('listaFaq').innerHTML = preguntas.map(([p, r]) => `
    <details class="revelar">
      <summary>${esc(p)}</summary>
      <p>${esc(r)}</p>
    </details>`).join('');

  // ---------- 9. ¿ABIERTO AHORA? ----------
  // Usa la hora de Bolivia (America/La_Paz) aunque quien mira esté en otro país.
  const estado = $('estadoTienda');
  try {
    const partes = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/La_Paz', weekday: 'short', hour: 'numeric', hour12: false,
    }).formatToParts(new Date());
    const dia = partes.find((p) => p.type === 'weekday').value;   // 'Mon', 'Tue'…
    const hora = Number(partes.find((p) => p.type === 'hour').value);
    const abierto = dia !== 'Sun' && hora >= 10 && hora < 19;
    estado.textContent = abierto ? 'Abierto ahora · cerramos a las 19:00' : 'Cerrado ahora · abrimos de lunes a sábado a las 10:00';
    estado.classList.add(abierto ? 'abierto' : 'cerrado');
  } catch (err) {
    estado.remove(); // si el navegador no soporta zonas horarias, simplemente no se muestra
  }

  // ---------- 10. MENÚ, CABECERA Y ANIMACIONES ----------

  const menuBtn = $('menuBtn');
  const menu = $('menu');
  menuBtn.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    menuBtn.setAttribute('aria-expanded', abierto);
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      menu.classList.remove('abierto');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Cabecera más delgada al bajar
  const cabecera = $('cabecera');
  addEventListener('scroll', () => cabecera.classList.toggle('compacta', scrollY > 40), { passive: true });

  // Aparición al hacer scroll con IntersectionObserver (avisa cuando un elemento entra en pantalla)
  const revelables = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          observador.unobserve(en.target); // solo se anima una vez
        }
      });
    }, { threshold: 0.12 });
    revelables.forEach((el) => {
      // Pequeño retraso entre hermanos para un efecto "en cascada"
      const pos = [...el.parentElement.children].indexOf(el);
      el.style.transitionDelay = `${Math.min(pos, 6) * 70}ms`;
      observador.observe(el);
    });
  } else {
    revelables.forEach((el) => el.classList.add('visible'));
  }

  // Botones de WhatsApp (al final, para incluir los de las tarjetas creadas arriba)
  activarWA();

  // ---------- 11. ESTADÍSTICAS ----------
  // Una visita por pestaña (sessionStorage evita contar cada recarga)
  try {
    if (!sessionStorage.getItem('vitrox_visita')) {
      sessionStorage.setItem('vitrox_visita', '1');
      registrar('visita', document.referrer ? new URL(document.referrer).hostname : 'directo');
    }
  } catch (err) { /* navegador sin sessionStorage: no se cuenta */ }

  // Clics en cualquier botón de WhatsApp. "origen" dice de qué botón vino.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-wa]');
    if (!a) return;
    const origen = a.dataset.origen || (a.closest('.barra-accion') ? 'botón fijo' : a.closest('section')?.id || 'otro');
    registrar('whatsapp', origen);
  });

  $('anio').textContent = new Date().getFullYear();
}
