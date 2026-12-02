(() => {
  const legacyResponses = {
    music: {
      calma: 'Demostración: una experiencia podría explorar selecciones asociadas a un ambiente tranquilo.',
      energia: 'Demostración: una experiencia podría explorar selecciones asociadas a un ambiente enérgico.',
      enfoque: 'Demostración: una experiencia podría explorar selecciones asociadas a un ambiente de enfoque.'
    },
    mindtrace: {
      lenguaje: 'Vista de ejemplo: espacio para revisar observaciones lingüísticas con contexto y revisión humana.',
      consistencia: 'Vista de ejemplo: espacio para contrastar segmentos relacionados sin inferir veracidad.',
      evidencia: 'Vista de ejemplo: espacio para organizar vínculos entre evidencias documentadas.'
    },
    tactical: {
      presion: 'Consulta de ejemplo: ¿Qué aspectos del esquema de presión alta conviene analizar?',
      transicion: 'Consulta de ejemplo: ¿Qué elementos ayudan a describir las transiciones del equipo?',
      metricas: 'Consulta de ejemplo: ¿Qué métricas de equipo serían útiles para esta pregunta?'
    }
  };
  document.querySelectorAll('.prototype').forEach((prototype) => {
    const key = prototype.dataset.prototype;
    const select = prototype.querySelector('select');
    const button = prototype.querySelector('button');
    const output = prototype.querySelector('.prototype-output');
    button.addEventListener('click', () => {
      output.textContent = legacyResponses[key]?.[select.value] || 'Demostración local disponible.';
    });
  });

  // Tactical IQ prototype: synthetic match data, adaptive capabilities, local only.
  const tactical = document.querySelector('[data-tactical-iq]');
  if (tactical) {
    const matches = {
      'demo-a': {
        score: '1 — 0', teams: ['Puerto Norte', 'Deportivo Farallón'],
        first: { possession: '56%', shots: '7', passes: '218', note: 'Puerto Norte avanzó con más secuencias por banda izquierda.' },
        second: { possession: '49%', shots: '4', passes: '181', note: 'Farallón adelantó la presión; crecieron las pérdidas en salida.' },
        positions: [[135,210],[215,110],[220,205],[220,306],[320,153],[328,260],[405,102],[414,197],[410,302],[505,154],[535,250]],
        opponents: [[590,210],[530,100],[535,205],[535,306],[450,155],[450,265],[365,100],[365,195],[365,310],[285,150],[270,255]],
        links: [[4,6],[4,7],[5,8],[7,9],[9,10],[2,4],[1,2]],
        heat: [[505,155,47],[415,205,39],[535,253,27]],
        events: [{time:'18:20',text:'Tres progresiones por banda izquierda en la secuencia de ejemplo.'},{time:'33:05',text:'Recepción entre lateral y central en una jugada simulada.'}],
        players: {pivot:['34','21','5'],wing:['18','7','2'],back:['29','12','6']}
      },
      'demo-b': {
        score: '2 — 2', teams: ['Unión del Valle', 'Atlético Bruma'],
        first: { possession: '61%', shots: '5', passes: '246', note: 'Unión mantuvo el balón, con progresión central limitada.' },
        second: { possession: '45%', shots: '8', passes: '174', note: 'Bruma encontró transiciones tras recuperar en medio campo.' },
        positions: [[135,210],[210,100],[218,205],[214,310],[315,145],[320,270],[410,100],[408,205],[412,310],[510,155],[530,265]],
        opponents: [[590,210],[535,100],[535,205],[535,310],[455,145],[455,270],[370,100],[370,205],[370,310],[285,155],[270,265]],
        links: [[4,6],[4,7],[5,8],[7,9],[9,10],[3,5],[5,7]],
        heat: [[414,205,45],[510,155,30],[320,270,25]],
        events: [{time:'24:10',text:'Secuencia ficticia termina con pase lateral bajo presión.'},{time:'67:42',text:'Recuperación y transición rápida de Bruma en la simulación.'}],
        players: {pivot:['41','26','7'],wing:['15','9','1'],back:['32','14','8']}
      }
    };
    const q = (selector) => tactical.querySelector(selector);
    const safe = (value) => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const match = () => matches[q('#tiq-match').value];
    const has = (name) => q(`[data-source="${name}"]`).checked;
    const checks = tactical.querySelectorAll('[data-source]');

    function renderField() {
      const data = match();
      const phase = q('#tiq-phase').value;
      const period = q('#tiq-period').value;
      q('#tiq-phase-title').textContent = phase === 'attack' ? 'Progresión ofensiva' : phase === 'defense' ? 'Organización defensiva' : 'Transición';
      const heat = q('#tiq-heat');
      const links = q('#tiq-links');
      const players = q('#tiq-players');
      const advice = q('#tiq-advice');
      heat.innerHTML = has('events') ? data.heat.map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') : '';
      links.innerHTML = has('events') ? data.links.map(([a,b]) => `<line x1="${data.positions[a][0]}" y1="${data.positions[a][1]}" x2="${data.positions[b][0]}" y2="${data.positions[b][1]}"/>`).join('') : '';
      players.innerHTML = has('tracking') ? data.positions.map(([x,y],i) => `<circle class="tiq-home-player" cx="${x}" cy="${y}" r="9"><title>${safe(data.teams[0])} · posición ficticia ${i+1}</title></circle>`).join('') + data.opponents.map(([x,y],i) => `<circle class="tiq-away-player" cx="${x}" cy="${y}" r="9"><title>${safe(data.teams[1])} · posición ficticia ${i+1}</title></circle>`).join('') : '';
      if (phase === 'attack' && has('tracking')) advice.innerHTML = '<path d="M320 240 C380 225 430 170 492 148" marker-end="url(#tiq-arrow)"/><defs><marker id="tiq-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z"/></marker></defs>';
      else if (phase === 'defense' && has('tracking')) advice.innerHTML = '<path d="M510 140 C475 168 455 200 430 225" marker-end="url(#tiq-arrow)"/><defs><marker id="tiq-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z"/></marker></defs>';
      else if (phase === 'transition' && has('tracking')) advice.innerHTML = '<path d="M300 300 C350 270 390 215 445 178" marker-end="url(#tiq-arrow)"/><defs><marker id="tiq-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z"/></marker></defs>';
      else advice.innerHTML = '';
      const p = data[period];
      q('#tiq-period-summary').textContent = `${period === 'first' ? 'Primer' : 'Segundo'} tiempo · ${p.note}${has('video') ? ' · tiempos de video solo ilustrativos.' : ''}`;
    }

    function renderMetrics() {
      const data = match();
      const p = data[q('#tiq-period').value];
      const items = [
        ['Posesión', has('events') ? p.possession : 'No disponible', 'requiere eventos'],
        ['Tiros', has('events') ? p.shots : 'No disponible', 'registro de eventos'],
        ['Pases', has('events') ? p.passes : 'No disponible', 'registro de eventos'],
        ['Distancia máxima', has('tracking') ? '10.8 km' : 'No disponible', has('tracking') ? 'tracking ficticio · demo' : 'requiere tracking completo']
      ];
      q('#tiq-metrics').innerHTML = items.map(([label,value,note]) => `<article class="tiq-metric"><span>${safe(label)}</span><strong>${safe(value)}</strong><small>${safe(note)}</small></article>`).join('');
      renderPlayer();
    }

    function renderPlayer() {
      const values = match().players[q('#tiq-player').value];
      const names = ['Pases progresivos','Recuperaciones','Oportunidades creadas'];
      const rows = names.map((label,i) => `<div><span>${label}</span><b>${has('events') ? values[i] : '—'}</b></div>`).join('');
      const distance = has('tracking') ? '<div><span>Distancia (solo demo)</span><b>9.6 km</b></div>' : '<div class="tiq-unavailable"><span>Distancia</span><b>No disponible</b><small>Se requieren trayectorias calibradas del partido.</small></div>';
      const notes = {pivot:['Progresión con pase','Creación en último tercio'],wing:['Llegadas a zona de creación','Recuperaciones'],back:['Apoyo por banda','Creación directa']};
      const note = notes[q('#tiq-player').value];
      q('#tiq-player-card').innerHTML = `${rows}${distance}<p>Fortaleza de demo: ${note[0]}. Aspecto a revisar: ${note[1]}. Indicadores ficticios; contexto de minutos y rol no modelado.</p>`;
    }

    function answer(text) {
      const data = match();
      const lower = text.toLowerCase();
      let response;
      if (/distancia|corri[oó]|qui[eé]n.*corri/.test(lower)) {
        response = has('tracking') ? 'La demo asigna 10.8 km al máximo de equipo, pero no identifica una persona concreta en una fuente real. Esta cifra es ficticia y no debe leerse como dato calculado.' : 'No puedo determinar quién recorrió más distancia porque esta selección no tiene tracking activado. Harían falta trayectorias completas, sincronizadas y calibradas; eventos o video convencional no bastan.';
      } else if (/cambi[oó]|periodo|tiempo/.test(lower)) {
        response = has('events') ? `En esta simulación la posesión pasa de ${data.first.possession} a ${data.second.possession} y los tiros de ${data.first.shots} a ${data.second.shots}. Es un resumen descriptivo inventado; por sí solo no explica causalmente el resultado.` : 'Sin eventos no puedo comparar estadísticas entre periodos. Se necesitaría un feed de eventos del mismo encuentro; no completaré la respuesta con otro partido.';
      } else if (/penetr|defensa|estrateg|ajuste/.test(lower)) {
        response = has('events') ? 'Hipótesis de demo: probar amplitud y una llegada interior al intervalo lateral-central. La simulación señala las secuencias ficticias 18:20 y 33:05. Hace falta revisar video/tracking autorizado y contrastar la organización defensiva antes de recomendarlo en campo.' : 'No hay evidencia de eventos para sustentar un ajuste. Puedo describir qué datos se necesitan: secuencias de progresión, posiciones del bloque rival y fase del juego.';
      } else if (/formaci|marcador|gol|gan[oó]/.test(lower)) {
        response = has('events') ? `Marcador ficticio: ${data.teams[0]} ${data.score} ${data.teams[1]}. La demo no incluye alineaciones verificadas ni autores de gol.` : 'El marcador/alineaciones no están disponibles al desactivar eventos. No puedo inferir quién anotó ni qué formación se usó.';
      } else {
        response = has('events') ? `Respuesta de simulación para “${text}”: revisaría los eventos registrados del periodo y los contrastaría con la fuente. No se ejecuta análisis real en esta página.` : 'Esta selección no incluye eventos. La aplicación real señalaría la limitación y solicitaría datos autorizados del encuentro.';
      }
      q('#tiq-answer').innerHTML = `<p>${safe(response)}</p><small>Fuente simulada: ${has('events') ? 'eventos ficticios' : 'sin evento disponible'}${has('video') ? ' · ' + safe(data.events[0].time) : ''}</small>`;
    }

    function update() {
      const data = match();
      q('.tactical-head h3').innerHTML = `${safe(data.teams[0])} <span>${safe(data.score)}</span> ${safe(data.teams[1])}`;
      const active = Array.from(checks).filter((c) => c.checked).map((c) => c.parentElement.textContent.trim());
      q('#tiq-source-status').textContent = active.length ? `Demo: ${active.join(' + ')}` : 'Sin fuentes seleccionadas';
      renderField(); renderMetrics();
    }
    checks.forEach((control) => control.addEventListener('change', update));
    ['#tiq-match','#tiq-period','#tiq-phase'].forEach((selector) => q(selector).addEventListener('change', update));
    q('#tiq-player').addEventListener('change', renderPlayer);
    q('#tiq-chat-form').addEventListener('submit', (event) => { event.preventDefault(); const input = q('#tiq-question'); if (input.value.trim()) answer(input.value.trim()); });
    tactical.querySelectorAll('[data-question]').forEach((button) => button.addEventListener('click', () => { q('#tiq-question').value = button.dataset.question; answer(button.dataset.question); }));
    update();
  }

  // MindTrace prototype: synthetic, local-only interview evidence explorer.
  const mindtrace = document.querySelector('[data-mindtrace]');
  if (mindtrace) {
    const interviews = {
      studio: {
        title: 'Entrega de utilería · entrevista A',
        turns: [
          { id: 'a1', time: '00:00:12', speaker: 'interviewer', label: 'Entrevistadora', kind: 'open', text: 'Cuénteme qué ocurrió con la caja azul al cerrar el estudio.', question: true },
          { id: 'a2', time: '00:00:28', speaker: 'guest', label: 'Entrevistado', kind: 'answer', text: 'A eso de las seis dejé la caja azul en la mesa de edición.', question: false },
          { id: 'a3', time: '00:00:46', speaker: 'interviewer', label: 'Entrevistadora', kind: 'leading', text: 'Entonces, la caja azul quedó en la mesa de edición, ¿correcto?', question: true },
          { id: 'a4', time: '00:01:01', speaker: 'guest', label: 'Entrevistado', kind: 'answer', text: 'Sí, creo que sí. Después fui a cerrar la puerta del estudio.', question: false },
          { id: 'a5', time: '00:01:24', speaker: 'interviewer', label: 'Entrevistadora', kind: 'followup', text: '¿Qué recuerda que hizo después de cerrar la puerta?', question: true },
          { id: 'a6', time: '00:01:38', speaker: 'guest', label: 'Entrevistado', kind: 'answer', text: 'No recuerdo si la puerta quedó con seguro; salí por el pasillo.', question: false }
        ],
        metrics: [{ label: 'Palabras por respuesta', value: '13.5', note: 'media · demo' }, { label: 'MATTR', value: '0.82', note: 'ventana 10 · demo' }, { label: 'Marcadores de duda', value: '2', note: 'lista ficticia · demo' }, { label: 'Entidades/tiempos', value: '3', note: 'detectadas · demo' }],
        topics: [{ label: 'Caja azul', value: 76 }, { label: 'Mesa de edición', value: 58 }, { label: 'Salida del estudio', value: 42 }],
        claims: [
          { tag: 'AFIRMACIÓN A', text: 'La caja quedó en la mesa de edición, cerca de las seis.', id: 'a2', relation: 'Menciona ubicación y hora aproximada.' },
          { tag: 'AFIRMACIÓN B', text: 'En la respuesta siguiente confirma la mesa, después de que la entrevistadora la menciona.', id: 'a4', relation: 'La respuesta sigue a una pregunta cerrada que repite ese lugar; revisar contexto antes de tratarla como corroboración independiente.' }
        ],
        question: { kind: 'Pregunta abierta', text: '“Cuénteme qué ocurrió con la caja azul al cerrar el estudio.”', note: 'Invita un relato amplio. Etiqueta de demostración; no es una evaluación metodológica.' },
        graph: [
          { id: 'g-a2', label: 'Afirmación: caja en mesa', type: 'claim', x: 4, y: 28, detail: 'Afirmación extraída del turno A2. Fuente: entrevista A, 00:00:28, entrevistado.' },
          { id: 'g-event', label: 'Evento: cierre del estudio', type: 'event', x: 38, y: 8, detail: 'Evento nombrado en las preguntas y respuestas. Es un nodo de organización, no un hecho corroborado externamente.' },
          { id: 'g-a4', label: 'Confirmación tras pregunta', type: 'claim', x: 38, y: 55, detail: 'Turno A4 responde a una pregunta que repite “mesa de edición”. No cuenta como fuente independiente en esta demo.' },
          { id: 'g-source', label: 'Fuente · A2 / A4', type: 'source', x: 73, y: 31, detail: 'Abrir A2 (00:00:28) y A4 (00:01:01). Los timestamps son inventados para el prototipo.' }
        ],
        edges: [{ from: 'g-a2', to: 'g-event', label: 'menciona' }, { from: 'g-event', to: 'g-a4', label: 'contexto' }, { from: 'g-a4', to: 'g-source', label: 'cita' }]
      },
      followup: {
        title: 'Entrega de utilería · entrevista B',
        turns: [
          { id: 'b1', time: '00:00:09', speaker: 'interviewer', label: 'Entrevistadora', kind: 'open', text: '¿Dónde recuerda haber dejado la caja azul?', question: true },
          { id: 'b2', time: '00:00:24', speaker: 'guest', label: 'Entrevistado', kind: 'answer', text: 'La dejé junto a la entrada, quizá cerca del pasillo.', question: false },
          { id: 'b3', time: '00:00:43', speaker: 'interviewer', label: 'Entrevistadora', kind: 'leading', text: 'La mesa era el lugar habitual para dejarla, ¿verdad?', question: true },
          { id: 'b4', time: '00:00:58', speaker: 'guest', label: 'Entrevistado', kind: 'answer', text: 'No recuerdo haber dicho mesa. Puede que estuviera junto a la entrada.', question: false },
          { id: 'b5', time: '00:01:19', speaker: 'interviewer', label: 'Entrevistadora', kind: 'multiple', text: '¿La dejó antes de cerrar y alguien más la movió después?', question: true },
          { id: 'b6', time: '00:01:33', speaker: 'guest', label: 'Entrevistado', kind: 'answer', text: 'No sé si alguien la movió; no vi quién cerró el estudio.', question: false }
        ],
        metrics: [{ label: 'Palabras por respuesta', value: '11.0', note: 'media · demo' }, { label: 'MATTR', value: '0.78', note: 'ventana 10 · demo' }, { label: 'Marcadores de duda', value: '3', note: 'lista ficticia · demo' }, { label: 'Entidades/tiempos', value: '2', note: 'detectadas · demo' }],
        topics: [{ label: 'Caja azul', value: 81 }, { label: 'Entrada / pasillo', value: 64 }, { label: 'Cierre del estudio', value: 38 }],
        claims: [
          { tag: 'AFIRMACIÓN A', text: 'En la entrevista A se nombra la mesa de edición.', id: 'a2', relation: 'Fuente distinta: entrevista A, respuesta espontánea inicial.' },
          { tag: 'AFIRMACIÓN B', text: 'En entrevista B se menciona la entrada; la mesa aparece primero en la pregunta.', id: 'b2', relation: 'Posible diferencia de ubicación. La pregunta B3 introduce “mesa”; revisar independencia, referente y recuerdo antes de concluir.' }
        ],
        question: { kind: 'Sugestiva / contiene dato', text: '“La mesa era el lugar habitual para dejarla, ¿verdad?”', note: 'La palabra “mesa” aparece en la pregunta antes de la respuesta B4; etiqueta por regla para revisar, no por intención atribuida.' },
        graph: [
          { id: 'g-a', label: 'A · mesa de edición', type: 'claim', x: 4, y: 8, detail: 'Referencia A2 (entrevista A, 00:00:28). La ubicación aparece en respuesta a invitación abierta.' },
          { id: 'g-b', label: 'B · junto a entrada', type: 'claim', x: 4, y: 56, detail: 'Referencia B2 (entrevista B, 00:00:24). La respuesta menciona entrada/pasillo.' },
          { id: 'g-q', label: 'Pregunta introduce “mesa”', type: 'event', x: 39, y: 31, detail: 'Referencia B3 (entrevista B, 00:00:43). Pregunta cerrada con “mesa” y “habitual” antes de la respuesta siguiente.' },
          { id: 'g-review', label: 'Revisión contextual', type: 'source', x: 74, y: 31, detail: 'Comparación A2/B2: posible diferencia semántica. Consultar pregunta y respuestas completas; no es contradicción probada.' }
        ],
        edges: [{ from: 'g-a', to: 'g-review', label: 'comparar' }, { from: 'g-b', to: 'g-review', label: 'comparar' }, { from: 'g-q', to: 'g-review', label: 'contextualiza' }]
      }
    };

    let activeSpeaker = 'all';
    const caseSelect = mindtrace.querySelector('#mt-case');
    const turnsNode = mindtrace.querySelector('#mt-turns');
    const safeText = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
    const current = () => interviews[caseSelect.value];

    function renderTurns() {
      const data = current();
      turnsNode.innerHTML = data.turns.filter((turn) => activeSpeaker === 'all' || turn.speaker === activeSpeaker).map((turn) => `
        <li class="turn-item" id="mt-turn-${turn.id}">
          <button type="button" class="turn-button ${turn.speaker === 'interviewer' ? 'turn-interviewer' : 'turn-guest'}" data-turn="${turn.id}">
            <span class="turn-meta"><strong>${safeText(turn.label)}</strong><time>${safeText(turn.time)}</time><span class="turn-type">${turn.question ? 'PREGUNTA' : 'RESPUESTA'}</span></span>
            <span class="turn-copy">${safeText(turn.text)}</span>
          </button>
        </li>`).join('');
      turnsNode.querySelectorAll('[data-turn]').forEach((button) => button.addEventListener('click', () => showTurn(button.dataset.turn)));
    }

    function showTurn(id) {
      const turn = current().turns.find((item) => item.id === id);
      if (!turn) return;
      turnsNode.querySelectorAll('.turn-button').forEach((button) => button.classList.toggle('is-selected', button.dataset.turn === id));
      mindtrace.querySelector('#mt-evidence-detail').innerHTML = `<span class="panel-kicker">${safeText(current().title)} · ${safeText(turn.time)} · ${safeText(turn.label)}</span><p>“${safeText(turn.text)}”</p><small>Segmento ${safeText(turn.id)} · texto/transcripción ficticios · referencia temporal simulada</small>`;
      if (turn.question) {
        mindtrace.querySelector('#mt-question-kind').textContent = turn.kind === 'open' ? 'Abierta · demo' : turn.kind === 'leading' ? 'Contiene dato · demo' : turn.kind === 'multiple' ? 'Múltiple · demo' : 'Seguimiento · demo';
        mindtrace.querySelector('#mt-question-text').textContent = `“${turn.text}”`;
        mindtrace.querySelector('#mt-question-note').textContent = turn.kind === 'leading' ? 'Señal de revisión: “mesa” ya aparece en la pregunta. No se infiere intención.' : turn.kind === 'multiple' ? 'La pregunta contiene dos partes unidas; revisar si la respuesta cubre ambas.' : 'Etiqueta ilustrativa, clasificada por forma y revisable.';
      }
    }

    function renderCase() {
      const data = current();
      mindtrace.querySelector('#mt-transcript-title').textContent = data.title;
      renderTurns();
      mindtrace.querySelector('#mt-metrics').innerHTML = data.metrics.map((metric) => `<article class="metric-tile"><span>${safeText(metric.label)}</span><strong>${safeText(metric.value)}</strong><small>${safeText(metric.note)}</small></article>`).join('');
      mindtrace.querySelector('#mt-topics').innerHTML = data.topics.map((topic) => `<div class="topic-row"><span>${safeText(topic.label)}</span><div class="topic-track"><i style="width:${Number(topic.value)}%"></i></div><b>${Number(topic.value)}%</b></div>`).join('');
      mindtrace.querySelector('#mt-claims').innerHTML = data.claims.map((claim) => `<article class="claim-card"><span class="panel-kicker">${safeText(claim.tag)}</span><p>${safeText(claim.text)}</p><small>${safeText(claim.relation)}</small><button type="button" class="evidence-link" data-jump="${safeText(claim.id)}">Abrir evidencia · ${safeText(claim.id)}</button></article>`).join('');
      mindtrace.querySelectorAll('[data-jump]').forEach((button) => button.addEventListener('click', () => {
        const id = button.dataset.jump;
        if (!current().turns.some((turn) => turn.id === id)) {
          caseSelect.value = 'studio'; renderCase();
        }
        activeSpeaker = 'all';
        mindtrace.querySelectorAll('.speaker-filter').forEach((filter) => filter.classList.toggle('is-active', filter.dataset.speaker === 'all'));
        renderTurns(); showTurn(id);
      }));
      const q = data.question;
      mindtrace.querySelector('#mt-question-kind').textContent = q.kind;
      mindtrace.querySelector('#mt-question-text').textContent = q.text;
      mindtrace.querySelector('#mt-question-note').textContent = q.note;
      renderGraph(data);
      mindtrace.querySelector('#mt-evidence-detail').innerHTML = '<span class="panel-kicker">FRAGMENTO SELECCIONADO</span><p>Selecciona un turno para revisar contenido y fuente.</p>';
    }

    function renderGraph(data) {
      const graph = mindtrace.querySelector('#mt-graph');
      const nodePositions = Object.fromEntries(data.graph.map((node) => [node.id, node]));
      const edgeLines = data.edges.map((edge) => {
        const from = nodePositions[edge.from], to = nodePositions[edge.to];
        const x1 = from.x + 11, y1 = from.y + 10, x2 = to.x + 8, y2 = to.y + 10;
        return `<line x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%"/><text x="${(x1 + x2) / 2}%" y="${(y1 + y2) / 2 - 2}%">${safeText(edge.label)}</text>`;
      }).join('');
      graph.innerHTML = `<svg class="graph-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${edgeLines}</svg>${data.graph.map((node) => `<button type="button" class="graph-node graph-${safeText(node.type)}" data-node="${safeText(node.id)}" style="left:${node.x}%;top:${node.y}%"><span>${safeText(node.type === 'event' ? '◆' : node.type === 'source' ? '○' : '●')}</span>${safeText(node.label)}</button>`).join('')}`;
      graph.querySelectorAll('[data-node]').forEach((button) => button.addEventListener('click', () => {
        const node = data.graph.find((item) => item.id === button.dataset.node);
        mindtrace.querySelector('#mt-graph-detail').textContent = node.detail;
        const linkedId = node.id.match(/g-(a\d+|b\d+)/)?.[1];
        if (linkedId) showTurn(linkedId);
      }));
    }

    mindtrace.querySelectorAll('.speaker-filter').forEach((button) => button.addEventListener('click', () => {
      activeSpeaker = button.dataset.speaker;
      mindtrace.querySelectorAll('.speaker-filter').forEach((filter) => filter.classList.toggle('is-active', filter === button));
      renderTurns();
    }));
    caseSelect.addEventListener('change', () => { activeSpeaker = 'all'; mindtrace.querySelectorAll('.speaker-filter').forEach((filter) => filter.classList.toggle('is-active', filter.dataset.speaker === 'all')); renderCase(); });

    function answerChat(raw) {
      const query = raw.toLocaleLowerCase('es');
      let text, ids;
      if (/evento|ocurri|mencion/.test(query)) {
        text = 'En este escenario se mencionan la caja azul y su ubicación, además del cierre del estudio. Son eventos relatados en la transcripción simulada; no se corroboran fuera de ella.';
        ids = caseSelect.value === 'studio' ? ['a1', 'a2', 'a5', 'a6'] : ['b1', 'b2', 'b5', 'b6'];
      } else if (/difer|contradic|compar/.test(query)) {
        text = 'La entrevista A ubica la caja en la mesa de edición; la B la ubica junto a la entrada/pasillo. Es una posible diferencia de ubicación. En B, “mesa” aparece primero en la pregunta B3, así que no se trata como corroboración independiente. Revisar tiempos y contexto.';
        ids = ['a2', 'b2', 'b3', 'b4'];
      } else if (/neutral|seguimiento|pregunta/.test(query)) {
        text = 'Pregunta de seguimiento de ejemplo: “¿Qué recuerda que ocurrió desde que dejó la caja hasta que salió del estudio?” Evita asumir ubicación, motivo o quién la movió; una persona revisora debe adaptarla al propósito y contexto.';
        ids = caseSelect.value === 'studio' ? ['a2', 'a5', 'a6'] : ['b2', 'b3', 'b6'];
      } else if (/mesa|introdu|entrevistador/.test(query)) {
        text = 'En entrevista B, la pregunta B3 introduce “mesa” y “lugar habitual” antes de la respuesta B4. La etiqueta es una observación textual de este guion, no una conclusión sobre la entrevistadora.';
        ids = ['b2', 'b3', 'b4'];
      } else {
        text = 'No hay evidencia suficiente en la consulta para responder de forma específica. Prueba una pregunta sobre acontecimientos, diferencias, o contenido introducido por una pregunta.';
        ids = [];
      }
      const answer = mindtrace.querySelector('#mt-chat-answer');
      answer.innerHTML = `<p>${safeText(text)}</p>${ids.length ? `<div class="answer-citations">${ids.map((id) => `<button type="button" data-jump="${id}">Ver ${id.toUpperCase()}</button>`).join('')}</div>` : '<span class="abstain-badge">SIN EVIDENCIA RECUPERADA</span>'}`;
      answer.querySelectorAll('[data-jump]').forEach((button) => button.addEventListener('click', () => {
        const id = button.dataset.jump;
        if (!current().turns.some((turn) => turn.id === id)) { caseSelect.value = id.startsWith('a') ? 'studio' : 'followup'; renderCase(); }
        activeSpeaker = 'all'; mindtrace.querySelectorAll('.speaker-filter').forEach((filter) => filter.classList.toggle('is-active', filter.dataset.speaker === 'all'));
        renderTurns(); showTurn(id);
      }));
    }
    mindtrace.querySelectorAll('[data-mt-prompt]').forEach((button) => button.addEventListener('click', () => answerChat(button.textContent)));
    mindtrace.querySelector('#mt-chat-send').addEventListener('click', () => answerChat(mindtrace.querySelector('#mt-chat-input').value.trim()));
    mindtrace.querySelector('#mt-chat-input').addEventListener('keydown', (event) => { if (event.key === 'Enter') answerChat(event.currentTarget.value.trim()); });
    renderCase();
  }

  const demo = document.querySelector('[data-music-dna]');
  if (!demo) return;

  const controls = ['lyrics', 'sound', 'energy', 'rhythm', 'diversity', 'new', 'recent'];
  const slider = (key) => demo.querySelector(`#mix-${key}`);
  const asNumber = (value) => Number(value) / 100;
  const tracks = [...demo.querySelectorAll('.track-card')];
  const contextSelect = demo.querySelector('#demo-context');
  const scoreNode = (track) => track.querySelector('.track-score strong');

  function updateRanking() {
    const weights = Object.fromEntries(controls.map((key) => [key, asNumber(slider(key).value)]));
    const context = contextSelect.value;
    const scored = tracks.map((track) => {
      const field = (key) => Number(track.dataset[key]);
      let total = 0;
      let weightSum = 0;
      ['lyrics', 'sound', 'energy', 'rhythm', 'new', 'recent'].forEach((key) => {
        const weight = weights[key];
        if (weight > 0) {
          total += field(key) * weight;
          weightSum += weight;
        }
      });
      let score = weightSum ? total / weightSum : 0;
      const genres = new Set();
      demo.querySelectorAll('.track-card').forEach((card) => genres.add(card.dataset.genre));
      const contextualMatch = (track.dataset.context || '').split(' ').includes(context);
      if (context !== 'none') score += contextualMatch ? 0.12 : -0.04;
      score += weights.diversity * (genres.size > 1 ? 0.025 : 0);
      score = Math.max(0, Math.min(1, score));
      return { track, score };
    }).sort((a, b) => b.score - a.score);

    const list = demo.querySelector('#demo-recommendations');
    scored.forEach(({ track, score }) => {
      scoreNode(track).textContent = score.toFixed(2);
      list.appendChild(track);
    });
    demo.querySelector('#demo-result-count').textContent = `${tracks.length} opciones de demo · orden simulado`;
  }

  controls.forEach((key) => {
    const input = slider(key);
    const output = input.parentElement.querySelector('output');
    const sync = () => { output.value = `${input.value}%`; output.textContent = `${input.value}%`; updateRanking(); };
    input.addEventListener('input', sync);
  });
  contextSelect.addEventListener('change', updateRanking);

  demo.querySelector('#demo-reset').addEventListener('click', () => {
    const defaults = { lyrics: 55, sound: 75, energy: 55, rhythm: 45, diversity: 60, new: 65, recent: 35 };
    Object.entries(defaults).forEach(([key, value]) => {
      slider(key).value = value;
      const output = slider(key).parentElement.querySelector('output');
      output.value = `${value}%`;
      output.textContent = `${value}%`;
    });
    contextSelect.value = 'none';
    updateRanking();
  });

  const input = demo.querySelector('#demo-chat-input');
  const intentNode = demo.querySelector('#demo-intent');
  const responseNode = demo.querySelector('#demo-chat-response');
  const setWeight = (key, value) => { slider(key).value = value; slider(key).dispatchEvent(new Event('input', { bubbles: true })); };
  const processPrompt = () => {
    const text = input.value.trim();
    if (!text) {
      intentNode.textContent = 'Escribe o elige un ejemplo';
      responseNode.textContent = 'La demostración necesita una solicitud para clasificar una intención.';
      return;
    }
    const q = text.toLocaleLowerCase('es');
    if (/top 10|chart|ranking mundial/.test(q)) {
      intentNode.textContent = 'INFORMACIÓN ACTUALIZADA';
      responseNode.textContent = 'Este prototipo no consulta charts ni tiene conexión. En el producto se necesitaría una fuente vigente, región, fecha y metodología verificables; YouTube mostPopular no equivale por sí solo a un chart semanal de canciones.';
      return;
    }
    if (/letra|letras|desigualdad|tema lírico|tema lirico/.test(q)) {
      intentNode.textContent = 'BÚSQUEDA TEMÁTICA · DEMO';
      setWeight('lyrics', 90);
      responseNode.textContent = 'Intención de búsqueda semántica de letras. Sólo se ejecutaría sobre un corpus con autorización para el uso; aquí se reordena un catálogo ficticio.';
    } else if (/techno|reciente|nuevo|nueva/.test(q)) {
      intentNode.textContent = 'BÚSQUEDA ESPECÍFICA · DEMO';
      setWeight('recent', 85);
      responseNode.textContent = 'Intención de búsqueda por género/recencia. Las fechas y etiquetas de esta demo son inventadas; no se ha consultado un catálogo actual.';
    } else if (/tool|ritm|complej|similar/.test(q)) {
      intentNode.textContent = 'SIMILITUD ACÚSTICA · DEMO';
      setWeight('rhythm', 90);
      setWeight('sound', 82);
      responseNode.textContent = 'Intención de similitud por sonido y ritmo, con el género como criterio de diversidad. No se analizó a Tool ni se consultó su catálogo.';
    } else if (/cansad|energía|energia|activar/.test(q)) {
      intentNode.textContent = 'RECOMENDACIÓN CONTEXTUAL · DEMO';
      contextSelect.value = 'energy';
      setWeight('energy', 90);
      responseNode.textContent = 'El contexto declarado se aplica sólo a esta sesión simulada y no se guarda en el perfil histórico.';
    } else if (/enoj|desahog|catarsis/.test(q)) {
      intentNode.textContent = 'RECOMENDACIÓN CONTEXTUAL · DEMO';
      contextSelect.value = 'release';
      setWeight('energy', 78);
      responseNode.textContent = 'Se interpreta una preferencia temporal de escucha, no un diagnóstico ni una inferencia sobre la persona.';
    } else if (/triste|tranquil|acompañar/.test(q)) {
      intentNode.textContent = 'RECOMENDACIÓN CONTEXTUAL · DEMO';
      contextSelect.value = 'calm';
      setWeight('energy', 28);
      responseNode.textContent = 'Se aplica un contexto de escucha declarado para esta sesión; no se promete cambiar el estado de ánimo.';
    } else if (/común|perfil|favorit/.test(q)) {
      intentNode.textContent = 'CONSULTA DE PERFIL · DEMO';
      responseNode.textContent = 'En el producto se explicarían patrones observables de semillas y feedback autorizados. El perfil mostrado es ficticio.';
    } else if (/playlist|lista/.test(q)) {
      intentNode.textContent = 'ACCIÓN DE PLAYLIST · DEMO';
      responseNode.textContent = 'Puedes crear una lista local con el ranking simulado y revisarla antes de cualquier exportación.';
    } else {
      intentNode.textContent = 'RECOMENDACIÓN PERSONALIZADA · DEMO';
      responseNode.textContent = 'Consulta de ejemplo interpretada localmente. El producto real pediría detalles si la intención o las señales no fueran suficientes.';
    }
    updateRanking();
  };

  demo.querySelectorAll('.prompt-chip').forEach((button) => {
    button.addEventListener('click', () => { input.value = button.dataset.prompt; processPrompt(); });
  });
  demo.querySelector('#demo-send').addEventListener('click', processPrompt);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); processPrompt(); }
  });

  demo.querySelectorAll('.feedback-button').forEach((button) => {
    button.addEventListener('click', () => {
      const kind = button.dataset.feedback;
      const label = kind === 'both' ? 'sonido y letra' : kind === 'lyrics' ? 'letra' : 'sonido';
      demo.querySelector('#demo-playlist-status').textContent = `Feedback de ${label} registrado sólo en el estado visual de esta demostración; no se guarda ni modifica el perfil.`;
      button.classList.toggle('feedback-selected');
    });
  });

  demo.querySelector('#demo-playlist').addEventListener('click', () => {
    const titles = [...demo.querySelectorAll('.track-card')].slice(0, 5).map((track) => track.dataset.label);
    demo.querySelector('#demo-playlist-status').textContent = `Playlist ficticia creada localmente: ${titles.join(' · ')}. Sin exportar datos.`;
  });
  demo.querySelectorAll('.export-sim').forEach((button) => {
    button.addEventListener('click', () => {
      demo.querySelector('#demo-playlist-status').textContent = `Simulación: aquí se solicitaría consentimiento OAuth y se validaría la política vigente antes de exportar a ${button.dataset.export}. No se inició sesión ni se envió información.`;
    });
  });
  updateRanking();
})();

// Comparison page: local weighted decision aid. Scores are qualitative planning estimates.
(() => {
  const root = document.querySelector('[data-decision-matrix]');
  if (!root) return;

  const projects = [
    { id: 'music', name: 'Music DNA', color: '#A78BFA' },
    { id: 'mind', name: 'MindTrace', color: '#93B4F5' },
    { id: 'tactical', name: 'Tactical IQ', color: '#83CDB0' }
  ];

  const criteria = [
    { id: 'sevenDays', label: 'Viabilidad en siete días', scores: [3, 4, 3], notes: [
      'Factible si el corpus está preseleccionado; se excluyen APIs de catálogo/letras.',
      'Texto ficticio o consentido permite reducir el MVP a métricas, citas y reglas.',
      'Puede cerrarse con eventos de un partido; acceso a video/tracking es una puerta de entrada.'
    ] },
    { id: 'innovation', label: 'Innovación potencial', scores: [4, 4, 4], notes: [
      'Propone control explícito multimodal; la diferenciación es hipótesis frente a funciones existentes.',
      'Une preguntas, declaraciones y procedencia en grafo; debe validarse frente a herramientas existentes.',
      'Adapta herramientas y recomendaciones a modalidades disponibles; no se afirma novedad absoluta.'
    ] },
    { id: 'data', label: 'Disponibilidad de datos autorizados', scores: [2, 3, 3], notes: [
      'Catálogo, audio y letras tienen permisos distintos; Spotify no sirve como entrada analítica.',
      'Los ejemplos ficticios están disponibles; entrevistas reales requieren consentimiento y licencias concretas.',
      'StatsBomb ofrece contingencia de eventos; SoccerTrack v2 tiene acceso condicionado.'
    ] },
    { id: 'implementation', label: 'Facilidad de implementación', scores: [3, 4, 2], notes: [
      'Ranking y mixer son acotables, pero dependen de matching y features permitidos.',
      'Timeline, métricas y recuperación son realizables sobre transcripciones pequeñas.',
      'Sincronización y calibración hacen más costosa la integración multimodal.'
    ] },
    { id: 'cost', label: 'Costo favorable', scores: [3, 4, 3], notes: [
      'Modo local reduce gasto, pero licencias de música/letras pueden cambiar el presupuesto.',
      'Simulación/texto local evita inferencia pagada; almacenamiento seguro real añade costo.',
      'Eventos locales son livianos; video y tracking elevan almacenamiento/cómputo.'
    ] },
    { id: 'technicalRisk', label: 'Riesgo técnico bajo', scores: [3, 3, 2], notes: [
      'Riesgo por cobertura, matching y restricciones de proveedor; el fallback acota exposición.',
      'Riesgo de transcripción/NLI y fidelidad de citas se reduce con revisión humana.',
      'Errores de tracking, calibración y temporalidad afectan métricas y recomendaciones.'
    ] },
    { id: 'scalability', label: 'Potencial de escalabilidad', scores: [4, 4, 4], notes: [
      'Adaptadores y perfiles separados permiten crecer si se resuelven derechos del catálogo.',
      'El esquema de evidencia puede extenderse a idiomas/corpus con evaluación y controles.',
      'Las modalidades y herramientas permiten más partidos, condicionado a datos/licencias.'
    ] },
    { id: 'academic', label: 'Valor y evaluabilidad académica', scores: [4, 4, 3], notes: [
      'Se pueden comparar rankings con relevancia humana si existe catálogo autorizado y juicios.',
      'Métricas, citas y reglas permiten evaluación con etiquetas; muestras ficticias no generalizan.',
      'Métricas deterministas evaluables; interpretación táctica requiere anotación y especialistas.'
    ] },
    { id: 'demo', label: 'Impacto de la demostración', scores: [4, 4, 5], notes: [
      'Chat, sliders, ranking y playlist muestran control del usuario con datos de demostración.',
      'Timeline, grafo, evidencia y chat permiten recorrer un caso desde la cita.',
      'Campo, redes, mapas y fases tácticas dan una demostración visual de varias modalidades.'
    ] }
  ];

  const scenarios = {
    balanced: [3, 3, 3, 3, 3, 3, 3, 3, 3],
    sevenDays: [5, 2, 4, 5, 3, 4, 1, 3, 4],
    innovation: [2, 5, 2, 2, 2, 1, 3, 3, 5],
    rigor: [3, 3, 4, 3, 3, 4, 2, 5, 2],
    scalability: [1, 4, 2, 2, 3, 2, 5, 2, 4]
  };

  const scoreRows = root.querySelector('#decision-score-rows');
  const results = root.querySelector('#decision-results');
  const scenarioSelect = root.querySelector('#decision-scenario');
  const esc = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);

  scoreRows.innerHTML = criteria.map((criterion) => `
    <tr data-criterion="${criterion.id}">
      <th scope="row"><label class="decision-criterion" for="decision-weight-${criterion.id}">${esc(criterion.label)}</label><div class="decision-weight-control"><input id="decision-weight-${criterion.id}" type="range" min="0" max="5" step="1" value="3" aria-label="Peso de ${esc(criterion.label)}"><output for="decision-weight-${criterion.id}">3</output><span>/ 5</span></div></th>
      ${projects.map((project, index) => `<td><div class="decision-score-value" style="--project-color:${project.color}"><strong>${criterion.scores[index]}</strong><span>/ 5</span><i aria-hidden="true"><b style="width:${criterion.scores[index] * 20}%"></b></i></div><small>${esc(criterion.notes[index])}</small></td>`).join('')}
    </tr>`).join('');

  function renderRanking() {
    const weights = criteria.map((criterion) => Number(root.querySelector(`#decision-weight-${criterion.id}`).value));
    const denominator = weights.reduce((sum, weight) => sum + weight, 0);
    if (!denominator) {
      results.innerHTML = '<p class="decision-no-weight">Asigna un peso mayor que cero para calcular la comparación.</p>';
      return;
    }
    const ranking = projects.map((project, projectIndex) => {
      const weighted = criteria.reduce((sum, criterion, index) => sum + weights[index] * criterion.scores[projectIndex], 0);
      return { ...project, score: weighted / denominator };
    }).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    const highest = ranking[0].score;
    const tied = ranking.filter((project) => Math.abs(project.score - highest) < 1e-9);
    const tieText = tied.length > 1 ? `Empate en el primer lugar: ${tied.map((project) => project.name).join(' · ')}.` : `Mayor puntuación bajo estos pesos: ${ranking[0].name}.`;
    results.innerHTML = `<p class="decision-rank-note">${esc(tieText)} El orden resume solo este escenario y estos supuestos.</p><ol class="decision-ranking">${ranking.map((project, index) => `<li style="--project-color:${project.color}"><div class="decision-rank-title"><span class="decision-rank-number">${index + 1}</span><strong>${esc(project.name)}</strong><b>${project.score.toFixed(2)} <small>/ 5</small></b></div><div class="decision-rank-track" role="img" aria-label="${esc(project.name)}: ${project.score.toFixed(2)} de 5"><span style="width:${project.score * 20}%"></span></div></li>`).join('')}</ol>`;
  }

  function setWeights(name) {
    const weights = scenarios[name];
    if (!weights) return;
    criteria.forEach((criterion, index) => {
      const input = root.querySelector(`#decision-weight-${criterion.id}`);
      input.value = weights[index];
      input.parentElement.querySelector('output').value = String(weights[index]);
      input.parentElement.querySelector('output').textContent = String(weights[index]);
    });
    renderRanking();
  }

  criteria.forEach((criterion) => root.querySelector(`#decision-weight-${criterion.id}`).addEventListener('input', (event) => {
    event.currentTarget.parentElement.querySelector('output').value = event.currentTarget.value;
    event.currentTarget.parentElement.querySelector('output').textContent = event.currentTarget.value;
    scenarioSelect.value = 'custom';
    renderRanking();
  }));
  scenarioSelect.addEventListener('change', (event) => setWeights(event.currentTarget.value));
  root.querySelector('#decision-reset').addEventListener('click', () => {
    scenarioSelect.value = 'balanced';
    setWeights('balanced');
  });
  setWeights('balanced');
})();
