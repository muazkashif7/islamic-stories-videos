// MODERN DOWNTOWN: glass towers, shops, planters, cars, crosswalk
const asphalt=new THREE.MeshStandardMaterial({map:noiseT('#3e4247','0,0,0',[3,60]),roughness:0.9});
baseStreet(0xb8b8b2,asphalt,new THREE.MeshStandardMaterial({map:tileTex('#c9c9c4','#a5a5a0',[1,40],3),roughness:0.9}),0x8d8d88,0xf2d24b);
for(let i=0;i<8;i++)box(0.9,0.24,4,M(0xf5f5f5),-3.6+i*1.03,-0.06,-14,town);
const towerC=[['#2a6f97','#a9d6e5'],['#4a4e69','#c9ada7'],['#22577a','#80ed99'],['#9c6644','#f4e1c1'],['#3d405b','#f2cc8f'],['#335c67','#e09f3e']];
const towerT=towerC.map(([f,w])=>tex((g,W,H)=>{g.fillStyle=f;g.fillRect(0,0,W,H);for(let y=0;y<8;y++)for(let x=0;x<4;x++){g.fillStyle=Math.random()<0.25?'#fff6c8':w;g.fillRect(x*64+8,y*32+6,48,20)}},256,256,[2,6]));
const signC=[0xe63946,0x2a9d8f,0xf4a261,0x8338ec,0x3a86ff,0xff006e];
function tower(x,z,s,i){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);face2road(g,s);const h=16+(i*7%5)*7,w=9,d=9;
 const t=towerT[i%towerT.length];const tm=new THREE.MeshStandardMaterial({map:t,roughness:0.35,metalness:0.2});t.repeat.set(2,Math.round(h/4));box(w,h,d,tm,0,h/2+4,0,g);
 box(w,4,d,M(0xe7e5df),0,2,0,g);box(w-1,2.6,0.15,M(0x9fd3e6,{roughness:0.05,emissive:0x16313b,emissiveIntensity:0.4}),0,1.6,d/2+0.05,g);
 box(w-0.6,0.9,0.3,M(signC[i%6],{emissive:signC[i%6],emissiveIntensity:0.5}),0,3.4,d/2+0.2,g);box(w-0.6,0.12,1.6,M(0x333333),0,2.9,d/2+0.8,g);
 box(w+0.4,0.6,d+0.4,M(0x555555),0,h+4.3,0,g)}
for(let i=0;i<20;i++)for(const s of[-1,1])tower(s*14,-110+i*10.5+(s>0?4:0),s,i*2+(s>0));
for(let i=0;i<16;i++)for(const s of[-1,1]){const z=-100+i*13+(s>0?6:0);box(2,0.7,2,M(0x6d6d6d),s*7.9,0.6,z,town);tree(s*7.9,z,town,0.75).position.y=0.9}
const carC=[0xd62828,0x1d3557,0xf1faee,0x2a9d8f,0xfcbf49,0x6c757d];const cars=[];
function car(x,z,c){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);box(2,1,4.2,M(c,{roughness:0.3,metalness:0.4}),0,0.8,0,g);box(1.8,0.8,2.2,M(c,{roughness:0.3,metalness:0.4}),0,1.7,-0.2,g);box(1.82,0.6,2,M(0x9fd3e6,{roughness:0.05}),0,1.75,-0.2,g);
 for(const [a,b] of[[-1,1.3],[1,1.3],[-1,-1.3],[1,-1.3]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.45,0.35,14),M(0x111111));w.rotation.z=Math.PI/2;w.position.set(a,0.45,b);g.add(w)}cars.push(g);return g}
for(let i=0;i<10;i++)car(i%2?3.2:-3.2,-70+i*14+(i%2)*5,carC[i%6]);
for(let i=0;i<10;i++)for(const s of[-1,1]){const lp=new THREE.Group();town.add(lp);lp.position.set(s*4.9,0,-90+i*20);box(0.25,6,0.25,M(0x263238,{metalness:0.4}),0,3,0,lp);box(1.4,0.2,0.3,M(0x263238),-s*0.6,6,0,lp);box(0.6,0.3,0.6,M(0xfff3c4,{emissive:0xffd27a,emissiveIntensity:0.6}),-s*1.2,5.8,0,lp)}
const mq=new THREE.Group();town.add(mq);mq.position.set(0,0,-130);box(24,12,14,M(0xf4f4f0),0,6,0,mq);const dm=new THREE.Mesh(new THREE.SphereGeometry(7,32,16,0,Math.PI*2,0,Math.PI/2),M(0x1b998b,{roughness:0.35,metalness:0.3}));dm.position.y=12;mq.add(dm);box(2.4,34,2.4,M(0xf4f4f0),14,17,2,mq);
makeClouds(8,70);
const THEME={top:0x4a90e2,hor:0xffd9b8,fog:0xe6e2dc,sun:0xffe6c8};
