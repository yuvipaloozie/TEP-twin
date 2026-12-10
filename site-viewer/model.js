import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import telemetry from "tep:telemetry";

const directory = "https://github.com/yuvipaloozie/TEP-twin/blob/main/";
const equipment = [
  {tag:"R-101", name:"Reactor", sheet:"002", x:-11.5,z:.4,y:6.4, fields:[
    [9,"Reactor temperature"],[7,"Reactor pressure"],[8,"Reactor level"]]},
  {tag:"E-101", name:"Condenser", sheet:"003", x:-5.5,z:-.3,y:3.5, fields:[
    [22,"Cooling-water outlet"],[-11,"Cooling-valve command"]]},
  {tag:"V-101", name:"Vapor / liquid separator", sheet:"003", x:.4,z:.4,y:5.7, fields:[
    [11,"Separator temperature"],[13,"Separator pressure"],[12,"Separator level"],[14,"Liquid underflow"]]},
  {tag:"C-101", name:"Recycle compressor", sheet:"004", x:2.6,z:-5.6,y:2.8, fields:[
    [5,"Recycle flow"],[20,"Compressor work"],[-5,"Recirculation valve command"]]},
  {tag:"T-101", name:"Stripper", sheet:"005", x:9.7,z:.8,y:8.4, fields:[
    [18,"Stripper temperature"],[16,"Stripper pressure"],[15,"Stripper level"]]},
  {tag:"E-102", name:"Reboiler", sheet:"005", x:11.2,z:5.9,y:3.0, fields:[
    [19,"Steam flow"],[-9,"Steam valve command"]]},
  {tag:"TCV-102", name:"Reactor cooling-water valve", sheet:"001", x:-8.2,z:5.65,y:2.8, fields:[
    [-10,"Valve command"],[21,"Cooling-water outlet"]]},
];
const element = id => document.getElementById(id);
const viewport = element("canvas");
const tooltip = element("hover-faceplate");
const timeline = element("time");
const runSelect = element("run");
let run = "normal";
let frame = 0;
let pinned = equipment[0];
let hovered = null;
let pixel = [0,0];
const views = {
  site:{ eye:[14,19,28], target:[0,1.1,0], zoom:.94 },
  cooling:{ eye:[.7,15,26], target:[-9,1.8,3], zoom:1.65 },
  top:{ eye:[0,29,.12], target:[0,1,0], zoom:.94 },
};

function displayValue(value) {
  return Number(value).toLocaleString("en-US", {maximumFractionDigits:2, minimumFractionDigits:2});
}
function readings(target, item) {
  const row = telemetry.runs[run][frame];
  target.replaceChildren();
  for (const [key,label] of item.fields) {
    const reading = telemetry.channels[key];
    const term = document.createElement("dt");
    term.textContent = label;
    const value = document.createElement("dd");
    const number = document.createElement("strong");
    number.textContent = displayValue(row[reading.index]);
    const unit = document.createElement("span");
    unit.textContent = reading.unit;
    value.append(number, unit);
    target.append(term, value);
  }
}

function drawTrend(item) {
  const canvas = element("trend");
  const context = canvas.getContext("2d");
  const [key,label] = item.fields[0];
  const column = telemetry.channels[key];
  const values = telemetry.runs[run].map(row => row[column.index]);
  const comparison = Object.values(telemetry.runs).flatMap(rows => rows.map(row => row[column.index]));
  const extent = [Math.min(...comparison),Math.max(...comparison)];
  const padding = Math.max((extent[1]-extent[0])*.14,Math.abs((extent[0]+extent[1])/2)*.005,.03);
  const low = extent[0]-padding, high = extent[1]+padding;
  element("trend-name").textContent = label + " · 24 h";
  canvas.setAttribute("aria-label", label + " trend in " + column.unit + " over the recorded run");
  const w=canvas.width, h=canvas.height, left=2, right=w-4, bottom=h-18;
  const projectX = index => left + (right-left)*index/(values.length-1);
  const projectY = value => 7+(bottom-7)*(high-value)/(high-low);
  context.clearRect(0,0,w,h);
  context.strokeStyle="#c6d0d7";
  context.lineWidth=1;
  for(const y of [7,(7+bottom)/2,bottom]) {
    context.beginPath(); context.moveTo(left,y); context.lineTo(right,y); context.stroke();
  }
  if(run==="reactor-cooling-disturbance") {
    const onsetIndex=telemetry.runs[run].findIndex(row=>row[0]>=telemetry.onset);
    const x=projectX(onsetIndex);
    context.strokeStyle="#a56938";
    context.setLineDash([4,3]);
    context.beginPath(); context.moveTo(x,7); context.lineTo(x,bottom); context.stroke();
    context.setLineDash([]);
  }
  context.strokeStyle="#2d6287";
  context.lineWidth=1.6;
  context.beginPath();
  values.forEach((value,index) => {
    const x=projectX(index), y=projectY(value);
    if(index===0) context.moveTo(x,y);
    else context.lineTo(x,y);
  });
  context.stroke();
  context.fillStyle="#214d6b";
  context.beginPath(); context.arc(projectX(frame),projectY(values[frame]),3,0,Math.PI*2); context.fill();
  context.font="11px Segoe UI"; context.fillStyle="#536474";
  context.textAlign="left"; context.fillText("0 h",left,h-2);
  context.textAlign="right"; context.fillText("24 h",right,h-2);
}
function showPinned(item) {
  pinned = item;
  element("detail-tag").textContent = item.tag;
  element("detail-name").textContent = item.name;
  element("detail-drawing").href = directory + "drawings/TEP-PID-" + item.sheet + ".pdf";
  for (const entry of equipment) {
    for (const button of [entry.nav, entry.marker]) button?.setAttribute("aria-pressed", String(entry === item));
    entry.selection?.forEach(mesh => {
      mesh.material.emissive.setHex(entry === item ? 0x164966 : 0x000000);
      mesh.material.emissiveIntensity = entry === item ? .38 : 0;
    });
  }
  updateReplay();
}
function updateReplay() {
  const t = telemetry.runs[run][frame][0];
  element("clock").textContent = "h " + t.toFixed(2);
  timeline.setAttribute("aria-valuetext", t.toFixed(2) + " hours");
  const isDisturbed = run === "reactor-cooling-disturbance";
  const active = isDisturbed && t >= telemetry.onset;
  element("event").textContent = active ? "IDV(4) active" : isDisturbed ? "IDV(4) scheduled at h 8" : "Normal operation";
  element("event").classList.toggle("active", active);
  readings(element("detail-readings"), pinned);
  drawTrend(pinned);
  if (hovered) readings(element("hover-readings"), hovered);
}
function positionHover() {
  const width = viewport.clientWidth;
  const height = viewport.clientHeight;
  const x = Math.max(8, Math.min(pixel[0] + 14, width - tooltip.offsetWidth - 8));
  const y = Math.max(8, Math.min(pixel[1] + 13, height - tooltip.offsetHeight - 8));
  tooltip.style.transform = "translate(" + x + "px," + y + "px)";
}
function showHover(item, location) {
  pixel = location;
  const changed = item !== hovered;
  hovered = item;
  tooltip.hidden = !item;
  if (!item) return;
  if (changed) {
    element("hover-tag").textContent = item.tag;
    element("hover-name").textContent = item.name;
    readings(element("hover-readings"), item);
  }
  positionHover();
}

function labelButton(item, marker) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = marker ? "tag" : "equipment";
  if (marker) {
    button.textContent = item.tag;
    button.setAttribute("aria-label", item.tag + " " + item.name);
    button.addEventListener("pointerenter", e => {
      const box = viewport.getBoundingClientRect();
      showHover(item,[e.clientX-box.left,e.clientY-box.top]);
    });
    button.addEventListener("pointerleave", () => showHover(null,[0,0]));
  } else {
    const tag = document.createElement("span");
    tag.textContent = item.tag;
    button.append(tag, item.name);
  }
  button.addEventListener("click", () => showPinned(item));
  return button;
}
for (const item of equipment) {
  item.nav = labelButton(item,false);
  element("equipment").append(item.nav);
}
timeline.max = telemetry.runs[run].length - 1;
timeline.addEventListener("input", () => { frame = Number(timeline.value); updateReplay(); });
runSelect.addEventListener("change", () => { run = runSelect.value; updateReplay(); });
showPinned(pinned);

try {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd7dde1);
  const camera = new THREE.OrthographicCamera(-20,20,12,-12,.1,140);
  const renderer = new THREE.WebGLRenderer({antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.30;
  viewport.append(renderer.domElement);
  const controls = new OrbitControls(camera,renderer.domElement);
  controls.minZoom = .7;
  controls.maxZoom = 2.8;
  controls.maxPolarAngle = Math.PI / 2.12;
  controls.enableDamping = true;
  controls.dampingFactor = .13;

  const hemi = new THREE.HemisphereLight(0xf7fbff,0x596471,2.2);
  scene.add(hemi);
  const light = new THREE.DirectionalLight(0xfaf4ea,2.5);
  light.position.set(-14,24,13);
  light.castShadow = true;
  light.shadow.mapSize.set(2048,2048);
  Object.assign(light.shadow.camera,{left:-25,right:25,top:20,bottom:-20,near:.1,far:70});
  light.shadow.normalBias = .045;
  scene.add(light);

  const material = (color, roughness=.68, metalness=.16) =>
    new THREE.MeshStandardMaterial({color,roughness,metalness});
  const shell = material(0xa7afb6,.42,.32);
  const finish = material(0x425364,.64,.24);
  const slab = material(0xb9c2c8,.93,.02);
  const padMat = material(0x949fa8,.93,.02);
  const rail = material(0x667786,.79,.12);
  const process = material(0x9c7b56);
  const recycle = material(0x786f8e);
  const water = material(0x398494);
  const steam = material(0x986954);
  const highlightPipe = material(0x126c92,.42,.30);
  const meshes = [];
  const waterMeshes = [];

  const vec = point => new THREE.Vector3(...point);
  const mesh = (geometry, surface, position, parent=scene) => {
    const object = new THREE.Mesh(geometry,surface);
    object.position.set(...position);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  };
  const box = (x,y,z,dimensions,surface,parent=scene) =>
    mesh(new THREE.BoxGeometry(...dimensions),surface,[x,y,z],parent);
  const cylinder = (x,y,z,r,h,surface,parent=scene) =>
    mesh(new THREE.CylinderGeometry(r,r,h,24),surface,[x,y,z],parent);
  function between(a,b,r,surface,parent=scene) {
    const delta = vec(b).sub(vec(a));
    const center = vec(a).lerp(vec(b),.5);
    const object = mesh(new THREE.CylinderGeometry(r,r,delta.length(),12),surface,center.toArray(),parent);
    object.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
    return object;
  }
  function route(points,surface,r=.095) {
    // Draft centerlines must follow one axis per leg. Radius is illustrative.
    for (let i=1;i<points.length;i++) {
      const axes=points[i].filter((value,axis)=>Math.abs(value-points[i-1][axis])>1e-6).length;
      if(axes!==1) throw new Error("Non-orthogonal pipe at " + points[i].join(", "));
    }
    const path=new THREE.CurvePath();
    const vectors=points.map(vec);
    let last=vectors[0];
    for(let i=1;i<vectors.length-1;i++) {
      const corner=vectors[i];
      const incoming=last.clone().sub(corner);
      const outgoing=vectors[i+1].clone().sub(corner);
      if(Math.abs(incoming.clone().normalize().dot(outgoing.clone().normalize()))>.99) continue;
      const radius=Math.min(r*2.35,incoming.length()*.32,outgoing.length()*.32);
      const start=corner.clone().add(incoming.setLength(radius));
      const end=corner.clone().add(outgoing.setLength(radius));
      path.add(new THREE.LineCurve3(last,start));
      path.add(new THREE.QuadraticBezierCurve3(start,corner,end));
      last=end;
    }
    path.add(new THREE.LineCurve3(last,vectors.at(-1)));
    const pieces=Math.min(200,Math.max(16,Math.ceil(path.getLength()*6)));
    const pipe=mesh(new THREE.TubeGeometry(path,pieces,r,12,false),surface,[0,0,0]);
    if(surface===water) waterMeshes.push(pipe);
  }
  function dome(x,y,z,r,down,surface,parent) {
    const cap = mesh(new THREE.SphereGeometry(r,24,12,0,Math.PI*2,0,Math.PI/2),surface,[x,y,z],parent);
    cap.scale.y = .46;
    if (down) cap.rotation.x = Math.PI;
  }
  function support(x,z,dx,dz,top,group) {
    box(x,.23,z,[dx+.4,.46,dz+.4],padMat,group);
    for (const [a,b] of [[-.36,-.34],[-.36,.34],[.36,-.34],[.36,.34]]) {
      box(x+a*dx,top/2+.1,z+b*dz,[.14,top,.14],finish,group);
    }
  }
  function platform(x,z,w,d,y,group) {
    box(x,y,z,[w,.12,d],finish,group);
    const edge=z+d/2;
    for (const xx of [x-w/2,x,x+w/2]) between([xx,y,edge],[xx,y+.72,edge],.035,rail,group);
    between([x-w/2,y+.72,edge],[x+w/2,y+.72,edge],.035,rail,group);
  }
  function ladder(x,z,h,group) {
    for (const dx of [-.18,.18]) between([x+dx,.42,z],[x+dx,h,z],.028,rail,group);
    for (let y=.62;y<h;y+=.29) between([x-.18,y,z],[x+.18,y,z],.025,rail,group);
  }
  function vertical(item,r,bottom,top,platformY) {
    const group = new THREE.Group();
    scene.add(group);
    const own = shell.clone();
    const {x,z} = item;
    support(x,z,r*1.7,r*1.7,bottom-.25,group);
    const body = cylinder(x,(bottom+top)/2,z,r,top-bottom,own,group);
    dome(x,top,z,r,false,own,group); dome(x,bottom,z,r,true,own,group);
    for (const height of [bottom+.06,top-.07]) cylinder(x,height,z,r*1.024,.10,finish,group);
    platform(x,z+.85,r*2.6,1.25,platformY,group);
    ladder(x-r*.84,z+1.49,platformY+.55,group);
    return {group,body};
  }
  function horizontal(item,length,r) {
    const {x,z} = item;
    const group = new THREE.Group();
    scene.add(group);
    support(x,z,length*.93,r*1.8,1.18,group);
    const own = shell.clone();
    const centerY = 1.22+r;
    const body = cylinder(x,centerY,z,r,length,own,group);
    body.rotation.z = Math.PI/2;
    for (const direction of [-1,1]) {
      const xx = x+direction*length/2;
      const cover = cylinder(xx,centerY,z,r*1.075,.16,finish,group);
      cover.rotation.z = Math.PI/2;
      for (let angle=0;angle<Math.PI*2;angle+=Math.PI/4) {
        mesh(new THREE.SphereGeometry(.047,6,4),rail,
             [xx+direction*.095,centerY+Math.cos(angle)*r*.86,z+Math.sin(angle)*r*.86],group);
      }
    }
    return {group,body};
  }

  box(0,-.96,0,[250,.14,250],material(0xd7dde1,.98,0));
  box(0,-.36,0,[33.5,.66,17.2],slab);
  box(0,-.025,0,[33.5,.055,17.2],slab);
  const grid = new THREE.GridHelper(32.9,22,0x99a7af,0xaab5be);
  grid.position.y = .009;
  grid.position.z = -.05;
  grid.scale.z = .51;
  grid.material.transparent = true;
  grid.material.opacity = .28;
  scene.add(grid);
  const reactor = vertical(equipment[0],1.28,1.47,5.82,4.45);
  const condenser = horizontal(equipment[1],3.36,.79);
  const separator = vertical(equipment[2],1.17,1.35,4.98,3.91);
  const stripper = vertical(equipment[4],.87,1.28,7.65,5.17);
  platform(9.7,1.52,2.5,1.05,3.35,stripper.group);
  const reboiler = horizontal(equipment[5],2.87,.65);

  const compGroup = new THREE.Group();
  scene.add(compGroup);
  box(2.6,.37,-5.6,[4.1,.64,2.2],padMat,compGroup);
  const compressor = cylinder(2.45,1.33,-5.6,.71,1.54,finish.clone(),compGroup);
  compressor.rotation.z = Math.PI/2;
  const motor = cylinder(3.59,1.33,-5.6,.53,1.26,shell,compGroup);
  motor.rotation.z = Math.PI/2;
  for(let x=3.15;x<4.16;x+=.17) {
    const rib = cylinder(x,1.33,-5.6,.55,.05,rail,compGroup);
    rib.rotation.z = Math.PI/2;
  }

  const valveGroup = new THREE.Group();
  scene.add(valveGroup);
  const valve = cylinder(-8.2,1.02,5.65,.26,.7,water.clone(),valveGroup);
  valve.rotation.z = Math.PI/2;
  between([-8.2,1.06,5.65],[-8.2,1.65,5.65],.07,finish,valveGroup);
  cylinder(-8.2,1.68,5.65,.34,.27,rail,valveGroup);

  const models = [reactor,condenser,separator,{group:compGroup,body:compressor},stripper,reboiler,{group:valveGroup,body:valve}];
  for (let i=0;i<equipment.length;i++) {
    const item=equipment[i];
    item.selection=[models[i].body];
    models[i].group.traverse(object => { if (object.isMesh) { object.userData.item=item; meshes.push(object); } });
    item.marker=labelButton(item,true);
    element("markers").append(item.marker);
  }


  const ports = {
    reactorFeed:[-12.78,2.30,.4], reactorEffluent:[-10.22,5.25,.4],
    condenserIn:[-7.26,2.01,-.3], condenserOut:[-3.74,2.01,-.3],
    separatorIn:[-.77,3.40,.4], separatorGas:[.4,5.52,.4], separatorLiquid:[.4,.81,.4],
    compressorIn:[1.68,1.33,-5.6], compressorOut:[2.45,2.04,-5.6],
    stripperLiquid:[8.83,3.60,.8], stripperMixed:[10.57,2.35,.8],
    stripperGas:[9.7,8.05,.8], stripperBottom:[9.7,.88,.8], stripperReboil:[10.57,3.10,.8],
    reboilerIn:[9.685,1.87,5.9], reboilerOut:[12.715,1.87,5.9],
    steamIn:[11.7,1.87,6.55], condensateOut:[10.9,1.22,5.9],
    reactorWaterIn:[-12.05,3.0,1.56], reactorWaterOut:[-10.9,2.4,1.53],
    condenserWaterIn:[-6.1,1.22,-.3], condenserWaterOut:[-4.8,1.22,-.3],
    coolingValveIn:[-8.55,1.02,5.65], coolingValveOut:[-7.85,1.02,5.65],
  };
  const mixing = [-14.2,2.3,-1.5];
  const suctionTee = [.4,1.33,-4.3];
  const purgeTee = [.4,1.33,-2.85];
  const bypassTee = [5.4,2.55,-5.6];
  const bottomsTee = [9.7,.65,3.4];
  const cwsReactor = [-12.05,.83,6.82];
  const cwsCondenser = [-6.1,.83,6.82];
  const cwrReactor = [-7.15,.58,7.49];
  const cwrCondenser = [-4.8,.58,7.49];

  for (const y of [.84,1.25,1.66]) route([[-16.55,y,-1.5],[-14.2,y,-1.5]],process);
  route([[-14.2,.84,-1.5],mixing,[-14.2,2.3,.4],ports.reactorFeed],process);
  route([ports.reactorEffluent,[-8.3,5.25,.4],[-8.3,2.01,.4],[-8.3,2.01,-.3],ports.condenserIn],process,.123);
  route([ports.condenserOut,[-2.35,2.01,-.3],[-2.35,3.4,-.3],[-2.35,3.4,.4],ports.separatorIn],process,.123);
  route([ports.separatorGas,[.4,5.7,.4],[.4,5.7,-2.85],purgeTee,suctionTee,[.4,1.33,-5.6],ports.compressorIn],recycle);
  route([ports.compressorOut,[2.45,2.55,-5.6],bypassTee,[5.4,2.55,-6.9],[-14.2,2.55,-6.9],[-14.2,2.55,-1.5],mixing],recycle);
  route([bypassTee,[5.4,2.55,-4.3],[.4,2.55,-4.3],suctionTee],recycle,.076);
  route([purgeTee,[-4.2,1.33,-2.85],[-4.2,1.33,-8.45]],recycle,.082);
  route([ports.separatorLiquid,[.4,.64,.4],[.4,.64,2.6],[7.4,.64,2.6],[7.4,3.6,2.6],[7.4,3.6,.8],ports.stripperLiquid],process,.117);
  route([ports.stripperGas,[9.7,8.35,.8],[9.7,8.35,-3.25],[6.4,8.35,-3.25],[6.4,4.6,-3.25],[-14.2,4.6,-3.25],[-14.2,4.6,-1.5],mixing],recycle);
  route([[16.55,1.1,-1.55],[13.7,1.1,-1.55],[13.7,2.35,-1.55],[13.7,2.35,.8],ports.stripperMixed],process);
  route([ports.stripperBottom,[9.7,.65,.8],bottomsTee,[16.55,.65,3.4]],process);
  route([bottomsTee,[8.6,.65,3.4],[8.6,.65,5.9],[8.6,1.87,5.9],ports.reboilerIn],process);
  route([ports.reboilerOut,[13.5,1.87,5.9],[13.5,3.1,5.9],[13.5,3.1,.8],ports.stripperReboil],process);
  route([[16.4,1.1,6.85],[11.7,1.1,6.85],[11.7,1.87,6.85],ports.steamIn],steam);
  route([ports.condensateOut,[10.9,.68,5.9],[10.9,.68,7.6],[16.4,.68,7.6]],steam,.078);
  route([[-16.55,.83,6.82],cwsReactor,cwsCondenser],water,.115);
  route([cwsReactor,[-12.05,.83,2.15],[-12.05,3,2.15],ports.reactorWaterIn],water,.115);
  route([ports.reactorWaterOut,[-10.9,2.4,2.8],[-10.9,1.02,2.8],[-10.9,1.02,5.65],ports.coolingValveIn],water,.115);
  route([ports.coolingValveOut,[-7.15,1.02,5.65],[-7.15,.58,5.65],cwrReactor],water,.115);
  route([cwsCondenser,[-6.1,.83,-.3],ports.condenserWaterIn],water,.081);
  route([ports.condenserWaterOut,[-4.8,.58,-.3],cwrCondenser],water,.081);
  route([cwrCondenser,cwrReactor,[-16.55,.58,7.49]],water,.115);

  for (const [name,axis] of Object.entries({
    reactorFeed:"x",reactorEffluent:"x",condenserIn:"x",condenserOut:"x",
    separatorIn:"x",separatorGas:"y",separatorLiquid:"y",compressorIn:"x",compressorOut:"y",
    stripperLiquid:"x",stripperMixed:"x",stripperGas:"y",stripperBottom:"y",stripperReboil:"x",
    reboilerIn:"x",reboilerOut:"x",steamIn:"z",condensateOut:"y",
    reactorWaterIn:"z",reactorWaterOut:"z",condenserWaterIn:"y",condenserWaterOut:"y",
  })) {
    const collar=mesh(new THREE.CylinderGeometry(.2,.2,.14,16),finish,ports[name]);
    if(axis==="x") collar.rotation.z=Math.PI/2;
    if(axis==="z") collar.rotation.x=Math.PI/2;
  }
  for (const x of [-8.4,-2.4,4.3]) {
    for (const z of [-3.65,-2.75]) box(x,2.28,z,[.13,4.56,.13],rail);
    box(x,4.46,-3.2,[.15,.14,1.35],finish);
  }

  const ray = new THREE.Raycaster();
  function hit(event) {
    const bounds = renderer.domElement.getBoundingClientRect();
    const x=event.clientX-bounds.left,y=event.clientY-bounds.top;
    ray.setFromCamera(new THREE.Vector2(2*x/bounds.width-1,1-2*y/bounds.height),camera);
    return [ray.intersectObjects(meshes)[0]?.object.userData.item,[x,y]];
  }
  let down;
  renderer.domElement.addEventListener("pointerdown", e => { down=[e.clientX,e.clientY]; showHover(null,[0,0]); });
  renderer.domElement.addEventListener("pointermove", e => {
    if (e.buttons) return;
    const [item,location]=hit(e);
    showHover(item,location);
  });
  renderer.domElement.addEventListener("pointerleave", () => showHover(null,[0,0]));
  renderer.domElement.addEventListener("pointerup", e => {
    if (down && Math.hypot(e.clientX-down[0],e.clientY-down[1])<5) {
      const [item]=hit(e);
      if(item) showPinned(item);
    }
  });

  function view(kind) {
    const {eye,target,zoom}=views[kind];
    const inside = kind === "cooling";
    camera.position.set(...eye);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
    controls.target.set(...target);
    controls.update();
    for (const piece of waterMeshes) piece.material = inside ? highlightPipe : water;
    element("cooling").setAttribute("aria-pressed",String(inside));
    if(inside) showPinned(equipment[6]);
  }
  element("cooling").addEventListener("click", () =>
    view(element("cooling").getAttribute("aria-pressed")==="true"?"site":"cooling"));
  element("top").addEventListener("click", () => view("top"));
  element("reset").addEventListener("click", () => { view("site"); showPinned(equipment[0]); });
  function resize() {
    const w=viewport.clientWidth,h=viewport.clientHeight;
    const span = w/h < 1.25 ? 37.5/(w/h) : 23.6;
    camera.left=-span*w/h/2; camera.right=-camera.left;
    camera.bottom=-span/2; camera.top=span/2;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
  }
  new ResizeObserver(resize).observe(viewport);
  resize();
  view("site");
  showPinned(pinned);
  renderer.setAnimationLoop(() => {
    controls.update();
    renderer.render(scene,camera);
    for (const item of equipment) {
      const p=new THREE.Vector3(item.x,item.y,item.z).project(camera);
      item.marker.hidden = p.x < -.96 || p.x > .96 || p.y < -.86 || p.y > .84;
      item.marker.style.left = (p.x/2+.5)*viewport.clientWidth+"px";
      item.marker.style.top = (.5-p.y/2)*viewport.clientHeight+"px";
    }
  });
  document.body.dataset.ready = "true";
} catch (error) {
  element("fallback").hidden = false;
  console.error(error);
}
