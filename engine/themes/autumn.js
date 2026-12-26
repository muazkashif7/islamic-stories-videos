// AUTUMN VILLAGE: cottages, orange trees, leaves
baseStreet(0x8a9a5b,new THREE.MeshStandardMaterial({map:noiseT('#6b6157','40,30,20',[3,60]),roughness:1}),new THREE.MeshStandardMaterial({map:tileTex('#c9b79c','#a8957a',[1,50],3),roughness:0.9}),0x8c7b62,0xf2e8cf);
const cot=[0xf2e8cf,0xe9d8a6,0xd4a373,0xccd5ae,0xfefae0];const roofC=[0x6f1d1b,0x432818,0x99582a,0x5e503f];
function cottage(x,z,s,i){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);face2road(g,s);const w=7.6,d=7.5,h=5+(i%2)*1.6;
 box(w,h,d,M(cot[i%5]),0,h/2,0,g);const r=new THREE.Mesh(new THREE.CylinderGeometry(0.01,6.3,3.2,4,1),M(roofC[i%4]));r.rotation.y=Math.PI/4;r.position.y=h+1.6;r.castShadow=true;g.add(r);
 box(1.6,2.6,0.2,M([0x2d6a4f,0x9d0208,0x1d3557][i%3]),0,1.3,d/2+0.03,g);for(const wx of[-2.4,2.4]){box(1.4,1.3,0.12,M(0x8fb3c4),wx,h-2,d/2+0.04,g);box(1.6,0.3,0.4,M(0x6a4c2e),wx,h-2.8,d/2+0.2,g);for(let k=0;k<3;k++){const fl=new THREE.Mesh(new THREE.SphereGeometry(0.18,6,4),M([0xe76f51,0xf4a261,0xe9c46a][k]));fl.position.set(wx-0.5+k*0.5,h-2.55,d/2+0.25);g.add(fl)}}
 for(let fx=-4.5;fx<=4.5;fx+=0.9)box(0.16,0.9,0.16,M(0x7f5539),fx,0.45,d/2+3.6,g)}
for(let i=0;i<24;i++)for(const s of[-1,1])cottage(s*13,-110+i*8.4+(s>0?4:0),s,i*2+(s>0));
function fallTree(x,z){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);box(0.6,3,0.6,M(0x5d4037),0,1.5,0,g);for(const [a,b,c,r] of[[0,3.8,0,1.9],[0.9,3.3,0.4,1.3],[-0.8,3.4,-0.3,1.4],[0.2,4.8,0.1,1.2]]){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,0),M([0xe85d04,0xf48c06,0xdc2f02,0xffba08][Math.floor(rnd()*4)],{flatShading:true}));m.position.set(a,b,c);m.castShadow=true;g.add(m)}}
for(let i=0;i<20;i++)for(const s of[-1,1])fallTree(s*9.6,-100+i*11+(s>0?5:0));
for(let i=0;i<300;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.2),M([0xe85d04,0xf48c06,0xdc2f02,0xffba08][i%4],{side:THREE.DoubleSide}));l.rotation.set(-Math.PI/2,0,rnd()*6);l.position.set((rnd()-0.5)*20,0.27,-60+rnd()*120);town.add(l)}
const mq=new THREE.Group();town.add(mq);mq.position.set(0,0,-124);box(20,10,12,M(0xefe6d2),0,5,0,mq);const dm=new THREE.Mesh(new THREE.SphereGeometry(6,28,14,0,Math.PI*2,0,Math.PI/2),M(0x386641));dm.position.y=10;mq.add(dm);box(2.2,24,2.2,M(0xefe6d2),12,12,2,mq);
const leaves=[];for(let i=0;i<120;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(0.28,0.2),new THREE.MeshBasicMaterial({color:[0xe85d04,0xf48c06,0xffba08][i%3],side:THREE.DoubleSide}));l.userData.o=[Math.random(),Math.random(),Math.random()];S.add(l);leaves.push(l)}
function FX(t){const cp=cam.position;leaves.forEach(l=>{const o=l.userData.o;l.position.set(cp.x+(o[0]-0.5)*18+Math.sin(t*1.3+o[2]*9)*1.2,((o[1]*10-t*1.1)%10+10)%10,cp.z-2-o[2]*16);l.rotation.set(t*2+o[0]*9,t*1.5+o[1]*9,0)})}
makeClouds(7,55);
const THEME={top:0x5aa9e6,hor:0xffd6a5,fog:0xf3e1c7,sun:0xffd7a0};
