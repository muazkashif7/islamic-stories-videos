// NIGHT MARKET: lantern strings, food stalls, glowing windows
baseStreet(0x2b2a33,new THREE.MeshStandardMaterial({map:noiseT('#2f3138','0,0,0',[3,60]),roughness:0.6}),new THREE.MeshStandardMaterial({map:tileTex('#5a5560','#3e3a44',[1,50],3),roughness:0.8}),0x6d6875,null);
const nc=[0xb5838d,0x6d6875,0xe5989b,0x355070,0x6d597a];
function nightBldg(x,z,s,i){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);face2road(g,s);const w=7.6,d=8,h=7+(i%3)*2;
 box(w,h,d,M(nc[i%5]),0,h/2,0,g);for(let fl=0;fl<2;fl++)for(const wx of[-2.4,0,2.4]){if(Math.sin(i*7+fl*3+wx)>-0.3)box(1.2,1.4,0.12,M(0xffd27a,{emissive:0xffa94d,emissiveIntensity:1.2}),wx,3.2+fl*2.6,d/2+0.04,g)}
 const stall=new THREE.Group();g.add(stall);stall.position.set(0,0,d/2+2.4);box(3.6,1.1,1.4,M(0x8d5524),0,0.55,0,stall);const aw=box(4,0.12,1.9,M([0xe63946,0x2a9d8f,0xf4a261][i%3]),0,2.7,0,stall);aw.rotation.x=-0.15;
 for(const sx of[-1.7,1.7])box(0.1,2.6,0.1,M(0x333333),sx,1.3,0.7,stall);for(let k=0;k<4;k++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.2,8,6),M([0xffb703,0xfb8500,0x8ecae6,0xe76f51][k]));f.position.set(-1.2+k*0.8,1.25,0);stall.add(f)}
 box(0.4,0.5,0.4,M(0xfff3b0,{emissive:0xffd166,emissiveIntensity:1.5}),0,2.3,0.6,stall)}
for(let i=0;i<24;i++)for(const s of[-1,1])nightBldg(s*13,-110+i*8.4+(s>0?4:0),s,i*2+(s>0));
for(let zi=-40;zi<=24;zi+=8){for(let i=0;i<22;i++){const x=-9+i*18/21;const b=new THREE.Mesh(new THREE.SphereGeometry(0.17,8,6),M([0xffd166,0xff6b6b,0x4cc9f0,0xb5e48c][i%4],{emissive:[0xffd166,0xff6b6b,0x4cc9f0,0xb5e48c][i%4],emissiveIntensity:1.6}));b.position.set(x,7.4-1.2*Math.sin(Math.PI*i/21),zi);town.add(b)}}
const mq=new THREE.Group();town.add(mq);mq.position.set(0,0,-124);box(20,10,12,M(0xd8d0e8,{emissive:0x3a2e5c,emissiveIntensity:0.4}),0,5,0,mq);const dm=new THREE.Mesh(new THREE.SphereGeometry(6,28,14,0,Math.PI*2,0,Math.PI/2),M(0x80ed99,{emissive:0x2d6a4f,emissiveIntensity:0.6}));dm.position.y=10;mq.add(dm);
const moon=new THREE.Mesh(new THREE.SphereGeometry(6,24,12),new THREE.MeshBasicMaterial({color:0xfff6d5}));moon.position.set(-40,70,-200);S.add(moon);
const stars=[];for(let i=0;i<120;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.4,4,3),new THREE.MeshBasicMaterial({color:0xffffff}));const a=Math.random()*Math.PI*2,e=0.25+Math.random()*0.6;s.position.set(Math.cos(a)*250*Math.cos(e),250*Math.sin(e),Math.sin(a)*250*Math.cos(e)-60);S.add(s);stars.push(s)}
const THEME={top:0x0b1a3a,hor:0x3d2c6b,fog:0x231a3d,sun:0x9fb4ff,sunI:0.9,hemiI:0.9};
