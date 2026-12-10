/* Dashboard Censo 2022 - usa window.CENSO_DATA (generado desde datos_censo_2022.xlsx) */
(function () {
  'use strict';
  const D = window.CENSO_DATA;
  if (!D) { console.error('No se encontro CENSO_DATA'); return; }

  const fmt = new Intl.NumberFormat('es-AR');
  const fmt1 = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  const fmtPct = (n) => new Intl.NumberFormat('es-AR', { maximumFractionDigits: 1 }).format(n) + '%';
  const MID = '\u00B7';
  const KM2 = 'km\u00B2';

  const palette = {
    teal: '#1f9d7a',
    tealDark: '#166b57',
    tealLight: '#a8dec9',
    navy: '#12382f',
    coral: '#2e7d5b',
    sand: '#7fcca8',
    yellow: '#b9e3c9',
    slate: '#6a7f77',
    sky: '#4fbf9a',
    plum: '#4f9f84',
    gray: '#c9d9d2'
  };

  Chart.defaults.font.family = '"DM Sans", system-ui, -apple-system, sans-serif';
  Chart.defaults.color = '#5f726b';
  Chart.defaults.scale.grid.color = '#e8efec';
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.boxWidth = 8;
  Chart.defaults.plugins.tooltip.backgroundColor = '#183d33';
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;

  function avg(arr) { return arr.reduce((a,b)=>a+b,0) / (arr.length || 1); }
  function byProv(name) { return D.provincias.find(p => p.provincia === name); }
  function byServ(name) { return D.servicios.find(p => p.provincia === name); }

  // ---------- KPIs animados ----------
  function animateCounters() {
    const els = document.querySelectorAll('.kpi-value[data-target]');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.done) return;
        el.dataset.done = '1';
        const target = Number(el.dataset.target);
        const duration = 1600;
        const start = performance.now();
        function tick(now) {
          const t = Math.min(1, (now - start) / duration);
          const ease = 1 - Math.pow(1 - t, 3);
          el.textContent = fmt.format(Math.round(target * ease));
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.3 });
    els.forEach(el => obs.observe(el));
  }

  // ---------- Velocimetro ----------
  function initGauge() {
    const arcAr = document.getElementById('gauge-arc-ar');
    const arcCat = document.getElementById('gauge-arc-cat');
    const needle = document.getElementById('gauge-needle');
    const num = document.getElementById('gauge-num');
    if (!arcAr) return;
    const total = 251.3;
    const pctAr = 85.0;
    const pctCat = 93.8;
    let started = false;
    const obs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || started) return;
      started = true;
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        const v = pctAr * ease;
        arcAr.style.strokeDashoffset = total - (total * v / 100);
        arcCat.style.strokeDashoffset = total - (total * Math.min(pctCat, v * (pctCat/pctAr)) / 100);
        needle.setAttribute('transform', `rotate(${-90 + 180 * v / 100} 100 100)`);
        num.textContent = fmt1.format(v);
        if (t < 1) requestAnimationFrame(tick);
        else {
          arcCat.style.strokeDashoffset = total - (total * pctCat / 100);
          num.textContent = fmt1.format(pctAr);
        }
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    const g = document.querySelector('.gauge');
    if (g) obs.observe(g);
  }

  // ---------- Barras de progreso ----------
  function initProgress() {
    const items = [
      { label: 'Agua de red', ar: 85.0, cat: 93.8 },
      { label: 'Cloaca', ar: 61.3, cat: 51.6 },
      { label: 'Gas de red para cocinar', ar: 52.7, cat: 15.3 },
      { label: 'Internet en la vivienda', ar: 85.8, cat: 82.0 },
      { label: 'Computadora / tablet / celular', ar: 64.4, cat: 66.2 },
    ];
    const cont = document.getElementById('progress-list');
    if (!cont) return;
    cont.innerHTML = items.map((it) => `
      <div class="prog-row">
        <div class="prog-top">
          <span class="prog-name">${it.label}</span>
          <span class="prog-vals">AR ${fmtPct(it.ar)} ${MID} Cat ${fmtPct(it.cat)}</span>
        </div>
        <div class="prog-track">
          <div class="prog-bar ar" data-w="${it.ar}" style="width:0%"></div>
          <div class="prog-bar cat" data-w="${it.cat}" style="width:0%"></div>
        </div>
      </div>`).join('') +
      `<div class="prog-legend"><span><span class="dot" style="background:#1f9d7a;display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px"></span>Argentina</span><span><span class="dot" style="background:transparent;border:2px solid #0f6f57;display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:middle"></span>Catamarca (marco)</span></div>`;

    const obs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      cont.querySelectorAll('.prog-bar').forEach(b => { b.style.width = b.dataset.w + '%'; });
      obs.disconnect();
    }, { threshold: 0.2 });
    obs.observe(cont);
  }

  // ---------- Panel interactivo ----------
  let panelChart = null;
  let panelRadar = null;

  function initPanel() {
    const selProv = document.getElementById('sel-provincia');
    const selMet = document.getElementById('sel-metrica');
    const btnReset = document.getElementById('btn-reset');
    if (!selProv) return;

    const provs = [...D.provincias].map(p=>p.provincia).sort((a,b)=>a.localeCompare(b,'es'));
    provs.forEach(name => {
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      selProv.appendChild(opt);
    });
    selProv.value = 'Catamarca';

    function metricInfo(key) {
      const map = {
        pob2022: {label:'Población 2022', unit:'', fmt:(v)=>fmt.format(v)},
        densidad: {label:'Densidad (hab/' + KM2 + ')', unit:'hab/' + KM2, fmt:(v)=>fmt1.format(v)},
        crecimiento:{label:'Crecimiento 2010-2022 (%)', unit:'%', fmt:(v)=>fmtPct(v)},
        internet: {label:'Hogares con internet (%)', unit:'%', fmt:(v)=>fmtPct(v)},
        agua: {label:'Agua de red (%)', unit:'%', fmt:(v)=>fmtPct(v)},
        cloaca: {label:'Cloaca (%)', unit:'%', fmt:(v)=>fmtPct(v)},
      };
      return map[key];
    }

    function getMetricValue(provName, key) {
      if (['internet','agua','cloaca'].includes(key)) {
        const s = byServ(provName);
        return s ? s[key] : null;
      }
      const p = byProv(provName);
      return p ? p[key] : null;
    }

    function render() {
      const provName = selProv.value;
      const metric = selMet.value;
      const info = metricInfo(metric);
      const allNames = D.provincias.map(p=>p.provincia);
      const p = byProv(provName);
      const s = byServ(provName);
      const nat = {
        pob: avg(D.provincias.map(x=>x.pob2022)),
        crec: avg(D.provincias.map(x=>x.crecimiento)),
        dens: avg(D.provincias.map(x=>x.densidad)),
        internet: avg(D.servicios.map(x=>x.internet)),
        agua: avg(D.servicios.map(x=>x.agua)),
        cloaca: avg(D.servicios.map(x=>x.cloaca)),
      };

      function setKpi(idVal, idSub, value, formatted, avgVal, avgFormatted) {
        const el = document.getElementById(idVal);
        const sub = document.getElementById(idSub);
        if (!el) return;
        if (value == null) { el.textContent = '-'; sub.textContent = 'Sin dato (seleccioná una provincia)'; sub.className='pkpi-sub'; return; }
        el.textContent = formatted;
        const diff = value - avgVal;
        const sign = diff >= 0 ? '+' : '';
        const diffTxt = (Math.abs(avgVal) >= 1000) ? (sign + fmt.format(Math.round(diff))) : (sign + fmt1.format(diff));
        sub.textContent = `Prom. nacional: ${avgFormatted} (${diffTxt})`;
        sub.className = 'pkpi-sub ' + (Math.abs(diff) < 0.01 ? '' : (diff >= 0 ? 'up' : 'down'));
      }

      if (provName === '__all__') {
        document.getElementById('pk-pob').textContent = fmt.format(D.totales.find(t=>t.indicador==='Población total').argentina);
        document.getElementById('pk-pob-sub').textContent = 'Total Argentina (Censo 2022)';
        document.getElementById('pk-pob-sub').className='pkpi-sub';
        document.getElementById('pk-crec').textContent = fmtPct(nat.crec);
        document.getElementById('pk-crec-sub').textContent = 'Promedio simple provincial';
        document.getElementById('pk-crec-sub').className='pkpi-sub';
        document.getElementById('pk-dens').textContent = fmt1.format(nat.dens);
        document.getElementById('pk-dens-sub').textContent = 'Promedio simple provincial';
        document.getElementById('pk-dens-sub').className='pkpi-sub';
        document.getElementById('pk-int').textContent = fmtPct(nat.internet);
        document.getElementById('pk-int-sub').textContent = 'Promedio nacional (provincias)';
        document.getElementById('pk-int-sub').className='pkpi-sub';
        document.getElementById('pk-agua').textContent = fmtPct(nat.agua);
        document.getElementById('pk-agua-sub').textContent = 'Promedio nacional (provincias)';
        document.getElementById('pk-agua-sub').className='pkpi-sub';
        document.getElementById('pk-cloaca').textContent = fmtPct(nat.cloaca);
        document.getElementById('pk-cloaca-sub').textContent = 'Promedio nacional (provincias)';
        document.getElementById('pk-cloaca-sub').className='pkpi-sub';
      } else {
        setKpi('pk-pob','pk-pob-sub', p.pob2022, fmt.format(p.pob2022), nat.pob, fmt.format(Math.round(nat.pob)));
        setKpi('pk-crec','pk-crec-sub', p.crecimiento, fmtPct(p.crecimiento), nat.crec, fmtPct(nat.crec));
        setKpi('pk-dens','pk-dens-sub', p.densidad, fmt1.format(p.densidad), nat.dens, fmt1.format(nat.dens));
        setKpi('pk-int','pk-int-sub', s? s.internet:null, s?fmtPct(s.internet):'-', nat.internet, fmtPct(nat.internet));
        setKpi('pk-agua','pk-agua-sub', s? s.agua:null, s?fmtPct(s.agua):'-', nat.agua, fmtPct(nat.agua));
        setKpi('pk-cloaca','pk-cloaca-sub', s? s.cloaca:null, s?fmtPct(s.cloaca):'-', nat.cloaca, fmtPct(nat.cloaca));
      }

      const rows = allNames.map(name => ({name, value: getMetricValue(name, metric)}))
        .filter(r => r.value != null)
        .sort((a,b)=>b.value-a.value);
      const labels = rows.map(r=>r.name);
      const values = rows.map(r=>r.value);
      const colors = rows.map(r => r.name === provName ? palette.coral : (r.name === 'Catamarca' ? '#bfe5d4' : '#6fbe9e'));

      document.getElementById('panel-chart-title').textContent = 'Ranking de provincias: ' + info.label;
      document.getElementById('panel-chart-desc').textContent = provName === '__all__'
        ? 'Comparación de todas las provincias según la métrica seleccionada.'
        : `Comparación según la métrica seleccionada. ${provName} aparece resaltada.`;

      const ctx = document.getElementById('chartPanel');
      if (panelChart) panelChart.destroy();
      panelChart = new Chart(ctx, {
        type: 'bar',
        data: { labels, datasets: [{ label: info.label, data: values, backgroundColor: colors, borderColor: colors, borderWidth: 1, borderRadius: 6, borderSkipped:false }] },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          onClick: (evt, elements) => {
            if (!elements.length) return;
            const idx = elements[0].index;
            selProv.value = labels[idx];
            render();
          },
          plugins: {
            legend: { display:false },
            tooltip: { callbacks: { label: (c) => ' ' + info.label + ': ' + info.fmt(c.parsed.x) } }
          },
          scales: {
            x: { ticks: { callback: (v)=> metric==='pob2022' ? (v>=1000000?(v/1000000)+'M':fmt.format(v)) : (metric==='densidad'?fmt.format(v):v+'%') } },
            y: { ticks: { autoSkip:false, font:{size:11} } }
          }
        }
      });

      renderRadar(provName === '__all__' ? 'Catamarca' : provName);
    }

    function renderRadar(provName) {
      const pServ = byServ(provName);
      const avgServ = {
        agua: avg(D.servicios.map(x=>x.agua)),
        cloaca: avg(D.servicios.map(x=>x.cloaca)),
        gas_red: avg(D.servicios.map(x=>x.gas_red)),
        internet: avg(D.servicios.map(x=>x.internet)),
        computadora: avg(D.servicios.map(x=>x.computadora)),
      };
      const labels = ['Agua de red', 'Cloaca', 'Gas de red (cocina)', 'Internet', 'Computadora / tablet'];
      const provValues = pServ ? [pServ.agua, pServ.cloaca, pServ.gas_red, pServ.internet, pServ.computadora] : [0,0,0,0,0];
      const avgValues = [avgServ.agua, avgServ.cloaca, avgServ.gas_red, avgServ.internet, avgServ.computadora];

      const ctx = document.getElementById('chartPanelRadar');
      if (panelRadar) panelRadar.destroy();
      panelRadar = new Chart(ctx, {
        type: 'radar',
        data: {
          labels,
          datasets: [
            { label: provName, data: provValues, backgroundColor:'rgba(46,125,91,0.16)', borderColor: palette.coral, pointBackgroundColor: palette.coral, borderWidth:2 },
            { label: 'Promedio nacional', data: avgValues, backgroundColor:'rgba(31,157,122,0.12)', borderColor: palette.teal, pointBackgroundColor: palette.teal, borderWidth:2 }
          ]
        },
        options: {
          responsive:true, maintainAspectRatio:false,
          plugins:{ tooltip:{ callbacks:{ label:(c)=>` ${c.dataset.label}: ${fmt1.format(c.parsed.r)}%` } } },
          scales:{ r:{ beginAtZero:true, max:100, ticks:{ callback:v=>v+'%', backdropColor:'transparent' }, pointLabels:{font:{size:11}, color:'#445'} } }
        }
      });
    }

    selProv.addEventListener('change', render);
    selMet.addEventListener('change', render);
    btnReset.addEventListener('click', () => { selProv.value='Catamarca'; selMet.value='pob2022'; render(); });
    render();
  }

  // ---------- Provincias: barras ----------
  let provChart;
  function buildProvinciasChart() {
    const ctx = document.getElementById('chartProvincias');
    const sortKey = document.getElementById('prov-sort').value;
    const rows = [...D.provincias].sort((a, b) => b[sortKey] - a[sortKey]);
    const labels = rows.map(r => r.provincia);
    const values = rows.map(r => r[sortKey]);
    const isPct = sortKey === 'crecimiento';
    const labelMap = { pob2022: 'Población 2022', crecimiento: 'Crecimiento 2010-2022 (%)', densidad: 'Densidad (hab/' + KM2 + ')' };
    const colors = rows.map(r => r.provincia === 'Catamarca' ? palette.coral : (r.provincia === 'Ciudad Autónoma de Buenos Aires' ? palette.navy : palette.teal));

    if (provChart) provChart.destroy();
    provChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{ label: labelMap[sortKey], data: values, backgroundColor: colors, borderRadius: 6, borderSkipped: false }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        onClick: (evt, elements) => {
          if (!elements.length) return;
          const name = labels[elements[0].index];
          const sel = document.getElementById('sel-provincia');
          if (sel) { sel.value = name; sel.dispatchEvent(new Event('change')); document.getElementById('panel').scrollIntoView({behavior:'smooth', block:'start'}); }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (c) => {
                const v = c.parsed.x;
                if (sortKey === 'pob2022') return ' Población 2022: ' + fmt.format(v);
                if (sortKey === 'crecimiento') return ' Crecimiento: ' + fmtPct(v);
                return ' Densidad: ' + fmt1.format(v) + ' hab/' + KM2;
              }
            }
          }
        },
        scales: {
          x: { ticks: { callback: (v) => isPct ? v + '%' : (v >= 1000000 ? (v/1000000) + 'M' : fmt.format(v)) } },
          y: { ticks: { autoSkip: false, font: { size: 11 } } }
        }
      }
    });
  }

  // ---------- Burbujas ----------
  function buildBurbujas() {
    const ctx = document.getElementById('chartBurbujas');
    const maxPob = Math.max(...D.provincias.map(p => p.pob2022));
    const data = D.provincias.map(p => ({
      x: p.superficie,
      y: p.densidad,
      r: Math.max(5, Math.sqrt(p.pob2022 / maxPob) * 28),
      label: p.provincia,
      pob: p.pob2022
    }));
    const colors = D.provincias.map(p => p.provincia === 'Catamarca' ? palette.coral : (p.provincia === 'Ciudad Autónoma de Buenos Aires' ? palette.navy : 'rgba(31,157,122,0.65)'));
    new Chart(ctx, {
      type: 'bubble',
      data: { datasets: [{ label: 'Provincias', data, backgroundColor: colors, borderColor: colors.map(c => c === 'rgba(31,157,122,0.65)' ? palette.teal : c), borderWidth: 1 }] },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onClick: (evt, elements) => {
          if (!elements.length) return;
          const name = data[elements[0].index].label;
          const sel = document.getElementById('sel-provincia');
          if (sel) { sel.value = name; sel.dispatchEvent(new Event('change')); document.getElementById('panel').scrollIntoView({behavior:'smooth', block:'start'}); }
        },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (c) => { const d = c.raw; return [` ${d.label}`, ` Población: ${fmt.format(d.pob)}`, ` Superficie: ${fmt.format(d.x)} ${KM2}`, ` Densidad: ${fmt1.format(d.y)} hab/${KM2}`]; } } }
        },
        scales: {
          x: { title: { display: true, text: 'Superficie (' + KM2 + ')' }, ticks: { callback: v => fmt.format(v) } },
          y: { type: 'logarithmic', title: { display: true, text: 'Densidad (hab/' + KM2 + ', escala log)' }, ticks: { callback: v => fmt.format(v) } }
        }
      }
    });
  }

  // ---------- Crecimiento ----------
  function buildCrecimiento() {
    const ctx = document.getElementById('chartCrecimiento');
    const rows = [...D.provincias].sort((a, b) => b.crecimiento - a.crecimiento);
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: rows.map(r => r.provincia),
        datasets: [{ label: 'Crecimiento %', data: rows.map(r => r.crecimiento), backgroundColor: rows.map(r => r.provincia === 'Catamarca' ? palette.coral : (r.crecimiento >= 20 ? palette.navy : palette.tealLight)), borderRadius: 5, borderSkipped: false }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ' Crecimiento: ' + fmtPct(c.parsed.y) } } },
        scales: {
          x: { ticks: { maxRotation: 60, minRotation: 40, font: { size: 10 } } },
          y: { title: { display: true, text: '% crecimiento 2010-2022' }, ticks: { callback: v => v + '%' } }
        }
      }
    });
  }

  // ---------- Tabla provincias ----------
  function buildTablaProvincias() {
    const tbody = document.querySelector('#tabla-provincias tbody');
    const search = document.getElementById('prov-search');
    let sortKey = 'pob2022';
    let sortDir = -1;

    function render() {
      const q = (search.value || '').trim().toLowerCase();
      let rows = D.provincias.filter(r => r.provincia.toLowerCase().includes(q));
      rows.sort((a, b) => {
        const va = a[sortKey], vb = b[sortKey];
        if (typeof va === 'string') return sortDir * va.localeCompare(vb, 'es');
        return sortDir * ((va || 0) - (vb || 0));
      });
      tbody.innerHTML = rows.map(r => `
        <tr${r.provincia === 'Catamarca' ? ' style="background:#f1faf6;font-weight:600"' : ''}>
          <td>${r.provincia}</td>
          <td class="num">${fmt.format(r.pob2010)}</td>
          <td class="num">${fmt.format(r.pob2022)}</td>
          <td class="num">${fmtPct(r.crecimiento)}</td>
          <td class="num">${fmt.format(r.mujeres)}</td>
          <td class="num">${fmt.format(r.varones)}</td>
          <td class="num">${fmt.format(r.superficie)}</td>
          <td class="num">${fmt1.format(r.densidad)}</td>
        </tr>`).join('');
    }

    document.querySelectorAll('#tabla-provincias th[data-key]').forEach(th => {
      th.addEventListener('click', () => {
        const key = th.dataset.key;
        if (sortKey === key) sortDir *= -1; else { sortKey = key; sortDir = key === 'provincia' ? 1 : -1; }
        render();
      });
    });
    search.addEventListener('input', render);
    render();
  }

  // ---------- Cocina apilada ----------
  function buildCocina() {
    const ctx = document.getElementById('chartCocina');
    const rows = [...D.cocina].map(r => {
      const t = r.total || 1;
      return { ...r, p_elec: r.electricidad/t*100, p_red: r.gas_red/t*100, p_tubo: r.gas_tubo/t*100, p_garrafa: r.gas_garrafa/t*100, p_lena: r.lena_carbon/t*100, p_otro: r.otro/t*100 };
    }).sort((a,b) => b.p_red - a.p_red);

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: rows.map(r => r.provincia),
        datasets: [
          { label: 'Gas de red', data: rows.map(r => r.p_red), backgroundColor: palette.teal, borderRadius: 2 },
          { label: 'Gas en garrafa', data: rows.map(r => r.p_garrafa), backgroundColor: palette.sand, borderRadius: 2 },
          { label: 'Gas en tubo/granel', data: rows.map(r => r.p_tubo), backgroundColor: palette.yellow, borderRadius: 2 },
          { label: 'Electricidad', data: rows.map(r => r.p_elec), backgroundColor: palette.sky, borderRadius: 2 },
          { label: 'Leña o carbón', data: rows.map(r => r.p_lena), backgroundColor: palette.navy, borderRadius: 2 },
          { label: 'Otro', data: rows.map(r => r.p_otro), backgroundColor: palette.gray, borderRadius: 2 },
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${fmt1.format(c.parsed.y)}%` } }, legend: { position: 'bottom' } },
        scales: {
          x: { stacked: true, ticks: { maxRotation: 60, minRotation: 40, font: { size: 10 } } },
          y: { stacked: true, max: 100, ticks: { callback: v => v + '%' }, title: { display: true, text: '% de hogares' } }
        }
      }
    });
  }

  // ---------- Heatmap servicios ----------
  function buildHeatmap() {
    const tbody = document.querySelector('#heatmap-servicios tbody');
    const keys = ['agua', 'cloaca', 'gas_red', 'internet', 'computadora'];
    function colorFor(v) {
      const t = Math.max(0, Math.min(1, (v - 20) / 80));
      const r = Math.round(242 + (31 - 242) * t);
      const g = Math.round(250 + (122 - 250) * t);
      const b = Math.round(247 + (92 - 247) * t);
      const text = t > 0.58 ? '#fff' : '#1d2e28';
      return { bg: `rgb(${r},${g},${b})`, text };
    }
    const rows = [...D.servicios].sort((a,b) => b.internet - a.internet);
    tbody.innerHTML = rows.map(r => {
      const cells = keys.map(k => {
        const v = r[k];
        const c = colorFor(v);
        return `<td class="heat" style="background:${c.bg};color:${c.text}">${fmt1.format(v)}%</td>`;
      }).join('');
      const hl = r.provincia === 'Catamarca' ? ' style="outline:2px solid #2f8f6f;outline-offset:-2px"' : '';
      return `<tr${hl}><td>${r.provincia}${r.provincia === 'Catamarca' ? ' <span style="color:#1f7a5c;font-size:.75rem;font-weight:700">\u25CF</span>' : ''}</td>${cells}</tr>`;
    }).join('');
  }

  // ---------- Radar ----------
  function buildRadar() {
    const ctx = document.getElementById('chartRadar');
    const labels = D.catamarca_vs_pais.map(r => r.indicador.replace('Personas con obra social/prepaga', 'Obra social/prepaga (% personas)'));
    new Chart(ctx, {
      type: 'radar',
      data: {
        labels,
        datasets: [
          { label: 'Argentina', data: D.catamarca_vs_pais.map(r => r.argentina), backgroundColor: 'rgba(31,157,122,0.18)', borderColor: palette.teal, pointBackgroundColor: palette.teal, borderWidth: 2 },
          { label: 'Catamarca', data: D.catamarca_vs_pais.map(r => r.catamarca), backgroundColor: 'rgba(46,125,91,0.15)', borderColor: palette.coral, pointBackgroundColor: palette.coral, borderWidth: 2 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${fmt1.format(c.parsed.r)}%` } } },
        scales: { r: { beginAtZero: true, max: 100, ticks: { callback: v => v + '%', backdropColor: 'transparent' }, pointLabels: { font: { size: 11 }, color: '#445' } } }
      }
    });
  }

  // ---------- Dispersion ----------
  let scatterChart;
  function buildScatter() {
    const ctx = document.getElementById('chartDispersion');
    const includeCaba = document.getElementById('toggle-caba').checked;
    const rows = D.densidad_internet.filter(r => includeCaba || r.provincia !== 'Ciudad Aut\u00F3noma de Buenos Aires');
    const data = rows.map(r => ({ x: r.densidad, y: r.internet, label: r.provincia }));
    const colors = rows.map(r => r.provincia === 'Catamarca' ? palette.coral : (r.provincia === 'Ciudad Aut\u00F3noma de Buenos Aires' ? palette.navy : palette.teal));

    if (scatterChart) scatterChart.destroy();
    scatterChart = new Chart(ctx, {
      type: 'scatter',
      data: { datasets: [{ label: 'Provincias', data, backgroundColor: colors, pointRadius: 7, pointHoverRadius: 9 }] },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onClick: (evt, elements) => {
          if (!elements.length) return;
          const name = data[elements[0].index].label;
          const sel = document.getElementById('sel-provincia');
          if (sel) { sel.value = name; sel.dispatchEvent(new Event('change')); document.getElementById('panel').scrollIntoView({behavior:'smooth', block:'start'}); }
        },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (c) => [` ${c.raw.label}`, ` Densidad: ${fmt1.format(c.raw.x)} hab/${KM2}`, ` Internet: ${fmt1.format(c.raw.y)}%`] } }
        },
        scales: {
          x: { type: includeCaba ? 'logarithmic' : 'linear', title: { display: true, text: 'Densidad (hab/' + KM2 + ')' + (includeCaba ? ' - escala log' : '') }, ticks: { callback: v => fmt.format(v) } },
          y: { title: { display: true, text: 'Hogares con internet (%)' }, ticks: { callback: v => v + '%' }, min: 55, max: 95 }
        }
      }
    });
  }

  // ---------- Censos evolucion ----------
  function buildCensos() {
    const ctx = document.getElementById('chartCensos');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: D.censos.map(r => r.anio),
        datasets: [{ label: 'Población total', data: D.censos.map(r => r.poblacion), borderColor: palette.teal, backgroundColor: 'rgba(31,157,122,0.15)', fill: true, tension: 0.3, pointRadius: 4, pointBackgroundColor: palette.navy, borderWidth: 3 }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ' Población: ' + fmt.format(c.parsed.y) } } },
        scales: {
          y: { ticks: { callback: v => v >= 1000000 ? (v/1000000) + ' M' : fmt.format(v) }, title: { display: true, text: 'Habitantes' } },
          x: { title: { display: true, text: 'A\u00F1o del censo' } }
        }
      }
    });
  }

  // ---------- Mayores de 65 ----------
  function buildMayores() {
    const ctx = document.getElementById('chartMayores');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: D.mayores65.map(r => r.anio),
        datasets: [
          { label: 'Argentina', data: D.mayores65.map(r => r.argentina), borderColor: palette.teal, backgroundColor: palette.teal, tension: 0.25, pointRadius: 4, borderWidth: 3 },
          { label: 'Catamarca', data: D.mayores65.map(r => r.catamarca), borderColor: palette.coral, backgroundColor: palette.coral, tension: 0.25, pointRadius: 4, borderWidth: 3 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${fmt1.format(c.parsed.y)}%` } } },
        scales: {
          y: { ticks: { callback: v => v + '%' }, title: { display: true, text: '% de la población' }, min: 5, max: 14 },
          x: { title: { display: true, text: 'A\u00F1o del censo' } }
        }
      }
    });
  }

  // ---------- Piramide ----------
  function buildPiramide() {
    const ctx = document.getElementById('chartPiramide');
    const labels = D.edades.map(r => r.edad);
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Varones', data: D.edades.map(r => -r.varones), backgroundColor: 'rgba(18,56,47,0.75)', borderRadius: 4, borderSkipped: false },
          { label: 'Mujeres', data: D.edades.map(r => r.mujeres), backgroundColor: 'rgba(31,157,122,0.75)', borderRadius: 4, borderSkipped: false }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${fmt.format(Math.abs(c.parsed.x))}` } } },
        scales: {
          x: { stacked: false, ticks: { callback: v => fmt.format(Math.abs(v)) }, title: { display: true, text: 'Población (varones izquierda ' + MID + ' mujeres derecha)' } },
          y: { stacked: true, ticks: { font: { size: 11 } } }
        }
      }
    });
  }

  // ---------- Donas salud y sexo ----------
  function buildDonas() {
    const salud = D.salud_sexo.filter(r => r.categoria.startsWith('Cobertura de salud:'));
    const sexo = D.salud_sexo.filter(r => r.categoria.startsWith('Poblaci'));
    const saludLabels = salud.map(r => r.categoria.replace('Cobertura de salud: ', '').replace(' (incluye PAMI)', ''));
    const sexoLabels = sexo.map(r => r.categoria.replace('Población: ', '').replace('Población: ', ''));

    new Chart(document.getElementById('chartSalud'), {
      type: 'doughnut',
      data: { labels: saludLabels, datasets: [{ data: salud.map(r => r.argentina), backgroundColor: [palette.teal, palette.sand, palette.coral], borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } }, tooltip: { callbacks: { label: (c) => ` ${c.label}: ${fmt.format(c.parsed)} (${fmt1.format(c.parsed / salud.reduce((s,r)=>s+r.argentina,0)*100)}%)` } } } }
    });

    new Chart(document.getElementById('chartSexo'), {
      type: 'doughnut',
      data: { labels: sexoLabels, datasets: [{ data: sexo.map(r => r.argentina), backgroundColor: [palette.teal, palette.navy], borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } }, tooltip: { callbacks: { label: (c) => ` ${c.label}: ${fmt.format(c.parsed)} (${fmt1.format(c.parsed / sexo.reduce((s,r)=>s+r.argentina,0)*100)}%)` } } } }
    });
  }

  // ---------- Embudo ----------
  function buildFunnel() {
    const cont = document.getElementById('funnel');
    const rows = D.educacion_embudo;
    const max = rows[0].personas;
    const colors = [palette.navy, palette.tealDark, palette.teal, '#7c8cf8', palette.sand];
    cont.innerHTML = rows.map((r, i) => {
      const pct = (r.personas / max * 100);
      const pctLabel = fmt1.format(pct) + '%';
      return `
        <div class="funnel-step">
          <div class="funnel-label">${r.etapa}</div>
          <div class="funnel-bar-wrap">
            <div class="funnel-bar" style="width:${Math.max(pct, 12)}%;background:${colors[i] || palette.teal};">
              ${pctLabel}
            </div>
          </div>
          <div class="funnel-val">${fmt.format(r.personas)}</div>
        </div>`;
    }).join('');
  }

  // ---------- Nivel educativo ----------
  function buildNivel() {
    const ctx = document.getElementById('chartNivel');
    const rows = D.nivel_educativo.filter(r => r.nivel !== 'No aplica');
    const labels = rows.map(r => r.nivel);
    const incompleto = rows.map(r => r.incompleto == null ? 0 : r.incompleto);
    const completo = rows.map(r => r.completo == null ? r.total : r.completo);

    new Chart(ctx, {
      type: 'bar',
      data: { labels, datasets: [
        { label: 'Completo', data: completo, backgroundColor: palette.teal, borderRadius: 4, borderSkipped: false },
        { label: 'Incompleto', data: incompleto, backgroundColor: palette.sand, borderRadius: 4, borderSkipped: false }
      ] },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${fmt.format(c.parsed.y)}` } } },
        scales: {
          x: { stacked: true, ticks: { maxRotation: 35, minRotation: 20, font: { size: 11 } } },
          y: { stacked: true, ticks: { callback: v => v >= 1000000 ? (v/1000000)+' M' : fmt.format(v) }, title: { display: true, text: 'Personas' } }
        }
      }
    });
  }

  // ---------- Deptos Catamarca ----------
  function buildDeptos() {
    const ctx = document.getElementById('chartDeptos');
    const rows = [...D.deptos_catamarca].sort((a,b) => b.pob2022 - a.pob2022);
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: rows.map(r => r.departamento),
        datasets: [
          { label: 'Población 2010', data: rows.map(r => r.pob2010), backgroundColor: 'rgba(18,56,47,0.25)', borderRadius: 4, borderSkipped: false },
          { label: 'Población 2022', data: rows.map(r => r.pob2022), backgroundColor: palette.teal, borderRadius: 4, borderSkipped: false }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${fmt.format(c.parsed.x)}` } } },
        scales: {
          x: { ticks: { callback: v => v >= 1000 ? (v/1000)+'k' : v }, title: { display: true, text: 'Habitantes' } },
          y: { ticks: { autoSkip: false, font: { size: 11 } } }
        }
      }
    });
  }

  function buildDeptosVar() {
    const ctx = document.getElementById('chartDeptosVar');
    const rows = [...D.deptos_catamarca].sort((a,b) => b.variacion_pct - a.variacion_pct);
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: rows.map(r => r.departamento),
        datasets: [{ label: 'Variación % 2010-2022', data: rows.map(r => r.variacion_pct), backgroundColor: rows.map(r => r.variacion_pct >= 20 ? palette.coral : (r.variacion_pct >= 10 ? palette.sand : palette.tealLight)), borderRadius: 5, borderSkipped: false }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ` Variación: ${fmtPct(c.parsed.x)} (${fmt.format(rows[c.dataIndex].variacion_abs)} personas)` } } },
        scales: {
          x: { ticks: { callback: v => v + '%' }, title: { display: true, text: 'Variación % (2010-2022)' } },
          y: { ticks: { autoSkip: false, font: { size: 11 } } }
        }
      }
    });
  }

  // ---------- Init ----------
  function init() {
    animateCounters();
    initGauge();
    initProgress();
    initPanel();
    buildProvinciasChart();
    buildBurbujas();
    buildCrecimiento();
    buildTablaProvincias();
    buildCocina();
    buildHeatmap();
    buildRadar();
    buildScatter();
    buildCensos();
    buildMayores();
    buildPiramide();
    buildDonas();
    buildFunnel();
    buildNivel();
    buildDeptos();
    buildDeptosVar();

    document.getElementById('prov-sort').addEventListener('change', buildProvinciasChart);
    document.getElementById('toggle-caba').addEventListener('change', buildScatter);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
