const town=new THREE.Group();S.add(town);
function stoneTex(base,var1,rep,sz=32){return tex((g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let y=0;y<w/sz;y++)for(let x=0;x<w/sz;x++){const c=new THREE.Color(var1).offsetHSL(0,0,(Math.random()-0.5)*0.12);g.fillStyle='#'+c.getHexString();g.beginPath();g.roundRect(x*sz+(y%2)*sz/2+2,y*sz+2,sz-4,sz-4,6);g.fill()}},256,256,rep)}
function tileTex(base,line,rep,n=4){return tex((g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);g.strokeStyle=line;g.lineWidth=5;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*w/n,0);g.lineTo(i*w/n,h);g.moveTo(0,i*h/n);g.lineTo(w,i*h/n);g.stroke()}},256,256,rep)}
function baseStreet(groundC,roadMat,walkMat,curbC,lineC){box(300,0.2,300,M(groundC,{roughness:1}),0,-0.1,0,town);box(9,0.22,300,roadMat,0,-0.08,0,town);
 if(lineC)for(let z=-140;z<140;z+=6)box(0.25,0.23,2.6,M(lineC),0,-0.07,z,town);
 for(const s of[-1,1]){box(4,0.4,300,walkMat,s*6.5,0.05,0,town);box(0.3,0.45,300,M(curbC),s*4.6,0.05,0,town)}}
const mud=new THREE.Mesh(new THREE.CircleGeometry(1.3,20),M(0x5b4128,{roughness:0.4}));mud.rotation.x=-Math.PI/2;mud.position.set(5.2,0.27,0.6);town.add(mud);
const clouds=[];function makeClouds(n,y){for(let i=0;i<n;i++){const cg=new THREE.Group();S.add(cg);for(let k=0;k<4;k++){const c=new THREE.Mesh(new THREE.IcosahedronGeometry(3+k%2*1.5,1),new THREE.MeshBasicMaterial({color:0xffffff}));c.position.set(k*3.4,(k%2)*1.4,0);cg.add(c)}cg.position.set(-80+i*18,y+(i%3)*8,-120-(i%4)*10);clouds.push(cg)}}
function tree(x,z,p=town,sc=1){const g=new THREE.Group();p.add(g);g.position.set(x,0,z);g.scale.setScalar(sc);box(0.6,3,0.6,M(0x6d4c2e),0,1.5,0,g);
 for(const [a,b,c,r] of[[0,3.8,0,1.9],[0.9,3.3,0.4,1.3],[-0.8,3.4,-0.3,1.4],[0.2,4.8,0.1,1.2]]){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r,0),M([0x4caf50,0x3f9142,0x66bb46][Math.floor(rnd()*3)],{flatShading:true}));m.position.set(a,b,c);m.castShadow=true;g.add(m)}return g}
function palm(x,z,p=town,h=7){const g=new THREE.Group();p.add(g);g.position.set(x,0,z);for(let k=0;k<h;k++)box(0.55,1,0.55,M(0x8a6a3e),Math.sin(k*0.4)*0.25*k*0.25,0.5+k,0,g);for(let k=0;k<7;k++){const lf=box(0.4,0.12,3,M(0x3f8f3a),0,h+0.3,0,g);lf.geometry.translate(0,0,1.4);lf.rotation.set(-0.4,k*Math.PI*2/7,0)}return g}
function face2road(g,s){g.rotation.y=s>0?-Math.PI/2:Math.PI/2}
