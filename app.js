// ── Country Data ─────────────────────────────────────────────
const countries = [
  { rank:1, name:'China', flag:'🇨🇳', co2:11.47, pct:29.1, renewables:31, trend:'down' },
  { rank:2, name:'United States', flag:'🇺🇸', co2:5.01, pct:12.7, renewables:22, trend:'down' },
  { rank:3, name:'India', flag:'🇮🇳', co2:2.83, pct:7.2, renewables:20, trend:'up' },
  { rank:4, name:'Russia', flag:'🇷🇺', co2:1.83, pct:4.6, renewables:20, trend:'stable' },
  { rank:5, name:'Japan', flag:'🇯🇵', co2:1.06, pct:2.7, renewables:23, trend:'down' },
  { rank:6, name:'Germany', flag:'🇩🇪', co2:0.68, pct:1.7, renewables:59, trend:'down' },
  { rank:7, name:'South Korea', flag:'🇰🇷', co2:0.61, pct:1.5, renewables:9, trend:'stable' },
  { rank:8, name:'Iran', flag:'🇮🇷', co2:0.72, pct:1.8, renewables:6, trend:'up' },
  { rank:9, name:'Canada', flag:'🇨🇦', co2:0.57, pct:1.4, renewables:68, trend:'down' },
  { rank:10, name:'Brazil', flag:'🇧🇷', co2:0.48, pct:1.2, renewables:83, trend:'stable' },
];

// ── Render Country Table ──────────────────────────────────────
function renderCountries(data) {
  const body = document.getElementById('countryBody');
  body.innerHTML = data.map(c => {
    const trendIcon = c.trend === 'down' ? '<span class="text-eco-400">↓</span>' :
                      c.trend === 'up'   ? '<span class="text-red-400">↑</span>' :
                                           '<span class="text-white/40">→</span>';
    const barPct = (c.co2 / 11.5 * 100).toFixed(1);
    return `
      <tr>
        <td class="px-6 py-4 text-white/30 text-xs">${c.rank}</td>
        <td class="px-6 py-4">
          <span class="mr-2 text-lg">${c.flag}</span>
          <span class="font-medium">${c.name}</span>
        </td>
        <td class="px-6 py-4">
          <div class="flex items-center gap-3">
            <span class="font-syne font-bold text-eco-400">${c.co2}</span>
            <div class="bar-bg w-20 hidden md:block"><div class="bar-fill" style="width:${barPct}%"></div></div>
          </div>
        </td>
        <td class="px-6 py-4 text-white/70">${c.pct}%</td>
        <td class="px-6 py-4">
          <span class="px-2 py-0.5 rounded-full text-xs ${c.renewables >= 50 ? 'bg-eco-400/10 text-eco-400 border border-eco-400/20' : 'bg-white/5 text-white/50 border border-white/10'}">${c.renewables}%</span>
        </td>
        <td class="px-6 py-4 text-lg">${trendIcon}</td>
      </tr>`;
  }).join('');
  // animate bars
  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach(b => b.style.width = b.style.width);
  }, 100);
}

function filterCountries() {
  const q = document.getElementById('countrySearch').value.toLowerCase();
  renderCountries(countries.filter(c => c.name.toLowerCase().includes(q)));
}

// ── Emissions Chart ───────────────────────────────────────────
const years = ['1990','1995','2000','2005','2010','2015','2020','2021','2022','2023','2024'];
const annualData = [22.1,23.5,25.4,29.1,32.6,35.0,34.1,36.7,37.5,37.8,37.4];
const cumulativeData = annualData.map((_, i) => annualData.slice(0,i+1).reduce((a,b)=>a+b,0));

const chartCtx = document.getElementById('emissionsChart').getContext('2d');
const gradient = chartCtx.createLinearGradient(0, 0, 0, 220);
gradient.addColorStop(0, 'rgba(43,250,134,0.3)');
gradient.addColorStop(1, 'rgba(43,250,134,0)');

const emissionsChart = new Chart(chartCtx, {
  type: 'line',
  data: {
    labels: years,
    datasets: [{
      label: 'CO₂ Emissions (Gt)',
      data: annualData,
      borderColor: '#2bfa86',
      backgroundColor: gradient,
      borderWidth: 2.5,
      pointRadius: 4,
      pointBackgroundColor: '#2bfa86',
      pointBorderColor: '#0a0f0d',
      pointBorderWidth: 2,
      tension: 0.4,
      fill: true
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: {
      backgroundColor: 'rgba(17,26,21,0.95)',
      borderColor: 'rgba(43,250,134,0.3)',
      borderWidth: 1,
      titleColor: '#2bfa86',
      bodyColor: 'rgba(255,255,255,0.7)',
      padding: 12,
      callbacks: { label: ctx => ` ${ctx.raw} Gt CO₂` }
    }},
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.4)', font: { family: 'Space Grotesk', size: 11 } } },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: 'rgba(255,255,255,0.4)', font: { family: 'Space Grotesk', size: 11 }, callback: v => v + ' Gt' } }
    }
  }
});

function toggleChart(type) {
  document.getElementById('btn-annual').classList.remove('active');
  document.getElementById('btn-cumulative').classList.remove('active');
  document.getElementById('btn-' + type).classList.add('active');
  const d = type === 'annual' ? annualData : cumulativeData;
  emissionsChart.data.datasets[0].data = d;
  emissionsChart.data.datasets[0].label = type === 'annual' ? 'CO₂ Emissions (Gt)' : 'Cumulative CO₂ (Gt)';
  emissionsChart.update();
}

// ── Energy Donut ──────────────────────────────────────────────
new Chart(document.getElementById('energyDonut'), {
  type: 'doughnut',
  data: {
    labels: ['Solar','Wind','Hydro','Coal','Oil & Gas'],
    datasets: [{
      data: [13, 10, 7, 36, 34],
      backgroundColor: ['#2bfa86','#38bdf8','#3b82f6','#eab308','#f97316'],
      borderWidth: 0,
      hoverOffset: 6
    }]
  },
  options: {
    cutout: '72%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(17,26,21,0.95)',
        borderColor: 'rgba(43,250,134,0.3)',
        borderWidth: 1,
        titleColor: '#ffffff',
        bodyColor: 'rgba(255,255,255,0.6)',
        callbacks: { label: ctx => ` ${ctx.raw}% of global mix` }
      }
    }
  }
});

// ── Carbon Footprint Calculator ───────────────────────────────
function openModal() {
  const m = document.getElementById('modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  calcFootprint();
}
function closeModal() {
  const m = document.getElementById('modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

function calcFootprint() {
  const flights = +document.getElementById('flightSlider').value;
  const elec = +document.getElementById('elecSlider').value;
  const diet = +document.getElementById('dietSelect').value;
  document.getElementById('flightVal').textContent = flights + ' flight' + (flights !== 1 ? 's' : '');
  document.getElementById('elecVal').textContent = elec + ' kWh';
  const total = (flights * 0.255) + (elec * 12 * 0.00043) + diet;
  document.getElementById('footprintResult').textContent = total.toFixed(1);
}

// ── Scroll Utilities ──────────────────────────────────────────
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Animate on scroll ─────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Progress bars
      e.target.querySelectorAll('.progress-fill').forEach(bar => {
        bar.style.width = getComputedStyle(bar).getPropertyValue('--target-w');
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(s => {
  s.classList.add('fade-up');
  observer.observe(s);
});

// ── KPI Counter Animation ─────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const isDecimal = String(target).includes('.');
    const duration = 1800;
    const start = performance.now();
    function update(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = target * ease;
      el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
      if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// Start counter animation when KPI section enters view
const kpiObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    animateCounters();
    kpiObserver.disconnect();
  }
}, { threshold: 0.3 });
kpiObserver.observe(document.querySelector('#overview'));

// ── Init ──────────────────────────────────────────────────────
renderCountries(countries);
