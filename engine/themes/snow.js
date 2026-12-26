// SNOWY MOUNTAIN VILLAGE
baseStreet(0xf4f8fb,new THREE.MeshStandardMaterial({map:noiseT('#7d838a','255,255,255',[3,60]),roughness:0.8}),new THREE.MeshStandardMaterial({map:noiseT('#e9eef2','150,160,170',[1,50]),roughness:0.9}),0xcfd8df,null);
const woodC=[0x8b5a2b,0x6f4518,0xa47148,0x5c3d2e];
function chalet(x,z,s,i){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);face2road(g,s);const w=7.6,d=7.5,h=5.4+(i%2)*1.4;
 box(w,h,d,M(woodC[i%4]),0,h/2,0,g);for(let k=0;k<6;k++)box(w+0.05,0.08,d+0.05,M(0x4a2f1b),0,0.6+k*0.9,0,g);
 const r=new THREE.Mesh(new THREE.CylinderGeometry(0.01,6.4,3.4,4,1),M(0xffffff));r.rotation.y=Math.PI/4;r.position.y=h+1.7;r.castShadow=true;g.add(r);
 box(1.6,2.7,0.2,M(0x9d0208),0,1.35,d/2+0.03,g);for(const wx of[-2.4,2.4]){box(1.4,1.3,0.12,M(0xffe8a3,{emissive:0xffb347,emissiveIntensity:0.7}),wx,h-2,d/2+0.04,g);box(1.6,0.15,0.3,M(0xffffff),wx,h-2.75,d/2+0.12,g)}
 box(1,1.4,1,M(0x555555),2.4,h+2.3,-1,g);box(w,0.25,1.3,M(0xffffff),0,0.12,d/2+0.7,g)}
for(let i=0;i<24;i++)for(const s of[-1,1])chalet(s*13,-110+i*8.4+(s>0?4:0),s,i*2+(s>0));
function pine(x,z,sc=1){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);g.scale.setScalar(sc);box(0.5,1.2,0.5,M(0x5d4037),0,0.6,0,g);for(let k=0;k<3;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(1.9-k*0.5,2.2,8),M(0x1b4332,{flatShading:true}));c.position.y=1.8+k*1.2;c.castShadow=true;g.add(c);const sn=new THREE.Mesh(new THREE.ConeGeometry(1.0-k*0.25,0.8,8),M(0xffffff));sn.position.y=2.6+k*1.2;g.add(sn)}}
for(let i=0;i<20;i++)for(const s of[-1,1])pine(s*9.6,-100+i*11+(s>0?5:0),0.9);
for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(40+(i%3)*12,60+(i%4)*14,6),M(0xdfe7ee,{flatShading:true}));m.position.set(-150+i*24,0,-200-(i%3)*30);town.add(m)}
const mq=new THREE.Group();town.add(mq);mq.position.set(0,0,-124);box(20,10,12,M(0xe9e2d0),0,5,0,mq);const dm=new THREE.Mesh(new THREE.SphereGeometry(6,28,14,0,Math.PI*2,0,Math.PI/2),M(0xb87333,{metalness:0.6,roughness:0.35}));dm.position.y=10;mq.add(dm);box(2.2,24,2.2,M(0xe9e2d0),12,12,2,mq);
const flakes=[];for(let i=0;i<450;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.06,5,4),new THREE.MeshBasicMaterial({color:0xffffff}));f.userData.o=[Math.random(),Math.random(),Math.random()];S.add(f);flakes.push(f)}
function FX(t){const cp=cam.position;flakes.forEach(f=>{const o=f.userData.o;f.position.set(cp.x+(o[0]-0.5)*22+Math.sin(t+o[2]*9)*0.4,((o[1]*14-t*2.2)%14+14)%14,cp.z-2-o[2]*18)})}
makeClouds(5,55);
const THEME={top:0x7fb3e0,hor:0xeef6ff,fog:0xe8f0f7,sun:0xfff8f0};
