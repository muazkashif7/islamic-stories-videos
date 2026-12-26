// WHITE & BLUE COASTAL TOWN: cubes, blue domes, bougainvillea, cypress, sea
baseStreet(0xe9e4d8,new THREE.MeshStandardMaterial({map:stoneTex('#8f969c','#a2a8ad',[3,60],24),roughness:1}),new THREE.MeshStandardMaterial({map:tileTex('#f4f6f8','#7fb2e5',[1,60]),roughness:0.8}),0x5b8fd1,null);
const blue=M(0x1e5fa8),white=M(0xf8f8f5),pink=[0xe84393,0xd63384,0xf06292];
function coastBldg(x,z,s,i){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);face2road(g,s);const h=5+(i%3)*1.4,w=7.5,d=8;
 box(w,h,d,white,0,h/2,0,g);box(w*0.6,3,d*0.7,white,(i%2?1:-1)*1.2,h+1.5,-0.8,g);
 if(i%3===0){const dm=new THREE.Mesh(new THREE.SphereGeometry(1.7,20,10,0,Math.PI*2,0,Math.PI/2),blue);dm.position.set((i%2?1:-1)*1.2,h+3,-0.8);dm.castShadow=true;g.add(dm)}
 for(let k=-3;k<=3;k++)box(0.12,0.8,0.12,blue,k*1.15,h+0.4,d/2-0.1,g);box(w,0.1,0.1,blue,0,h+0.8,d/2-0.1,g);
 box(1.7,2.8,0.2,blue,0,1.4,d/2+0.02,g);const ar=new THREE.Mesh(new THREE.CylinderGeometry(0.85,0.85,0.2,16,1,false,0,Math.PI),blue);ar.rotation.x=Math.PI/2;ar.rotation.z=Math.PI/2;ar.position.set(0,2.8,d/2+0.02);g.add(ar);
 for(const wx of[-2.6,2.6]){box(1.3,1.4,0.12,M(0x2b2b33),wx,h-2.2,d/2+0.02,g);box(0.5,1.5,0.15,blue,wx-0.95,h-2.2,d/2+0.05,g);box(0.5,1.5,0.15,blue,wx+0.95,h-2.2,d/2+0.05,g)}
 for(let k=0;k<6;k++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(0.5+rnd()*0.4,0),M(pink[k%3],{flatShading:true}));b.position.set(-1.6+k*0.55+(rnd()-0.5),3.2+rnd()*1.2,d/2+0.3);b.castShadow=true;g.add(b)}
 box(0.9,0.8,0.9,M(0x1e5fa8),2.9,0.4,d/2+1,g)}
for(let i=0;i<26;i++)for(const s of[-1,1])coastBldg(s*13,-95+i*8.2+(s>0?3:0),s,i*2+(s>0));
function cypress(x,z){const g=new THREE.Group();town.add(g);g.position.set(x,0,z);box(0.4,1.2,0.4,M(0x5d4037),0,0.6,0,g);const c=new THREE.Mesh(new THREE.ConeGeometry(0.9,6,8),M(0x2e5e2e,{flatShading:true}));c.position.y=4;c.castShadow=true;g.add(c)}
for(let i=0;i<18;i++)for(const s of[-1,1])(i%2?cypress:(x,z)=>tree(x,z,town,0.8))(s*9.6,-90+i*13+(s>0?6:0));
const sea=new THREE.Mesh(new THREE.PlaneGeometry(600,200),M(0x1f8fd6,{roughness:0.15,metalness:0.2}));sea.rotation.x=-Math.PI/2;sea.position.set(0,0.02,-200);town.add(sea);
box(300,0.3,6,M(0xe8dcc0),0,0,-100,town);
const mq=new THREE.Group();town.add(mq);mq.position.set(-18,0,-92);box(14,9,10,white,0,4.5,0,mq);const dm=new THREE.Mesh(new THREE.SphereGeometry(5,28,14,0,Math.PI*2,0,Math.PI/2),blue);dm.position.y=9;mq.add(dm);box(2,22,2,white,8,11,0,mq);const mt=new THREE.Mesh(new THREE.ConeGeometry(1.4,3,8),blue);mt.position.set(8,23.5,0);mq.add(mt);
for(const z of[-24,-6,12]){for(let i=0;i<16;i++){const x=-8+i*1.07;const f=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.8,3),M(i%2?0x1e5fa8:0xffffff,{side:THREE.DoubleSide}));f.rotation.x=Math.PI;f.position.set(x,7-0.7*Math.sin(Math.PI*i/15),z);town.add(f)}}
makeClouds(5,65);
const THEME={top:0x1f7ae0,hor:0xd6efff,fog:0xdcefff,sun:0xfff6e8};
