// TROPICAL PASTEL BEACH TOWN
baseStreet(0xf1e3c2,new THREE.MeshStandardMaterial({map:noiseT('#c9b48f','90,70,40',[3,60]),roughness:1}),new THREE.MeshStandardMaterial({map:tileTex('#fdf6e3','#e0cfa9',[1,50],3),roughness:0.8}),0x4ecdc4,null);
const pastel=[0xffb5a7,0xa8dadc,0xffe066,0xb8f2e6,0xcdb4db,0xffc8dd,0x90e0ef];
function beachHouse(x,z,s,i){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);face2road(g,s);const h=5.5+(i%2)*2.6,w=7.4,d=7.5;const c=M(pastel[i%pastel.length]);
 box(w,h,d,c,0,h/2,0,g);box(w+1.2,0.35,d+1,M(0xffffff),0,h+0.18,0,g);
 box(1.7,2.9,0.2,M(0xffffff),0,1.45,d/2+0.03,g);for(const wx of[-2.5,2.5]){box(1.5,1.5,0.14,M(0x2b2d42),wx,h-2.1,d/2+0.03,g);box(0.45,1.6,0.16,M(0xffffff),wx-0.95,h-2.1,d/2+0.06,g);box(0.45,1.6,0.16,M(0xffffff),wx+0.95,h-2.1,d/2+0.06,g)}
 box(w,0.15,1.8,M(0xffffff),0,h-0.6,d/2+0.9,g);for(let k=-3;k<=3;k++)box(0.1,0.8,0.1,M(0xffffff),k*1.1,h-0.1,d/2+1.75,g)}
for(let i=0;i<24;i++)for(const s of[-1,1])beachHouse(s*13,-110+i*8.2+(s>0?4:0),s,i*2+(s>0));
for(let i=0;i<20;i++)for(const s of[-1,1])palm(s*9.6,-100+i*11+(s>0?5:0),town,7+(i%3));
const sea=new THREE.Mesh(new THREE.PlaneGeometry(600,240),M(0x00b4d8,{roughness:0.12,metalness:0.2}));sea.rotation.x=-Math.PI/2;sea.position.set(0,0.03,-230);town.add(sea);
box(300,0.25,10,M(0xf6e7b4),0,0,-112,town);
const mq=new THREE.Group();town.add(mq);mq.position.set(16,0,-104);box(12,8,9,M(0xffffff),0,4,0,mq);const dm=new THREE.Mesh(new THREE.SphereGeometry(4.2,24,12,0,Math.PI*2,0,Math.PI/2),M(0x06d6a0));dm.position.y=8;mq.add(dm);box(1.8,18,1.8,M(0xffffff),-7,9,0,mq);
for(const z of[-24,-6,12]){for(let i=0;i<16;i++){const x=-8+i*1.07;const f=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.8,3),M([0xff6b6b,0xffd93d,0x6bcb77,0x4d96ff][i%4],{side:THREE.DoubleSide}));f.rotation.x=Math.PI;f.position.set(x,7-0.7*Math.sin(Math.PI*i/15),z);town.add(f)}}
makeClouds(6,60);
const THEME={top:0x1e90ff,hor:0xbff0ff,fog:0xd8f4ff,sun:0xfff4dc};
