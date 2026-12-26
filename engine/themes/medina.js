// OLD MEDINA: sandstone, arches, lanterns, awnings, palms, golden dome
baseStreet(0xd8b98a,new THREE.MeshStandardMaterial({map:stoneTex('#b89b72','#c4a77c',[3,60],28),roughness:1}),new THREE.MeshStandardMaterial({map:tileTex('#c8794f','#a85e3a',[1,60]),roughness:0.9}),0xb5845a,null);
const sandC=[0xe2c18f,0xd9a86c,0xf0dcb4,0xc9935e,0xe8cfa0,0xd4b483];
const awnT=[['#c62828','#fff'],['#2e7d32','#fff'],['#1565c0','#fff'],['#f9a825','#fff']].map(([a,b])=>tex((g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?a:b;g.fillRect(i*32,0,32,h)}}));
function medinaBldg(x,z,s,i){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);face2road(g,s);const h=6+(i*5%4)*1.7,w=7.6,d=8,c=M(sandC[i%sandC.length]);
 box(w,h,d,c,0,h/2,0,g);for(let k=-3;k<=3;k++)box(0.7,0.7,0.6,c,k*1.1,h+0.35,d/2-0.3,g);
 const wood=M(0x5a3a22);box(2,2.6,0.2,wood,0,1.3,d/2+0.02,g);const ar=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.2,16,1,false,0,Math.PI),wood);ar.rotation.x=Math.PI/2;ar.rotation.z=Math.PI/2;ar.position.set(0,2.6,d/2+0.02);g.add(ar);
 box(2.6,0.25,0.35,M(0xffffff),0,3.75,d/2+0.1,g);
 const aw=box(3.6,0.12,1.8,new THREE.MeshStandardMaterial({map:awnT[i%4],roughness:0.9}),0,3.4,d/2+0.9,g);aw.rotation.x=0.35;
 for(const wx of[-2.6,2.6]){box(1.1,1.6,0.15,M(0x3b2a1e),wx,h-2.2,d/2+0.02,g);const a2=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.15,12,1,false,0,Math.PI),M(0x3b2a1e));a2.rotation.x=Math.PI/2;a2.rotation.z=Math.PI/2;a2.position.set(wx,h-1.4,d/2+0.02);g.add(a2)}
 if(i%2)box(3,1.6,0.9,new THREE.MeshStandardMaterial({map:tex((g2,w2,h2)=>{g2.fillStyle='#6b4226';g2.fillRect(0,0,w2,h2);g2.strokeStyle='#3e2414';g2.lineWidth=6;for(let k=0;k<w2;k+=24){g2.beginPath();g2.moveTo(k,0);g2.lineTo(k+h2,h2);g2.moveTo(k+h2,0);g2.lineTo(k,h2);g2.stroke()}}),roughness:0.9}),0,h-2.3,d/2+0.45,g);
 const ln=box(0.35,0.55,0.35,M(0xffe0a0,{emissive:0xffa040,emissiveIntensity:1.2}),1.6,3.1,d/2+1.4,g);
 const pot=box(0.8,0.7,0.8,M(0xb5532e),-2.8,0.35,d/2+1.2,g);const pl=new THREE.Mesh(new THREE.IcosahedronGeometry(0.6,0),M(0x4f8f3a,{flatShading:true}));pl.position.set(-2.8,1.1,d/2+1.2);g.add(pl)}
for(let i=0;i<24;i++)for(const s of[-1,1])medinaBldg(s*13,-120+i*8.4+(s>0?3:0),s,i*2+(s>0));
for(let i=0;i<20;i++)for(const s of[-1,1])palm(s*9.8,-110+i*12+(s>0?6:0),town,6+(i%3));
for(const z of[-30,-10,10]){for(let i=0;i<22;i++){const x=-9+i*18/21;const b=new THREE.Mesh(new THREE.SphereGeometry(0.16,8,6),M(0xfff1c1,{emissive:0xffc060,emissiveIntensity:1.5}));b.position.set(x,7.6-1.1*Math.sin(Math.PI*i/21),z);town.add(b)}}
const mq=new THREE.Group();town.add(mq);mq.position.set(0,0,-125);box(22,11,14,M(0xf0dcb4),0,5.5,0,mq);const dm=new THREE.Mesh(new THREE.SphereGeometry(7.5,32,16,0,Math.PI*2,0,Math.PI/2),M(0xe3b23c,{roughness:0.3,metalness:0.5}));dm.position.y=11;mq.add(dm);
box(3.4,30,3.4,M(0xe2c18f),13,15,2,mq);box(4.2,1.2,4.2,M(0xd9a86c),13,24,2,mq);const tp=new THREE.Mesh(new THREE.SphereGeometry(1.4,12,8),M(0xe3b23c,{metalness:0.5,roughness:0.3}));tp.position.set(13,31,2);mq.add(tp);
makeClouds(6,60);
const THEME={top:0x3f8fe0,hor:0xffe2b4,fog:0xf6dfbd,sun:0xffe2b8};
