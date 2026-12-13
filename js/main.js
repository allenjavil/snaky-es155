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
    if (!body) return;
    // This is a 2D joint-angle visualization. NOT a Webots physics model or an estimate of robot speed.
    const n=8, spacing=66, phase=2*Math.PI*state.freq*t;
    const points=[[72,195]];
    let angle=-(state.offset*0.6)*Math.PI/180;
    for(let i=0;i<n-1;i++) {
      const joint = (state.amp*Math.sin(phase-i*Math.PI/3.5)+state.offset)*Math.PI/180;
      angle += joint*0.34;
      const prev=points.at(-1);
      points.push([prev[0]+spacing*Math.cos(angle),prev[1]+spacing*Math.sin(angle)]);
    }
    // Scale and center the chain into the viewport, keeping its articulation readable.
    const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
    const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
    const scale=Math.min(1.05,530/(Math.max(...xs)-Math.min(...xs)+1),290/(Math.max(...ys)-Math.min(...ys)+1));
    const p=points.map(([x,y])=>[(x-cx)*scale+300,(y-cy)*scale+193]);
    const d=p.map(([x,y],i)=>`${i?'L':'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
    body.setAttribute('d',d);glow.setAttribute('d',d);
    trail.setAttribute('d',`M 30 195 L 570 195`);
    joints.replaceChildren(...p.map(([x,y],i)=>{
      const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
      c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',i===0?10:7);c.setAttribute('fill',i===0?'#d9f6c6':'#0d2929');c.setAttribute('stroke','#b9e9a2');c.setAttribute('stroke-width','3');return c;
    }));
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
