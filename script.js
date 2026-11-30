(function() {
  /* =========================================================
     1. CONTADOR EXACTO DESDE EL 22 DE SEPTIEMBRE DE 2024 11:11
     ========================================================= */
  var inicio = new Date(2024, 8, 22, 11, 11, 0); // Mes 8 = Septiembre (0-indexado)

  var elAnios = document.getElementById('anios');
  var elMeses = document.getElementById('meses');
  var elDias = document.getElementById('dias');
  var elHoras = document.getElementById('horas');
  var elMinutos = document.getElementById('minutos');
  var elSegundos = document.getElementById('segundos');

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function actualizarContador() {
    var ahora = new Date();
    if (ahora < inicio) return;

    var anios = ahora.getFullYear() - inicio.getFullYear();
    var meses = ahora.getMonth() - inicio.getMonth();
    var dias = ahora.getDate() - inicio.getDate();
    var horas = ahora.getHours() - inicio.getHours();
    var minutos = ahora.getMinutes() - inicio.getMinutes();
    var segundos = ahora.getSeconds() - inicio.getSeconds();

    if (segundos < 0) { segundos += 60; minutos--; }
    if (minutos < 0) { minutos += 60; horas--; }
    if (horas < 0) { horas += 24; dias--; }
    if (dias < 0) {
      var ultimoDiaMesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0).getDate();
      dias += ultimoDiaMesAnterior;
      meses--;
    }
    if (meses < 0) { meses += 12; anios--; }

    elAnios.textContent = anios;
    elMeses.textContent = meses;
    elDias.textContent = dias;
    elHoras.textContent = pad(horas);
    elMinutos.textContent = pad(minutos);

    if (elSegundos.textContent !== pad(segundos)) {
      elSegundos.textContent = pad(segundos);
      elSegundos.classList.remove('tick');
      void elSegundos.offsetWidth;
      elSegundos.classList.add('tick');
    }

    document.getElementById('txtAnios').textContent = anios === 1 ? 'año' : 'años';
    document.getElementById('txtMeses').textContent = meses === 1 ? 'mes' : 'meses';
    document.getElementById('txtDias').textContent = dias === 1 ? 'día' : 'días';
  }

  actualizarContador();
  setInterval(actualizarContador, 1000);

  /* =========================================================
     2. ESCENA ANIMADA: JARDÍN NOCTURNO, PINGÜINOS Y MARIPOSAS
     ========================================================= */
  var canvas = document.getElementById('escena');
  var ctx = canvas.getContext('2d');
  var W, H;
  var TAU = Math.PI * 2;
  var T0 = performance.now();

  var flores = [], pasto = [], estrellas = [], fugaces = [], luciernagas = [], particulas = [], mariposas = [], pinguinos = [];

  var PALETA = [
    ['#ff7aa8', '#ffc8dd'],
    ['#c7a4ff', '#e8dbff'],
    ['#ff9ebb', '#ffe5ec'],
    ['#ffb703', '#ffe8a3'],
    ['#a2d2ff', '#dff0ff']
  ];

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function suave(v) { return v * v * (3 - 2 * v); }

  function elipse(cx, cy, rx, ry, rot) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(rx, 0.01), Math.max(ry, 0.01), rot || 0, 0, TAU);
    ctx.fill();
  }

  function crearFlor(px, z, h, ini) {
    var p = PALETA[Math.floor(Math.random() * PALETA.length)];
    return {
      x: px, z: z, h: h,
      r: rnd(18, 34) * (0.55 + 0.45 * z),
      c1: p[0], c2: p[1],
      tipo: Math.floor(Math.random() * 3),
      petalos: Math.round(rnd(8, 12)),
      ini: ini,
      fase: rnd(0, TAU),
      giro: rnd(-1, 1),
      tx: px, ty: H, flor: 0
    };
  }

  function inicializarEscena() {
    flores = []; pasto = []; estrellas = []; luciernagas = []; mariposas = []; pinguinos = [];

    var cantFlores = Math.max(16, Math.min(38, Math.round(W / 28)));
    for (var i = 0; i < cantFlores; i++) {
      var z = rnd(0.45, 1);
      var h = rnd(0.08, 0.30) * H * (0.6 + 0.4 * z);
      flores.push(crearFlor((i + rnd(0.1, 0.9)) / cantFlores * W, z, h, T0 + rnd(0, 2600)));
    }
    flores.sort(function(a, b) { return a.z - b.z; });

    for (var k = 0; k < W / 5; k++) {
      pasto.push({ x: rnd(-10, W + 10), h: rnd(14, 52), f: rnd(0, TAU), z: rnd(0, 1), ini: T0 + rnd(0, 1800) });
    }

    for (var s = 0; s < 110; s++) {
      estrellas.push({ x: rnd(0, W), y: rnd(0, H * 0.72), r: rnd(0.4, 1.7), f: rnd(0, TAU) });
    }

    for (var l = 0; l < 24; l++) {
      luciernagas.push({ x: rnd(0, W), y: rnd(H * 0.35, H), f: rnd(0, TAU), v: rnd(0.2, 0.55) });
    }

    // Mariposas luminosas
    for (var m = 0; m < 4; m++) {
      mariposas.push({
        x: rnd(W * 0.1, W * 0.9),
        y: rnd(H * 0.45, H * 0.8),
        vx: rnd(-0.6, 0.6) || 0.4,
        vy: rnd(-0.3, 0.3),
        fase: rnd(0, TAU),
        color: m % 2 === 0 ? '#ffc2d9' : '#c7a4ff'
      });
    }

    // Parejita de pingüinitos enamorados abajo
    pinguinos = [
      { x: W * 0.38, dir: 1, paso: 0, salto: 0, vySalto: 0, escala: 0.95, bufanda: '#ff7aa8' },
      { x: W * 0.62, dir: -1, paso: Math.PI, salto: 0, vySalto: 0, escala: 0.88, bufanda: '#c7a4ff' }
    ];
  }

  function resize() {
    var dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    inicializarEscena();
  }

  /* Dibujo de flores */
  function dibujarCabezaFlor(f, r, t) {
    ctx.globalAlpha = 0.55 + 0.45 * f.z;
    if (f.tipo === 0) {
      ctx.fillStyle = f.c1;
      for (var i = 0; i < f.petalos; i++) {
        ctx.save();
        ctx.rotate(i / f.petalos * TAU + t * f.giro / 9000);
        elipse(0, -r * 0.58, r * 0.16, r * 0.58);
        ctx.restore();
      }
    } else if (f.tipo === 1) {
      for (var a = 0; a < 3; a++) {
        ctx.fillStyle = a % 2 ? f.c2 : f.c1;
        var rr = r * (1 - a * 0.28), n = 6 - a;
        for (var b = 0; b < n; b++) {
          ctx.save();
          ctx.rotate(b / n * TAU + a * 0.6 + t * f.giro / 11000);
          elipse(0, -rr * 0.48, rr * 0.34, rr * 0.48);
          ctx.restore();
        }
      }
    } else {
      ctx.fillStyle = f.c1; elipse(0, -r * 0.48, r * 0.28, r * 0.58);
      ctx.fillStyle = f.c2;
      ctx.save(); ctx.rotate(-0.45); elipse(-r * 0.05, -r * 0.44, r * 0.22, r * 0.52); ctx.restore();
      ctx.save(); ctx.rotate(0.45); elipse(r * 0.05, -r * 0.44, r * 0.22, r * 0.52); ctx.restore();
    }
    if (f.tipo !== 2) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.19, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* Dibujo de pingüinito tierno */
  function dibujarPinguino(p, t) {
    var balanceo = Math.sin(p.paso) * 0.12;
    var rebote = Math.abs(Math.sin(p.paso)) * 3.5;
    var baseY = H - 16 - rebote - p.salto;

    ctx.save();
    ctx.translate(p.x, baseY);
    ctx.scale(p.escala, p.escala);
    ctx.rotate(balanceo);

    // Patitas naranjas
    ctx.fillStyle = '#ff9f1c';
    var pieIzq = Math.sin(p.paso) * 4;
    var pieDer = -Math.sin(p.paso) * 4;
    elipse(-8, 12 + pieIzq * 0.3, 6, 3.5, -0.2);
    elipse(8, 12 + pieDer * 0.3, 6, 3.5, 0.2);

    // Cuerpo negro azulado
    ctx.fillStyle = '#1b1d36';
    elipse(0, -4, 17, 21, 0);

    // Aletitas
    ctx.save();
    ctx.translate(-16, -4);
    ctx.rotate(0.35 + Math.sin(p.paso) * 0.25);
    elipse(0, 4, 4.5, 11, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(16, -4);
    ctx.rotate(-0.35 - Math.sin(p.paso) * 0.25);
    elipse(0, 4, 4.5, 11, 0);
    ctx.restore();

    // Pancita blanca
    ctx.fillStyle = '#fff8fb';
    elipse(0, -1, 11.5, 15.5, 0);

    // Cabeza
    ctx.fillStyle = '#1b1d36';
    ctx.beginPath(); ctx.arc(0, -24, 13, 0, TAU); ctx.fill();

    // Bufandita de color
    ctx.fillStyle = p.bufanda;
    elipse(0, -13, 13, 3.8, 0);
    elipse(7, -9, 3.2, 7, 0.25);

    // Ojitos brillantes
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-4.5, -25, 2.5, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(4.5, -25, 2.5, 0, TAU); ctx.fill();
    ctx.fillStyle = '#090a14';
    ctx.beginPath(); ctx.arc(-4.2, -25, 1.3, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(4.8, -25, 1.3, 0, TAU); ctx.fill();

    // Mejillas rosadas
    ctx.fillStyle = 'rgba(255, 122, 168, 0.55)';
    elipse(-7.5, -21.5, 2.8, 1.7, 0);
    elipse(7.5, -21.5, 2.8, 1.7, 0);

    // Piquito
    ctx.fillStyle = '#ff9f1c';
    ctx.beginPath();
    ctx.moveTo(-3.5, -22);
    ctx.lineTo(3.5, -22);
    ctx.lineTo(0, -18.5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  /* Dibujo de mini corazón flotante */
  function dibujarCorazon(cx, cy, size, color, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(size, size);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.bezierCurveTo(0, 0, -5, 0, -5, 3);
    ctx.bezierCurveTo(-5, 6, 0, 8.5, 0, 10);
    ctx.bezierCurveTo(0, 8.5, 5, 6, 5, 3);
    ctx.bezierCurveTo(5, 0, 0, 0, 0, 3);
    ctx.fill();
    ctx.restore();
  }

  function soltarParticulas(px, py, color, cantidad, tipo) {
    for (var i = 0; i < cantidad; i++) {
      particulas.push({
        x: px, y: py,
        vx: rnd(-1.4, 1.4),
        vy: tipo === 'corazon' ? rnd(-2.2, -0.7) : rnd(-1.5, 0.5),
        rot: rnd(0, TAU),
        vrot: rnd(-0.06, 0.06),
        tam: tipo === 'corazon' ? rnd(0.9, 1.5) : rnd(4, 8),
        color: color,
        vida: 1,
        tipo: tipo || 'petalo'
      });
    }
  }

  function loop(now) {
    ctx.clearRect(0, 0, W, H);

    // 1. Estrellas titilando
    for (var i = 0; i < estrellas.length; i++) {
      var e = estrellas[i];
      ctx.fillStyle = '#fff';
      ctx.globalAlpha = 0.25 + 0.65 * Math.abs(Math.sin(now / 1000 + e.f));
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, TAU); ctx.fill();
    }

    // Luna suave
    var lunaX = W * 0.16, lunaY = H * 0.14;
    var gradLuna = ctx.createRadialGradient(lunaX, lunaY, 4, lunaX, lunaY, 85);
    gradLuna.addColorStop(0, 'rgba(255, 244, 232, 0.92)');
    gradLuna.addColorStop(0.25, 'rgba(255, 210, 230, 0.22)');
    gradLuna.addColorStop(1, 'rgba(255, 210, 230, 0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = gradLuna;
    ctx.fillRect(lunaX - 85, lunaY - 85, 170, 170);

    // 2. Estrellas fugaces ocasionales
    if (Math.random() < 0.006 && fugaces.length < 3) {
      fugaces.push({ x: rnd(W * 0.2, W), y: rnd(0, H * 0.35), vx: rnd(-7, -4), vy: rnd(2.5, 4.5), vida: 1 });
    }
    fugaces = fugaces.filter(function(fg) {
      fg.x += fg.vx; fg.y += fg.vy; fg.vida -= 0.022;
      ctx.strokeStyle = 'rgba(255, 230, 245, ' + fg.vida + ')';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fg.x, fg.y);
      ctx.lineTo(fg.x - fg.vx * 6, fg.y - fg.vy * 6);
      ctx.stroke();
      return fg.vida > 0;
    });

    // 3. Flores del jardín
    flores.forEach(function(f) {
      var s = (now - f.ini) / 1000;
      if (s < 0) return;
      var g = suave(clamp(s / 2.1));
      var fl = suave(clamp((s - 1.3) / 1.4));
      var sh = f.h * g;
      var sw = Math.sin(now / 1300 + f.fase) * 8 * g * f.z;
      var tx = f.x + sw, ty = H - sh;

      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgb(34,' + Math.round(95 + 65 * f.z) + ',85)';
      ctx.lineWidth = 1.5 + 1.8 * f.z;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(f.x, H);
      ctx.quadraticCurveTo(f.x - sw * 0.5, H - sh * 0.55, tx, ty);
      ctx.stroke();

      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(sw * 0.012);
      if (fl > 0) {
        var halo = ctx.createRadialGradient(0, 0, 0, 0, 0, f.r * 1.6 * fl);
        halo.addColorStop(0, 'rgba(255, 140, 195, 0.24)');
        halo.addColorStop(1, 'rgba(255, 140, 195, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(-f.r * 2, -f.r * 2, f.r * 4, f.r * 4);
        dibujarCabezaFlor(f, f.r * fl, now);
      }
      ctx.restore();
      f.tx = tx; f.ty = ty; f.flor = fl;
    });

    // 4. Pasto
    for (var k = 0; k < pasto.length; k++) {
      var p = pasto[k];
      var gg = suave(clamp(((now - p.ini) / 1000) / 1.8));
      var hh = p.h * gg, ss = Math.sin(now / 1100 + p.f) * 6 * gg;
      ctx.strokeStyle = 'rgb(' + (24 + 18 * p.z | 0) + ',' + (78 + 65 * p.z | 0) + ',' + (72 + 25 * p.z | 0) + ')';
      ctx.lineWidth = 1.8 + p.z * 1.3;
      ctx.beginPath();
      ctx.moveTo(p.x, H);
      ctx.quadraticCurveTo(p.x + ss * 0.4, H - hh * 0.6, p.x + ss, H - hh);
      ctx.stroke();
    }

    // 5. Luciérnagas
    for (var l = 0; l < luciernagas.length; l++) {
      var u = luciernagas[l];
      u.x += Math.sin(now / 1600 + u.f) * 0.45;
      u.y -= u.v * 0.28;
      if (u.y < H * 0.25) { u.y = H; u.x = rnd(0, W); }
      var alphaL = 0.3 + 0.7 * Math.abs(Math.sin(now / 750 + u.f));
      ctx.fillStyle = 'rgba(255, 236, 160, ' + (alphaL * 0.16) + ')';
      ctx.beginPath(); ctx.arc(u.x, u.y, 8, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255, 248, 210, ' + alphaL + ')';
      ctx.beginPath(); ctx.arc(u.x, u.y, 1.6, 0, TAU); ctx.fill();
    }

    // 6. Mariposas nocturnas
    for (var m = 0; m < mariposas.length; m++) {
      var b = mariposas[m];
      b.x += b.vx + Math.sin(now / 900 + b.fase) * 0.4;
      b.y += b.vy + Math.cos(now / 700 + b.fase) * 0.35;
      if (b.x < 30 || b.x > W - 30) b.vx *= -1;
      if (b.y < H * 0.35 || b.y > H - 60) b.vy *= -1;

      var aleteo = Math.abs(Math.sin(now / 110 + b.fase));
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.fillStyle = b.color;
      ctx.globalAlpha = 0.85;
      elipse(-4 * aleteo, -2, 5 * aleteo + 1, 3.5, -0.4);
      elipse(4 * aleteo, -2, 5 * aleteo + 1, 3.5, 0.4);
      elipse(-3 * aleteo, 2.5, 3.8 * aleteo + 1, 2.6, 0.4);
      elipse(3 * aleteo, 2.5, 3.8 * aleteo + 1, 2.6, -0.4);
      ctx.restore();
    }

    // 7. Pingüinitos caminando y saludándose
    for (var pg = 0; pg < pinguinos.length; pg++) {
      var ping = pinguinos[pg];
      ping.x += ping.dir * 0.42;
      ping.paso += 0.085;

      // Mantenerlos cerca del centro para que se encuentren y se den amor
      var minX = W * 0.22, maxX = W * 0.78;
      if (ping.x < minX) { ping.x = minX; ping.dir = 1; }
      if (ping.x > maxX) { ping.x = maxX; ping.dir = -1; }

      // Si los dos pingüinitos se cruzan cerca, sueltan un corazoncito
      if (pg === 0 && Math.abs(pinguinos[0].x - pinguinos[1].x) < 34 && Math.random() < 0.06) {
        soltarParticulas((pinguinos[0].x + pinguinos[1].x) / 2, H - 52, '#ff7aa8', 1, 'corazon');
      }

      if (ping.salto > 0 || ping.vySalto !== 0) {
        ping.salto += ping.vySalto;
        ping.vySalto -= 0.45;
        if (ping.salto <= 0) { ping.salto = 0; ping.vySalto = 0; }
      }

      dibujarPinguino(ping, now);
    }

    // 8. Partículas (pétalos y corazones)
    particulas = particulas.filter(function(pt) {
      pt.x += pt.vx + Math.sin(pt.y / 30 + pt.rot) * 0.4;
      pt.y += pt.vy;
      pt.rot += pt.vrot;
      if (pt.tipo === 'corazon') {
        pt.vida -= 0.015;
        dibujarCorazon(pt.x, pt.y, pt.tam, pt.color, Math.max(0, pt.vida));
        return pt.vida > 0;
      } else {
        pt.vy = Math.min(pt.vy + 0.008, 1.1);
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = 0.85;
        elipse(0, 0, pt.tam, pt.tam * 0.5, 0);
        ctx.restore();
        return pt.y < H + 20;
      }
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }

  /* =========================================================
     3. INTERACTIVIDAD AL TOCAR PANTALLA O PINGÜINITOS
     ========================================================= */
  addEventListener('pointerdown', function(ev) {
    if (ev.target.closest('button')) return;

    var tocoPinguino = false;
    for (var i = 0; i < pinguinos.length; i++) {
      var p = pinguinos[i];
      if (Math.hypot(ev.clientX - p.x, ev.clientY - (H - 30)) < 45) {
        p.vySalto = 6.5;
        p.dir *= -1;
        soltarParticulas(p.x, H - 55, '#ff7aa8', 7, 'corazon');
        tocoPinguino = true;
      }
    }

    if (!tocoPinguino) {
      var altura = Math.max(55, Math.min(H * 0.42, H - ev.clientY));
      var nueva = crearFlor(ev.clientX, 1, altura, performance.now());
      flores.push(nueva);
      flores.sort(function(a, b) { return a.z - b.z; });
      if (flores.length > 75) flores.shift();

      soltarParticulas(ev.clientX, ev.clientY, nueva.c1, 10, 'petalo');
      soltarParticulas(ev.clientX, ev.clientY - 10, '#ff7aa8', 3, 'corazon');
    }
  });

  // Botón "Deseo 11:11"
  document.getElementById('btnDeseo').addEventListener('click', function() {
    for (var i = 0; i < 6; i++) {
      fugaces.push({
        x: rnd(W * 0.3, W * 1.1),
        y: rnd(-20, H * 0.3),
        vx: rnd(-8, -5),
        vy: rnd(3, 5),
        vida: 1
      });
    }
    for (var c = 0; c < 14; c++) {
      soltarParticulas(rnd(W * 0.2, W * 0.8), rnd(H * 0.25, H * 0.6), c % 2 ? '#ff7aa8' : '#ffc2d9', 1, 'corazon');
    }
    pinguinos.forEach(function(p) { p.vySalto = 7; });
  });

  addEventListener('resize', resize);
  resize();
  requestAnimationFrame(loop);
  setTimeout(function() { document.body.classList.add('listo'); }, 60);
})();
