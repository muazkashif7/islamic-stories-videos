// RAINY BRICK TOWN: rowhouses, stoops, cafe awnings, planters, lamps
const asphaltB=new THREE.MeshStandardMaterial({map:noiseT('#45494e','0,0,0',[3,60]),roughness:0.55,metalness:0.1});
baseStreet(0x6f8f5a,asphaltB,new THREE.MeshStandardMaterial({map:tileTex('#b9b5ad','#9a958c',[1,50],2),roughness:0.7}),0x8e8a82,0xe8e2d0);
const brickCols=[['#9c3d2e','#7f2f23'],['#b5653f','#8f4d2f'],['#7a4a3a','#5e382b'],['#c98d5c','#a87146'],['#8b2f2f','#6b2222']];
const brickT=brickCols.map(([a,b])=>tex((g,W,H)=>{g.fillStyle='#d8cfc0';g.fillRect(0,0,W,H);for(let y=0;y<16;y++)for(let x=0;x<8;x++){g.fillStyle=Math.random()<0.5?a:b;g.fillRect(x*32+(y%2)*16+1,y*16+1,30,14)}},256,256));
const doorC=[0x1b4332,0x6a040f,0x023e8a,0x3d405b,0x7f5539];
function rowhouse(x,z,s,i){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);face2road(g,s);const h=9+(i%3)*1.6,w=7.8,d=8;
 const t=brickT[i%brickT.length].clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,h/3);box(w,h,d,new THREE.MeshStandardMaterial({map:t,roughness:0.9}),0,h/2,0,g);
 box(w+0.3,0.5,d+0.3,M(0xece6da),0,h+0.25,0,g);box(w+0.1,0.25,0.4,M(0xece6da),0,h-0.4,d/2+0.1,g);
 const white=M(0xf4f1ea),glassM=M(0x6f8796,{roughness:0.15,emissive:0x1c2a33,emissiveIntensity:0.5});
 for(let fl=0;fl<2;fl++)for(const wx of[-2.4,0,2.4]){if(fl===0&&wx===0)continue;box(1.5,2,0.12,white,wx,4.8+fl*2.9-(fl===0?0:0),d/2+0.03,g);box(1.2,1.7,0.16,glassM,wx,4.8+fl*2.9,d/2+0.05,g);box(1.7,0.18,0.35,white,wx,3.7+fl*2.9,d/2+0.15,g)}
 const cafe=i%3===0;
 if(cafe){box(w-0.6,2.4,0.15,glassM,0,1.5,d/2+0.04,g);const aw=box(w-0.2,0.15,2,M([0x2d6a4f,0x9d0208,0x1d3557][i%3]),0,3.1,d/2+1,g);aw.rotation.x=0.3;
  for(const cx of[-2,2]){const tb=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,0.08,14),M(0xffffff));tb.position.set(cx,1.1,d/2+2.2);g.add(tb);box(0.08,1.1,0.08,M(0x333333),cx,0.55,d/2+2.2,g);box(0.5,0.6,0.5,M(0x333333),cx+0.8,0.3,d/2+2.2,g)}}
 else{box(1.6,2.8,0.2,M(doorC[i%5]),0,1.6,d/2+0.03,g);box(2,0.2,0.4,white,0,3.1,d/2+0.1,g);for(let k=0;k<3;k++)box(2.2,0.25,0.6,M(0xbdb6a8),0,0.12+k*0.22,d/2+0.3+(2-k)*0.5,g);box(0.4,0.5,0.4,M(0x2d6a4f),1.6,0.25,d/2+0.6,g)}}
for(let i=0;i<24;i++)for(const s of[-1,1])rowhouse(s*13,-110+i*8+(s>0?4:0),s,i*2+(s>0));
for(let i=0;i<14;i++)for(const s of[-1,1]){const z=-90+i*14+(s>0?7:0);box(1.6,0.6,1.6,M(0x5a5a5a),s*7.9,0.55,z,town);const tr=tree(s*7.9,z,town,0.7);tr.position.y=0.85}
for(let i=0;i<12;i++)for(const s of[-1,1]){const lp=new THREE.Group();town.add(lp);lp.position.set(s*4.9,0,-80+i*16+(s>0?8:0));box(0.22,5,0.22,M(0x1b1b1b,{metalness:0.5}),0,2.5,0,lp);const lb=new THREE.Mesh(new THREE.SphereGeometry(0.35,12,8),M(0xfff1c8,{emissive:0xffcf7a,emissiveIntensity:0.9}));lb.position.y=5.2;lp.add(lb)}
const mailbox=box(0.8,1.2,0.6,M(0x1d4ed8),5.2,0.85,-2.5,town);
const carC=[0x9d0208,0x1d3557,0xe9c46a,0x2a9d8f,0x6c757d];const cars=[];
for(let i=0;i<8;i++){const g=new THREE.Group();town.add(g);g.position.set(i%2?3.2:-3.2,0,-60+i*15+(i%2)*6);const c=carC[i%5];box(2,1,4.2,M(c,{roughness:0.3,metalness:0.4}),0,0.8,0,g);box(1.8,0.8,2.2,M(c,{roughness:0.3,metalness:0.4}),0,1.7,-0.2,g);box(1.82,0.6,2,M(0x8fb3c4,{roughness:0.05}),0,1.75,-0.2,g);
 for(const [a,b] of[[-1,1.3],[1,1.3],[-1,-1.3],[1,-1.3]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.45,0.35,14),M(0x111111));w.rotation.z=Math.PI/2;w.position.set(a,0.45,b);g.add(w)}cars.push(g)}
const mq=new THREE.Group();town.add(mq);mq.position.set(0,0,-125);box(20,11,12,new THREE.MeshStandardMaterial({map:brickT[3]}),0,5.5,0,mq);const dm=new THREE.Mesh(new THREE.SphereGeometry(6,28,14,0,Math.PI*2,0,Math.PI/2),M(0x2d6a4f,{roughness:0.4}));dm.position.y=11;mq.add(dm);box(2.2,26,2.2,M(0xc98d5c),12,13,2,mq);
const rain=[];for(let i=0;i<500;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.7,0.03),new THREE.MeshBasicMaterial({color:0xcfe3f2,transparent:true,opacity:0.55}));r.userData.o=[Math.random(),Math.random(),Math.random(),Math.random()];S.add(r);rain.push(r)}
makeClouds(10,48);
const THEME={top:0x3f8fe0,hor:0xffe2b4,fog:0xdfe6ec,sun:0xfff0d8};
