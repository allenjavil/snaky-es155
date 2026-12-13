/*
  The interactive STL viewer loads actual team-generated STL meshes.
  It uses Three.js modules hosted on jsDelivr (pinned version, zero local build step).
  If the network/CDN is blocked, the rest of the website remains functional.
*/
const root=document.querySelector('#viewer-canvas');
const loading=document.querySelector('#viewer-loading');
const buttons=[...document.querySelectorAll('.model-option')];
if (root) {
  try {
    const THREE=await import('three');
    const {STLLoader}=await import('three/addons/loaders/STLLoader.js');
    const {OrbitControls}=await import('three/addons/controls/OrbitControls.js');
    const scene=new THREE.Scene();scene.background=new THREE.Color(0x0c2023);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    root.appendChild(renderer.domElement);
    const camera=new THREE.PerspectiveCamera(38,1,.1,10000);
    const controls=new OrbitControls(camera,renderer.domElement);
    controls.enableDamping=true;controls.dampingFactor=.08;controls.enablePan=false;controls.autoRotate=false;
    scene.add(new THREE.AmbientLight(0xffffff,1.2));
    const light=new THREE.DirectionalLight(0xd9ffe3,3);light.position.set(100,70,120);scene.add(light);
    const light2=new THREE.DirectionalLight(0x6ab9ac,1.3);light2.position.set(-100,-30,-100);scene.add(light2);
    const grid=new THREE.GridHelper(250,14,0x42615c,0x233f40);grid.rotation.x=Math.PI/2;grid.position.z=-35;scene.add(grid);
    let mesh=null, token=0, active='';
    const loader=new STLLoader();
    function resize(){const w=root.clientWidth,h=root.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
    new ResizeObserver(resize).observe(root);resize();
    function showModel(btn){
      const path=btn.dataset.model;if(path===active)return;active=path;
      const current=++token;
      buttons.forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
      document.getElementById('viewer-file').textContent=btn.dataset.title.toUpperCase();
      document.getElementById('model-description').textContent=btn.dataset.desc;
      const link=document.getElementById('model-download');link.href=path;
      loading.hidden=false;loading.innerHTML='Loading the STL mesh…<small>Drag to rotate · scroll to zoom</small>';
      loader.load(path,(geometry)=>{
        if(current!==token){geometry.dispose();return;}
        geometry.computeVertexNormals();geometry.center();
        if(mesh){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();}
        const material=new THREE.MeshStandardMaterial({color:0xb8e4a8,roughness:.68,metalness:.06,side:THREE.DoubleSide});
        mesh=new THREE.Mesh(geometry,material);scene.add(mesh);
        // Scale to a stable viewing size, without changing or exporting the source geometry.
        const bounds=new THREE.Box3().setFromObject(mesh);const size=bounds.getSize(new THREE.Vector3());const max=Math.max(size.x,size.y,size.z);
        const factor=155/max;mesh.scale.setScalar(factor);
        controls.target.set(0,0,0);camera.position.set(105,75,145);camera.near=.01;camera.far=2000;camera.updateProjectionMatrix();controls.update();
        loading.hidden=true;
      },undefined,(error)=>{if(current===token){loading.hidden=false;loading.textContent='The model could not be loaded. Try downloading the STL instead.';console.error(error);}});
    }
    buttons.forEach(b=>b.addEventListener('click',()=>showModel(b)));
    document.querySelector('#viewer-reset')?.addEventListener('click',()=>{camera.position.set(105,75,145);controls.target.set(0,0,0);controls.update();});
    showModel(buttons[0]);
    let raf=0;function animate(){raf=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);}
    animate();
    document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else animate();});
  }catch(error){loading.hidden=false;loading.innerHTML='3D viewer unavailable.<small>Check your connection, or download the STL below and open it in a CAD viewer.</small>';console.warn('Three.js could not load:',error);}
}
