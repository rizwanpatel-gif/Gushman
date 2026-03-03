const TAB_DATA = [
  {
    title: 'High-Grade Raw Material Selection',
    desc: 'We source PE100 and PE80 grade virgin HDPE resin from certified global suppliers. Each batch undergoes incoming quality control including MFI testing, density verification, and carbon black content analysis before being approved for production.',
    bullets: ['PE100 & PE80 grade resin', 'Carbon black content: 2–2.5%', 'MFI range: 0.2–1.4 g/10 min'],
    img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop',
  },
  {
    title: 'Precision Extrusion Pressing',
    desc: 'Raw HDPE pellets are fed into a temperature-controlled extruder that melts and homogenises the material. The melt is forced through a precision die at pressures up to 300 bar, forming a continuous pipe of exact dimensions.',
    bullets: ['Melt temp: 180–220°C', 'Die pressure: up to 300 bar', 'Dimensional tolerance: ±0.2mm'],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  },
  {
    title: 'Thermostabilisation Process',
    desc: 'The extruded pipe passes through calibration and water-bath cooling stages to lock in precise outer diameter and wall thickness. Controlled cooling prevents stress and ensures long-term dimensional stability.',
    bullets: ['Water bath cooling: 15–25°C', 'Vacuum calibration system', 'Post-anneal stress relief'],
    img: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
  },
  {
    title: 'TracBall Wall Thickness Control',
    desc: 'Inline ultrasonic gauging continuously monitors wall thickness at multiple points around the pipe circumference, providing real-time feedback to the extrusion line controller to maintain SDR consistency.',
    bullets: ['8-point ultrasonic gauging', 'Real-time PLC feedback loop', 'SDR tolerance: ±2%'],
    img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=400&fit=crop',
  },
  {
    title: 'Reinforcement Wiring Layer',
    desc: 'For high-pressure applications, a helically wound reinforcement layer is applied before the outer jacket extrusion. This enhances burst pressure capability and resistance to external point loads.',
    bullets: ['Helical winding angle: 54.74°', 'Available for PN16+ grades', 'Tested per ISO 1167'],
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&h=400&fit=crop',
  },
  {
    title: 'Precision Cut-to-Length Slicing',
    desc: 'Fully automated planetary saw cutters deliver burr-free, square cut ends to within ±1mm tolerance. Coiling machines wind pipes onto transport reels at controlled tension to prevent ovality.',
    bullets: ['Cut tolerance: ±1mm', 'Burr-free planetary cutters', 'Auto-coil tension control'],
    img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop',
  },
  {
    title: 'Hydrostatic Tumble-Stress Testing',
    desc: 'Random samples from every production run undergo 100-hour hydrostatic pressure tests per ISO 1167. Pipe sections are also subjected to impact, bending, and ring-stiffness tests before the batch is released.',
    bullets: ['100-hr hydrostatic test', 'ISO 1167 / IS 4984 protocol', 'Ring stiffness per EN ISO 9969'],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  },
];

export function initProcessTabs() {
  const tabs      = document.querySelectorAll('.process__tab');
  const titleEl   = document.getElementById('processTabTitle');
  const descEl    = document.getElementById('processTabDesc');
  const bulletsEl = document.getElementById('processBullets');
  const imgEl     = document.getElementById('processImg');
  const contentEl = document.querySelector('.process__content');

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const data = TAB_DATA[i];
      if (!data) return;

      contentEl.style.opacity   = '0';
      contentEl.style.transform = 'translateY(8px)';

      setTimeout(() => {
        titleEl.textContent  = data.title;
        descEl.textContent   = data.desc;
        imgEl.src            = data.img;
        bulletsEl.innerHTML  = data.bullets.map(b => `<li>${b}</li>`).join('');
        contentEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        contentEl.style.opacity    = '1';
        contentEl.style.transform  = 'translateY(0)';
      }, 200);
    });
  });
}
