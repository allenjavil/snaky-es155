(() => {
  'use strict';
  const menu = document.querySelector('.mobile-menu');
  const nav = document.querySelector('#navigation');
  menu?.addEventListener('click', () => { const expanded = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!expanded)); nav.classList.toggle('open', !expanded); });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));

  const inputs = { amp: document.querySelector('#amp'), freq: document.querySelector('#freq'), offset: document.querySelector('#offset') };
  const body = document.querySelector('#snake-body'), glow = document.querySelector('#snake-glow'), trail = document.querySelector('#wave-trail'), joints = document.querySelector('#snake-joints');
  const state = { amp:30, freq:0.5, offset:0 };
  for (const [key, el] of Object.entries(inputs)) {
    el.addEventListener('input', () => {
      state[key] = Number(el.value);
      const suffix = key === 'freq' ? ' Hz' : '°';
      document.querySelector(`#${key}-value`).textContent = `${el.value}${suffix}`;
      renderWave(performance.now()/1000);
    });
  }
  document.querySelector('#reset-gait')?.addEventListener('click', () => {
    Object.assign(state, { amp:30, freq:0.5, offset:0 });
    for (const [key,val] of Object.entries(state)) { inputs[key].value = val; document.querySelector(`#${key}-value`).textContent = `${val}${key === 'freq' ? ' Hz' : '°'}`; }
  });

  
  function renderWave(t) {
    if (!body || !glow || !trail || !joints) return;

    // Match the five-joint Webots configuration.
    const nJoints = 5;
    const nLinks = nJoints + 1;

    // One complete spatial wave along the articulated body.
    const delta = (2 * Math.PI) / (nJoints - 1);
    const omega = 2 * Math.PI * state.freq;

    const degToRad = Math.PI / 180;
    const linkLength = 70;

    // Start the first link pointing to the right.
    let heading = 0;
    let x = 0;
    let y = 0;

    const points = [[x, y]];

    for (let link = 0; link < nLinks; link++) {

      // Each joint changes the orientation of the next link.
      if (link > 0) {
        const i = link - 1;

        const jointAngleDeg =
          state.amp * Math.sin(omega * t - i * delta)
          + state.offset;

        heading += jointAngleDeg * degToRad;
      }

      x += linkLength * Math.cos(heading);
      y += linkLength * Math.sin(heading);

      points.push([x, y]);
    }

    // Center and fit the articulated chain in the SVG.
    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);

    const centerX = (Math.min(...xs) + Math.max(...xs)) / 2;
    const centerY = (Math.min(...ys) + Math.max(...ys)) / 2;

    const width = Math.max(...xs) - Math.min(...xs);
    const height = Math.max(...ys) - Math.min(...ys);

    const scale = Math.min(
      1.2,
      520 / Math.max(width, 1),
      280 / Math.max(height, 1)
    );

    const displayed = points.map(([px, py]) => [
      (px - centerX) * scale + 300,
      (py - centerY) * scale + 195
    ]);

    const path = displayed
      .map(([px, py], i) =>
        `${i === 0 ? "M" : "L"} ${px.toFixed(2)} ${py.toFixed(2)}`
      )
      .join(" ");

    body.setAttribute("d", path);
    glow.setAttribute("d", path);

    trail.setAttribute("d", "M 30 195 L 570 195");

    joints.replaceChildren(
      ...displayed.map(([px, py], i) => {
        const circle = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "circle"
        );

        circle.setAttribute("cx", px);
        circle.setAttribute("cy", py);
        circle.setAttribute("r", i === 0 ? 9 : 6);
        circle.setAttribute(
          "fill",
          i === 0 ? "#d9f6c6" : "#0d2929"
        );
        circle.setAttribute("stroke", "#b9e9a2");
        circle.setAttribute("stroke-width", "3");

        return circle;
      })
    );
  }

  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced) renderWave(0);
  else {
    let last=0;
    function frame(ms) { if (ms-last>32) { renderWave(ms/1000);last=ms; } requestAnimationFrame(frame); }
    requestAnimationFrame(frame);
  }

  // When a verified final report is added, switch every visible PDF link automatically.
  async function finalReportLink(){
    try { const response=await fetch('assets/docs/final-report.pdf',{method:'HEAD'});
      if(response.ok && String(response.headers.get('content-type')||'').includes('pdf')){
        document.querySelectorAll('[data-report-link]').forEach(a=>a.href='assets/docs/final-report.pdf');
        const warning=document.querySelector('.report-warning');if(warning)warning.remove();
      }
    } catch(error) { /* the working draft stays linked */ }
  }
  finalReportLink();
  // The annotated electronics diagram appears automatically if it is uploaded.
  async function wiringDiagram(){
    try { const response=await fetch('assets/images/wiring-diagram.png',{method:'HEAD'});
      if(response.ok && String(response.headers.get('content-type')||'').startsWith('image/')){
        const holder=document.querySelector('#wiring-image');
        const img=document.createElement('img');img.src='assets/images/wiring-diagram.png';img.alt='Team-verified wiring diagram showing ESP32, PCA9685, sensors, power regulator, and servo connections';
        holder.replaceChildren(img);
      }
    }catch(error){/* optional asset */}
  }
  wiringDiagram();

  // Optional local videos: the placeholders stay visible until actual files are added.
  // Using HEAD would not work on some simple hosts, so just request an asset then hide the placeholder when it exists.
  async function revealVideo(filename,playerId,placeholderId){
    const player=document.getElementById(playerId), placeholder=document.getElementById(placeholderId);
    try {
      const result=await fetch(filename,{method:'HEAD'});
      if(!result.ok || !String(result.headers.get('content-type')||'').includes('video'))return;
      player.src=filename;player.hidden=false;placeholder.hidden=true;
    } catch(err) { /* The file is optional. */ }
  }
  revealVideo('assets/media/final-demo.mp4','demo-player','demo-video');
  revealVideo('assets/media/webots-demo.mp4','sim-player','sim-video');

  // Portrait recordings show their whole image by default; viewers can crop/zoom for better visibility.
  const demo = document.querySelector('#demo-player');
  const frame = document.querySelector('.media-embed');
  const frameTools = document.querySelector('#demo-framing');
  const zoomControl = document.querySelector('#demo-zoom');
  const shiftControl = document.querySelector('#demo-shift');
  function reframe(){
    const zoom = Number(zoomControl.value), shift = Number(shiftControl.value);
    demo.style.transform = `translateY(${shift}%) scale(${zoom})`;
    document.querySelector('#demo-zoom-value').textContent = `${zoom.toFixed(2)}×`;
    document.querySelector('#demo-shift-value').textContent = `${shift}%`;
  }
  demo?.addEventListener('loadedmetadata', () => {
    frame.classList.toggle('portrait', demo.videoHeight > demo.videoWidth);
    frame.classList.toggle('landscape', demo.videoHeight <= demo.videoWidth);
    frameTools.hidden = false;
    reframe();
  });
  zoomControl?.addEventListener('input', reframe);
  shiftControl?.addEventListener('input', reframe);
  document.querySelector('#demo-fit')?.addEventListener('click', () => {zoomControl.value='1';shiftControl.value='0';reframe();});

  // Extra gallery entries come from a reviewed manifest. Static site hosts cannot list folder contents.
  async function loadGallery(){
    const grid=document.querySelector('#gallery');
    try{
      const response=await fetch(grid.dataset.manifest);
      if(!response.ok)return;
      const entries=await response.json();
      if(!Array.isArray(entries))return;
      for(const entry of entries){
        if(!entry || typeof entry.src!=='string'||!entry.src.startsWith('assets/images/'))continue;
        const fig=document.createElement('figure');fig.className='gallery-item';
        const img=document.createElement('img');img.src=entry.src;img.alt=entry.alt||entry.title||'Project image';img.loading='lazy';
        const caption=document.createElement('figcaption');
        const tag=document.createElement('span');tag.textContent=entry.category||'ADDITIONAL EVIDENCE';
        const title=document.createElement('strong');title.textContent=entry.title||'Additional project image';
        caption.append(tag,title);fig.append(img,caption);grid.append(fig);
      }
    } catch(err){/* Optional gallery entries */}
  }
  loadGallery();

})();
