const canvas = document.getElementById("galaxyCanvas");
const ctx = canvas.getContext("2d");

const progressBadge = document.getElementById("progressBadge");
const guideBubble = document.getElementById("guideBubble");
const letterStage = document.getElementById("letterStage");
const envelopeScene = document.getElementById("envelopeScene");
const envelope = document.getElementById("envelope");
const btnContinue = document.getElementById("btnContinue");

const letterTitle = document.getElementById("letterTitle");
const letterBody = document.getElementById("letterBody");

// 10 cartas en orden estricto (1 a 10)
const LETTERS = [
  {
    title: "15 de julio",
    paragraphs: [
      "Creo que aquí fue cuando todo empezó. Esa tarde estamos conversando y echando broma normal, hasta que yo te lanzé una pregunta que lo cambió todo: ¿Cuál es la diferencia entre tú y yo?. La respuesta a eso era un simple chiste sin sentido que le había hecho a Camila un tiempo atrás. Nunca me había dado cuenta que se formaba la palabra 'tuyo' hasta que vos lo señalaste. Y cuando confirmaste que te considerabas mío me puse muy nerviosa; porque ciertamente no tenía planeado intentar nada con vos, incluso había dejado esos sentimientos atrás, o al menos eso intenté.",
    ]
  },
  {
    title: "22 de julio",
    paragraphs: [
      "Esa noche fue la primera vez que nos dimos la oportunidad de intentarlo. Me preguntaste qué te aseguraba que podría funcionar, y yo te fui completamente sincera. No podía asegurar que lo nuestro se iba a dar, pero sí que lo daría todo porque así fuera. Y cuando aceptaste me puse muy feliz, cosa que no me molesté en ocultar. No había necesidad, quería que vieras lo mucho que eso significaba para mí, lo mucho que vos me importabas.",
    ]
  },
  {
    title: "27 de agosto",
    paragraphs: [
      "En ese momento llevábamos algunos días de haber vuelto a ser amigos, y vos me hiciste una serie de preguntas en las que te confesé que me había sentido en una montaña rusa emocional y empezaba a dudar de que vos sintieras lo mismo. Pero días después me daría cuenta de que en realidad no era así.",
    ]
  },
  {
    title: "7 de septiembre",
    paragraphs: [
      "Esa fue la primera vez que vos me pediste intentarlo de nuevo. Cuando leí eso sentí una mezcla de alegría y miedo; porque sí, quería volver a darnos una oportunidad, pero tenía miedo de que a la semana volvieras a cambiar de opinión. Sin embargo, con los días ese miedo se fue. Se notaba que estabas cambiando, que te esforzabas por la relación. Ahí entendí que vos también me querías, y aprendí a comprenderte mejor.",
    ]
  },
  {
    title: "19 de octubre",
    paragraphs: [
      "Esa tarde llegaste de la orquesta diciéndome que necesitábamos hablar. Eso me asustó. Empezaste a contarme sobre la enfermedad del hígado de tu abuelo y mencionaste que aún no sabían si eso podía ser hereditario. Luego me dijiste todo por lo que pasaste al nacer y que casi no sobrevives. No sabes el miedo que sentí al enterarme de eso; fue una sensación desagradable en el pecho. Pensar en que existió una posibilidad de nunca haberte conocido, era algo que no podía ni quería imaginarme. Y cuando me preguntaste cómo me sentía con respecto a tu cicatriz, yo solo quería estar allí contigo y demostrarte con hechos que eso no importaba en lo más mínimo, porque yo me enamoré de quién eres como persona, con todo y tu terquedad. ",
    ]
  },
  {
    title: "11 de Noviembre",
    paragraphs: [
      "Otra vez habíamos vuelto a ser 'amigos'. Pero yo no pude aguantarme y te pregunté si de verdad íbamos a seguir fingiendo que éramos solo eso. Tu me confesaste algo que yo ya sabía: tenías miedo. En esa conversación confirmé lo que ya me venías demostrando; me amabas, pero había algo que te detenía.",
    ]
  },
  {
    title: "14 de Noviembre",
    paragraphs: [
      "Este es uno de mis días favoritos. Le contaste a tu mamá de mí. No te imaginas lo mucho que eso me emocionó, ni lo nerviosa que me puse. Literalmente me imaginé cómo sería conocerla, y no sabes cuántos escenarios me creé. O sea, Hablábamos De Mi Suegrita.",
    ]
  },
  {
    title: "9 de diciembre",
    paragraphs: [
      "Otro día en el que volvimos. Me dijiste 'te amo', y yo ya lo sabía, pero aún así mi corazón no dejaba de reaccionar al leerlo. Esa noche te disculpaste, y yo te propuse algo: ser solo tu amika hasta que me pidieras ser tu novia en persona. Cosa que no duró mucho, porque al día siguiente terminé aceptando ser tu casi novia. Que engatusador me saliste. ",
    ]
  },
  {
    paragraphs: [
      "Estos son solo algunos momentos que yo considero que marcaron nuestro camino. Como puedes ver, nuestra relación ha sido un poco compleja, pero no cambiaría absolutamente nada. Porque todo eso, bueno o malo, es lo que nos ha traído hasta acá. Y probablemente vamos a seguir teniendo dificultades en el futuro, y eso está bien, ya que son esas situaciones las que nos ayudan a crecer como pareja, al igual que individualmente.",
    ]
  },
  {
    title: "¡Feliz Navidad, Mi Terroncito",
    paragraphs: [
      "Espero te haya gustado este pequeño detalle.",
      "Te amo, como no tienes idea. Siempre tenlo presente."
    ]
  }
];

// 10 estrellas formando una constelación llamativa
const CONSTELLATION_NODES = [
  { x: 0.50, y: 0.16 },
  { x: 0.30, y: 0.26 },
  { x: 0.70, y: 0.26 },
  { x: 0.19, y: 0.41 },
  { x: 0.81, y: 0.41 },
  { x: 0.36, y: 0.49 },
  { x: 0.64, y: 0.49 },
  { x: 0.28, y: 0.64 },
  { x: 0.72, y: 0.64 },
  { x: 0.50, y: 0.75 }
];

const CONSTELLATION_EDGES = [
  [0, 1], [0, 2],
  [1, 2],
  [1, 3], [2, 4],
  [3, 5], [4, 6],
  [5, 6],
  [5, 7], [6, 8],
  [7, 9], [8, 9],
  [1, 5], [2, 6]
];

const STAR_COLORS = [
  [255, 255, 255],
  [214, 232, 255],
  [184, 206, 255],
  [244, 210, 248],
  [255, 224, 182]
];

let width = 0;
let height = 0;
let dpr = 1;

const nebulaCanvas = document.createElement("canvas");
const nebulaCtx = nebulaCanvas.getContext("2d");

let nextLetterIndex = 0;
let openedCount = 0;
let stageOpen = false;
let letterRevealed = false;
let finishedAll = false;

const liveStars = Array.from({ length: 340 }, () => {
  const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
  const bright = Math.random() > 0.87;
  return {
    x: Math.random(),
    y: Math.random(),
    r: bright ? Math.random() * 1.45 + 1.0 : Math.random() * 0.9 + 0.25,
    color,
    bright,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.02 + 0.006,
    driftX: (Math.random() - 0.5) * 0.00005,
    driftY: (Math.random() - 0.5) * 0.00004
  };
});

const swirlStars = Array.from({ length: 260 }, (_, i) => {
  const arm = i % 2 === 0 ? 0 : Math.PI;
  const dist = Math.pow(Math.random(), 0.72) * 0.48;
  const angle = arm + dist * 7.2 + (Math.random() - 0.5) * 0.55;
  const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
  return {
    dist,
    angle,
    size: Math.random() * 1.35 + 0.3,
    alpha: Math.random() * 0.7 + 0.2,
    color,
    phase: Math.random() * Math.PI * 2
  };
});

let shootingStar = null;
let nextMeteorTime = 2600;

function drawSoftEllipse(ctxTarget, cx, cy, rx, ry, angle, stops) {
  ctxTarget.save();
  ctxTarget.translate(cx, cy);
  ctxTarget.rotate(angle);
  ctxTarget.scale(rx, ry);
  const grad = ctxTarget.createRadialGradient(0, 0, 0.02, 0, 0, 1);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctxTarget.fillStyle = grad;
  ctxTarget.beginPath();
  ctxTarget.arc(0, 0, 1, 0, Math.PI * 2);
  ctxTarget.fill();
  ctxTarget.restore();
}

function buildRealisticGalaxyLayer() {
  const scale = 0.85;
  nebulaCanvas.width = Math.max(1, Math.floor(width * scale));
  nebulaCanvas.height = Math.max(1, Math.floor(height * scale));
  const nw = nebulaCanvas.width;
  const nh = nebulaCanvas.height;

  nebulaCtx.fillStyle = "#010206";
  nebulaCtx.fillRect(0, 0, nw, nh);

  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * nw;
    const y = Math.random() * nh;
    const r = Math.random() < 0.85 ? Math.random() * 0.65 + 0.15 : Math.random() * 1.15 + 0.5;
    const [cr, cg, cb] = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
    const alpha = Math.random() * 0.65 + 0.12;
    nebulaCtx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(2)})`;
    nebulaCtx.beginPath();
    nebulaCtx.arc(x, y, r, 0, Math.PI * 2);
    nebulaCtx.fill();
  }

  const gx = nw * 0.5;
  const gy = nh * 0.43;
  const tilt = -0.14;
  const majorR = Math.max(nw, nh) * 0.46;
  const minorR = majorR * 0.34;

  drawSoftEllipse(nebulaCtx, gx, gy, majorR * 1.25, minorR * 1.55, tilt, [
    [0, "rgba(72, 108, 198, 0.28)"],
    [0.45, "rgba(42, 66, 148, 0.16)"],
    [0.78, "rgba(26, 36, 92, 0.06)"],
    [1, "rgba(1, 2, 6, 0)"]
  ]);

  nebulaCtx.save();
  nebulaCtx.translate(gx, gy);
  nebulaCtx.rotate(tilt);

  for (let i = 0; i < 3200; i++) {
    const arm = i % 2 === 0 ? 0 : Math.PI;
    const t = Math.pow(Math.random(), 0.78);
    const radius = t * majorR * 1.05;
    const spiralAngle = arm + t * 8.4 + (Math.random() - 0.5) * 0.68;

    const px = Math.cos(spiralAngle) * radius;
    const py = Math.sin(spiralAngle) * radius * 0.31;

    let r = 215, g = 228, b = 255;
    if (t < 0.26) {
      r = 255; g = 244; b = 226;
    } else if (t < 0.58 && Math.random() > 0.55) {
      r = 226; g = 182; b = 236;
    } else {
      r = 152; g = 190; b = 255;
    }

    const alpha = (1 - t * 0.65) * (Math.random() * 0.45 + 0.12);
    const dotSize = Math.random() * 1.35 + 0.25;

    nebulaCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
    nebulaCtx.beginPath();
    nebulaCtx.arc(px, py, dotSize, 0, Math.PI * 2);
    nebulaCtx.fill();
  }

  for (let ring = 0.28; ring <= 0.72; ring += 0.16) {
    nebulaCtx.strokeStyle = "rgba(3, 5, 14, 0.36)";
    nebulaCtx.lineWidth = majorR * 0.032;
    nebulaCtx.beginPath();
    nebulaCtx.ellipse(0, 0, majorR * ring, minorR * ring * 0.92, 0, 0.15, Math.PI * 1.85);
    nebulaCtx.stroke();
  }

  const coreHalo = nebulaCtx.createRadialGradient(0, 0, 2, 0, 0, majorR * 0.42);
  coreHalo.addColorStop(0, "rgba(255, 253, 248, 0.98)");
  coreHalo.addColorStop(0.18, "rgba(255, 244, 232, 0.85)");
  coreHalo.addColorStop(0.42, "rgba(222, 194, 242, 0.36)");
  coreHalo.addColorStop(0.72, "rgba(116, 152, 232, 0.14)");
  coreHalo.addColorStop(1, "rgba(0, 0, 0, 0)");

  nebulaCtx.save();
  nebulaCtx.scale(1, 0.36);
  nebulaCtx.fillStyle = coreHalo;
  nebulaCtx.beginPath();
  nebulaCtx.arc(0, 0, majorR * 0.42, 0, Math.PI * 2);
  nebulaCtx.fill();
  nebulaCtx.restore();

  nebulaCtx.restore();

  drawSoftEllipse(nebulaCtx, nw * 0.46, nh * 0.59, nw * 0.24, nh * 0.08, -0.08, [
    [0, "rgba(218, 128, 186, 0.22)"],
    [0.55, "rgba(148, 94, 188, 0.10)"],
    [1, "rgba(0, 0, 0, 0)"]
  ]);

  drawSoftEllipse(nebulaCtx, nw * 0.72, nh * 0.61, nw * 0.22, nh * 0.09, 0.06, [
    [0, "rgba(235, 168, 114, 0.20)"],
    [0.55, "rgba(166, 108, 156, 0.09)"],
    [1, "rgba(0, 0, 0, 0)"]
  ]);

  drawSoftEllipse(nebulaCtx, nw * 0.24, nh * 0.57, nw * 0.20, nh * 0.08, -0.12, [
    [0, "rgba(114, 146, 232, 0.22)"],
    [0.6, "rgba(72, 96, 186, 0.08)"],
    [1, "rgba(0, 0, 0, 0)"]
  ]);

  nebulaCtx.save();
  nebulaCtx.strokeStyle = "rgba(118, 184, 255, 0.22)";
  nebulaCtx.lineWidth = 1.6;
  nebulaCtx.shadowColor = "rgba(96, 174, 255, 0.45)";
  nebulaCtx.shadowBlur = 8;
  for (let f = 0; f < 3; f++) {
    nebulaCtx.beginPath();
    let fx = nw * (0.28 + f * 0.14);
    let fy = nh * (0.71 + (f % 2) * 0.03);
    nebulaCtx.moveTo(fx, fy);
    for (let step = 0; step < 8; step++) {
      fx += nw * 0.045;
      fy += Math.sin(step * 1.4 + f) * 7 - 1.5;
      nebulaCtx.lineTo(fx, fy);
    }
    nebulaCtx.stroke();
  }
  nebulaCtx.restore();
}

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  buildRealisticGalaxyLayer();
}

function getNodePixelPosition(node, time) {
  const swayX = Math.sin(time * 0.0007 + node.y * 7) * 5;
  const swayY = Math.cos(time * 0.0009 + node.x * 7) * 5;
  return {
    x: node.x * width + swayX,
    y: node.y * height + swayY
  };
}

function updateHUD() {
  progressBadge.textContent = `Carta ${openedCount} de ${LETTERS.length}`;

  if (finishedAll) {
    guideBubble.textContent = "¡Leíste las 10 cartas! Si tocas otra estrella, puedes volver a empezar.";
    return;
  }

  if (!stageOpen) {
    guideBubble.textContent = `Toca cualquier estrella (${openedCount + 1} de ${LETTERS.length}) para ver el sobre.`;
  } else if (!letterRevealed) {
    guideBubble.textContent = "Toca el sobre para abrirlo.";
  } else {
    guideBubble.textContent = "Cuando termines de leer, toca 'Continuar' para guardar la carta y seguir.";
  }
}

function openNextLetter() {
  if (stageOpen) return;

  if (finishedAll) {
    nextLetterIndex = 0;
    openedCount = 0;
    finishedAll = false;
  }

  const data = LETTERS[nextLetterIndex];
  letterTitle.textContent = data.title;
  letterBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join("");

  letterRevealed = false;
  envelopeScene.classList.remove("is-open");
  btnContinue.disabled = true;

  stageOpen = true;
  letterStage.classList.add("is-visible");
  letterStage.setAttribute("aria-hidden", "false");

  updateHUD();
}

function toggleOpenEnvelope() {
  if (!stageOpen || letterRevealed) return;
  letterRevealed = true;
  envelopeScene.classList.add("is-open");
  btnContinue.disabled = false;
  updateHUD();
}

function continueToNext() {
  if (!stageOpen || !letterRevealed) return;

  envelopeScene.classList.remove("is-open");
  btnContinue.disabled = true;
  letterRevealed = false;

  setTimeout(() => {
    letterStage.classList.remove("is-visible");
    letterStage.setAttribute("aria-hidden", "true");
    stageOpen = false;

    openedCount += 1;
    if (nextLetterIndex < LETTERS.length - 1) {
      nextLetterIndex += 1;
    } else {
      finishedAll = true;
      nextLetterIndex = 0;
    }

    updateHUD();
  }, 280);
}

canvas.addEventListener("pointerdown", (event) => {
  if (stageOpen) return;

  const rect = canvas.getBoundingClientRect();
  const px = event.clientX - rect.left;
  const py = event.clientY - rect.top;
  const now = performance.now();

  const hitRadius = 34;

  for (let i = 0; i < CONSTELLATION_NODES.length; i++) {
    const pos = getNodePixelPosition(CONSTELLATION_NODES[i], now);
    const dist = Math.hypot(px - pos.x, py - pos.y);
    if (dist <= hitRadius) {
      openNextLetter();
      break;
    }
  }
});

envelope.addEventListener("click", toggleOpenEnvelope);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleOpenEnvelope();
  }
});

btnContinue.addEventListener("click", continueToNext);

function maybeSpawnShootingStar(time) {
  if (!shootingStar && time > nextMeteorTime) {
    const startX = width * (0.15 + Math.random() * 0.65);
    const startY = height * (0.06 + Math.random() * 0.25);
    const angle = Math.PI * (0.18 + Math.random() * 0.14);
    const speed = 7.5 + Math.random() * 4.5;
    shootingStar = {
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: 34 + Math.floor(Math.random() * 16)
    };
    nextMeteorTime = time + 5500 + Math.random() * 6500;
  }
}

function drawShootingStar() {
  if (!shootingStar) return;

  shootingStar.x += shootingStar.vx;
  shootingStar.y += shootingStar.vy;
  shootingStar.life += 1;

  const progress = shootingStar.life / shootingStar.maxLife;
  const alpha = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;

  if (alpha > 0.02) {
    const tailLen = 58;
    const mag = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
    const tx = shootingStar.x - (shootingStar.vx / mag) * tailLen;
    const ty = shootingStar.y - (shootingStar.vy / mag) * tailLen;

    const grad = ctx.createLinearGradient(tx, ty, shootingStar.x, shootingStar.y);
    grad.addColorStop(0, "rgba(210, 232, 255, 0)");
    grad.addColorStop(1, `rgba(255, 255, 255, ${(alpha * 0.9).toFixed(2)})`);

    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(shootingStar.x, shootingStar.y);
    ctx.stroke();
    ctx.restore();
  }

  if (shootingStar.life >= shootingStar.maxLife) {
    shootingStar = null;
  }
}

function drawGalaxy(time) {
  ctx.fillStyle = "#010206";
  ctx.fillRect(0, 0, width, height);

  const driftX = Math.sin(time * 0.00005) * 10;
  const driftY = Math.cos(time * 0.00004) * 8;
  ctx.drawImage(nebulaCanvas, driftX - 8, driftY - 6, width + 16, height + 12);

  const gx = width * 0.5 + driftX;
  const gy = height * 0.43 + driftY;
  const majorR = Math.max(width, height) * 0.46;

  ctx.save();
  ctx.translate(gx, gy);
  ctx.rotate(-0.14);
  for (const sw of swirlStars) {
    const a = sw.angle + time * 0.00006;
    const r = sw.dist * majorR * 2.05;
    const sx = Math.cos(a) * r;
    const sy = Math.sin(a) * r * 0.31;
    const twinkle = 0.65 + 0.35 * Math.sin(time * 0.002 + sw.phase);
    const [cr, cg, cb] = sw.color;

    ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${(sw.alpha * twinkle).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sw.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  for (const s of liveStars) {
    s.x = (s.x + s.driftX + 1) % 1;
    s.y = (s.y + s.driftY + 1) % 1;
    s.phase += s.speed;

    const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(s.phase));
    const sx = s.x * width;
    const sy = s.y * height;
    const [r, g, b] = s.color;

    if (s.bright) {
      const halo = ctx.createRadialGradient(sx, sy, 0.2, sx, sy, s.r * 5.6);
      halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(0.82 * twinkle).toFixed(2)})`);
      halo.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, ${(0.22 * twinkle).toFixed(2)})`);
      halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r * 5.6, 0, Math.PI * 2);
      ctx.fill();

      const spike = s.r * 3.4 * twinkle;
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(0.42 * twinkle).toFixed(2)})`;
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.moveTo(sx - spike, sy);
      ctx.lineTo(sx + spike, sy);
      ctx.moveTo(sx, sy - spike);
      ctx.lineTo(sx, sy + spike);
      ctx.stroke();
    }

    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.9 * twinkle).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  maybeSpawnShootingStar(time);
  drawShootingStar();

  const points = CONSTELLATION_NODES.map((node) => getNodePixelPosition(node, time));

  ctx.save();
  ctx.strokeStyle = "rgba(196, 226, 255, 0.36)";
  ctx.lineWidth = 1.3;
  for (const [from, to] of CONSTELLATION_EDGES) {
    ctx.beginPath();
    ctx.moveTo(points[from].x, points[from].y);
    ctx.lineTo(points[to].x, points[to].y);
    ctx.stroke();
  }
  ctx.restore();

  points.forEach((pt, idx) => {
    const pulse = 0.86 + 0.22 * Math.sin(time * 0.0035 + idx);
    const isNext = !finishedAll && idx === nextLetterIndex;
    const radius = isNext ? 7 * pulse : 5.2 * pulse;

    const glow = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, radius * 3.8);
    if (isNext) {
      glow.addColorStop(0, "rgba(255, 246, 204, 0.96)");
      glow.addColorStop(0.38, "rgba(162, 212, 255, 0.55)");
      glow.addColorStop(1, "rgba(162, 212, 255, 0)");
    } else {
      glow.addColorStop(0, "rgba(232, 244, 255, 0.90)");
      glow.addColorStop(0.5, "rgba(136, 188, 255, 0.32)");
      glow.addColorStop(1, "rgba(136, 188, 255, 0)");
    }

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, radius * 3.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isNext ? "#fff8d6" : "#f2f7ff";
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(drawGalaxy);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
updateHUD();
requestAnimationFrame(drawGalaxy);
