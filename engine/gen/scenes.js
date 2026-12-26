mud.visible=false;
const shopK=person({hat:null,hair:0x5d4037,shirt:'#6a4c93',pants:0x22223b,skin:0,thobe:false,old:true});
const mom=person({hat:'hijab',shirt:EP.momColor||'#3d5a80',skin:1});
const neighbor=person({hat:'kufi',shirt:'#8d6e63',skin:3,old:true});
const ACT={hero,yusuf,bilal,kid1,kid2,shopK,mom,neighbor,mailman:extras[2],man,ex0:extras[0],ex1:extras[1]};
const ALL=[hero,yusuf,bilal,kid1,kid2,man,shopK,mom,neighbor,...extras];
// props
const P={};const mk=(k,o)=>{P[k]=o;S.add(o);o.visible=false;o.traverse(m=>{if(m.isMesh)m.castShadow=true});return o};
{const g=new THREE.Group();box(0.9,0.06,0.9,M(0xffffff),0,0,0,g);for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.16,8,6),M([0xe9c46a,0xe76f51,0x2a9d8f][i%3]));f.position.set((i-2)*0.15,0.12,(i%2)*0.15-0.07);g.add(f)}mk('plate',g)}
{const g=new THREE.Group();box(0.9,0.9,0.7,M(0xc8a165),0,0,0,g);box(0.92,0.12,0.72,M(0x9c7a46),0,0.3,0,g);mk('box',g)}
{const g=new THREE.Group();box(0.8,0.9,0.5,M(0xd9b98a),0,0,0,g);for(let i=0;i<3;i++){const v=new THREE.Mesh(new THREE.SphereGeometry(0.18,8,6),M([0x6a994e,0xe63946,0xf4a261][i]));v.position.set(-0.2+i*0.2,0.5,0);g.add(v)}mk('bag',g)}
{const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.5,1.4,16),M(0x2d6a4f));c.position.y=0.7;g.add(c);mk('bin',g)}
{const g=new THREE.Group();const cols=[0xe63946,0xf4a261,0x2a9d8f,0x457b9d,0xe9c46a,0x9b5de5,0xff7b00,0x06d6a0];for(let i=0;i<8;i++){const b=box(0.8,0.5,0.8,M(cols[i]),(i%2)*0.15-0.07,0.25+i*0.5,0,g);b.userData.i=i}mk('tower',g)}
{const g=new THREE.Group();box(0.8,0.7,0.8,M(0xe63946),0,0,0,g);box(0.84,0.72,0.16,M(0xffd166),0,0,0,g);box(0.16,0.72,0.84,M(0xffd166),0,0,0,g);mk('gift',g)}
// clutter auto-detect + occlusion hiding
const clutter=[];town.updateMatrixWorld(true);town.children.forEach(c=>{const bb=new THREE.Box3().setFromObject(c);const s=bb.getSize(new THREE.Vector3());if(s.x<5.5&&s.z<5.5&&s.y<10&&Math.abs((bb.min.x+bb.max.x)/2)<11){const ct=bb.getCenter(new THREE.Vector3());clutter.push({o:c,x:ct.x,z:ct.z,r:Math.max(s.x,s.z)/2})}});
function declutter(tx,tz){const cx=cam.position.x,cz=cam.position.z,dx=tx-cx,dz=tz-cz,L2=dx*dx+dz*dz;clutter.forEach(c=>{c.o.visible=true;const tt=((c.x-cx)*dx+(c.z-cz)*dz)/L2;if(tt<-0.05||tt>0.92)return;const px=cx+tt*dx,pz=cz+tt*dz;if(Math.hypot(c.x-px,c.z-pz)<c.r+0.9)c.o.visible=false})}
let LT=[0,0,0];function look2(px,py,pz,tx,ty,tz){look(px,py,pz,tx,ty,tz);LT=[tx,ty,tz]}
function pop(txt){const e=document.getElementById('pop');e.textContent=txt||'';e.style.display=txt?'block':'none'}
function rage(p,t,k=1){const u=p.userData;u.mood='a';u.armL.rotation.x=-1.6+Math.sin(t*13)*0.5*k;u.armR.rotation.x=-1.9+Math.sin(t*11+1)*0.5*k;u.foreL.rotation.x=-0.8;u.foreR.rotation.x=-0.6;u.head.rotation.z=Math.sin(t*9)*0.12}
function hand(p,obj,off=[0,-1.15,0.35]){p.userData.foreR.add(obj);obj.position.set(...off);obj.rotation.set(0,0,0);obj.visible=true}
const SW=0.25;
function act(p,a,t,u,D,o){const ud=p.userData;p.visible=true;idle(p,t);
 switch(a){
 case 'walk':{const z0=o.z??0;p.position.z=z0-5+10*(u/D);walk(p,t*7);ud.mood=o.mood||ud.mood;break}
 case 'talk':talk(p,t,1.1);break;
 case 'lie':talk(p,t,1.3);ud.mood=Math.sin(t*3)>0?'t':'s';break;
 case 'frown':ud.mood='a';ud.armL.rotation.x=ud.armR.rotation.x=-1.2;ud.armL.rotation.z=-0.6;ud.armR.rotation.z=0.6;break;
 case 'rage':rage(p,t);break;
 case 'shrug':{const k=ease(Math.min(1,u/0.4));ud.armL.rotation.z=1.2*k;ud.armR.rotation.z=-1.2*k;ud.armL.rotation.x=ud.armR.rotation.x=-0.5*k;ud.head.rotation.z=0.15*k;ud.mood='t';break}
 case 'wave':ud.armR.rotation.z=2.6+Math.sin(t*10)*0.3;ud.foreR.rotation.z=Math.sin(t*10)*0.4;ud.mood='s';ud.talk=true;break;
 case 'salam':ud.armR.rotation.x=-1.3;ud.foreR.rotation.x=-0.3;ud.mood='s';ud.talk=true;break;
 case 'happy':ud.mood='s';p.position.y+=Math.abs(Math.sin(t*6))*0.15;break;
 case 'cheer':ud.armL.rotation.z=-2.7;ud.armR.rotation.z=2.7;ud.mood='s';p.position.y+=Math.abs(Math.sin(t*7))*0.3;break;
 case 'think':ud.mood='t';ud.armR.rotation.x=-2.2;ud.foreR.rotation.x=-1.2;ud.head.rotation.z=Math.sin(t*2)*0.1;break;
 case 'confused':ud.mood='c';ud.head.rotation.z=0.18;break;
 case 'ignore':ud.mood='t';ud.head.rotation.y=0.9;ud.armL.rotation.x=ud.armR.rotation.x=-1.2;ud.armL.rotation.z=-0.6;ud.armR.rotation.z=0.6;break;
 case 'phone':ud.armR.rotation.x=-1.3;ud.foreR.rotation.x=-0.5;ud.head.rotation.x=0.4;ud.mood='n';break;
 case 'calm':ud.mood='b';p.scale.y=1+Math.sin(t*2)*0.015;break;
 case 'sit':p.position.y-=0.9;ud.legL.rotation.x=ud.legR.rotation.x=-1.5;ud.shinL.rotation.x=ud.shinR.rotation.x=1.5;ud.head.rotation.x=0.45;ud.mood='c';break;
 case 'eat':{hand(p,P.plate,[0,-1.2,0.6]);const k=Math.max(0,Math.sin(t*4));ud.armR.rotation.x=-1.2-k*1.0;ud.foreR.rotation.x=-0.6-k*0.8;ud.mood=k>0.6?'s':'n';break}
 case 'toss':{const q=u/D;if(q<0.4){hand(p,P.plate,[0,-1.2,0.6]);ud.armR.rotation.x=-1.4}else{S.add(P.plate);P.plate.visible=true;const v=cl((q-0.4)/0.35);const pp=p.position;P.plate.position.set(pp.x-0.4-1.6*v,pp.y+3.2+1.5*Math.sin(Math.PI*v)-2.4*v,pp.z+1.6*v);P.plate.rotation.z=v*6;ud.armR.rotation.x=-2.4+v;if(v>=1)pop(o.pop||'')}P.bin.visible=true;P.bin.position.set(p.position.x-2,SW,p.position.z+1.6);ud.mood='n';break}
 case 'carry':{const pr=P[o.prop||'bag'];p.userData.head.parent.add(pr);pr.visible=true;pr.position.set(0,2.9,1.05);pr.rotation.set(0,0,0);ud.armL.rotation.x=ud.armR.rotation.x=-1.25;ud.foreL.rotation.x=ud.foreR.rotation.x=-0.4;if(o.move){p.position.z=(o.z??0)-4+8*(u/D);walk(p,t*7,0.45);ud.armL.rotation.x=ud.armR.rotation.x=-1.25}ud.mood=o.mood||'s';break}
 case 'knock':{ud.armR.rotation.x=-1.5;ud.foreR.rotation.x=-0.6+Math.max(0,Math.sin(t*14))*0.5;pop(Math.sin(t*14)>0.2?'KNOCK KNOCK':'');ud.mood='s';break}
 case 'give':{const pr=P[o.prop||'gift'];hand(p,pr,[0,-1.1,0.55]);ud.armR.rotation.x=-1.5;ud.mood='s';ud.talk=true;break}
 case 'build':{P.tower.visible=true;const pp=p.position;P.tower.position.set(pp.x,SW,pp.z+1.8);const n=Math.min(8,Math.floor(u/D*9));P.tower.children.forEach((b,i)=>b.visible=i<n);ud.armL.rotation.x=ud.armR.rotation.x=-1.6+Math.sin(t*6)*0.3;ud.mood='t';break}
 case 'crash':{P.tower.visible=true;const pp=p.position;P.tower.position.set(pp.x,SW,pp.z+1.8);P.tower.children.forEach((b,i)=>{b.visible=true;const v=cl(u/0.8);b.rotation.z=v*(i%2?1:-1)*1.2;b.position.x=((i%2)*0.15-0.07)+v*(i-4)*0.35;b.position.y=Math.max(0.25,0.25+i*0.5-v*i*0.5)});ud.mood='c';ud.head.rotation.x=0.3;break}
 case 'rebuild':{P.tower.visible=true;const pp=p.position;P.tower.position.set(pp.x,SW,pp.z+1.8);P.tower.children.forEach((b,i)=>{b.rotation.z=0;b.position.x=(i%2)*0.15-0.07;b.position.y=0.25+i*0.5;b.visible=true});ud.armL.rotation.z=-2.7;ud.armR.rotation.z=2.7;ud.mood='s';sparkle(pp.x,pp.z+1.8,u);break}
 }
 if(o.pop&&a!=='toss')pop(o.pop)}
let TL=null;window.setTL=x=>TL=x;
const ST=(EP.stage||-4);
window.renderAt=function(t){
 const B=TL.beats;let bi=0;for(let i=0;i<B.length;i++)if(t>=B[i][1])bi=i;
 const [sc,b0,b1]=B[bi];const u=Math.max(0,t-b0),D=b1-b0;const cover=t<B[0][1];const end=sc==='end'&&!cover;
 document.getElementById('end').style.display=end?'flex':'none';document.getElementById('cov').style.display=cover?'block':'none';pop('');
 let ci=-1;for(let i=0;i<TL.caps.length;i++)if(t>=TL.caps[i][0]&&t<TL.caps[i][1]+0.2)ci=i;
 let html='';if(ci>=0&&!end&&!cover){const g=Math.floor(ci/3)*3;for(let i=g;i<Math.min(g+3,TL.caps.length);i++){if(i>g&&TL.caps[i][0]-TL.caps[i-1][1]>0.3)break;html+=`<span class="${i===ci?'on':''}">${TL.caps[i][2]}</span> `}}
 document.getElementById('cap').innerHTML=html;if(end)return;
 town.visible=true;desert.visible=false;skyU.top.value.set(THEME.top);skyU.hor.value.set(THEME.hor);S.fog=new THREE.Fog(THEME.fog,60,300);sun.color.set(THEME.sun);if(THEME.sunI)sun.intensity=THEME.sunI;if(THEME.hemiI)hemi.intensity=THEME.hemiI;
 if(typeof FX!=='undefined')FX(t);
 ALL.forEach(p=>{p.visible=false;p.rotation.set(0,0,0);p.position.set(0,0,0);p.userData.mood='n';p.userData.head.rotation.set(0,0,0);p.scale.y=p===kid1||p===kid2?0.72:1});
 [dog,dog2,cat,bird,bowl,water,shoe,...Object.values(P)].forEach(o=>o.visible=false);spk.forEach(s=>s.visible=false);glow.intensity=0;phones.forEach(p=>p.visible=false);
 Object.values(P).forEach(o=>{if(o.parent!==S)S.add(o)});
 const ex=on=>extras.forEach((e,i)=>{e.visible=on;const z=((-30+i*13+t*3.2)%52)-26;if(i===1){e.position.set(-6.3,0,-z);e.rotation.y=Math.PI}else e.position.set(6.6+(i%2)*0.2,0,z);walk(e,t*7+i);e.position.y+=SW;e.userData.mood=EP.crowdMood||'n'});
 const parts=sc.split(':');const kind=parts[0];const opt={};parts.filter(x=>x.includes('=')).forEach(x=>{const [k,v]=x.split('=');opt[k]=v});const args=parts.slice(1).filter(x=>!x.includes('='));
 const z=+(opt.z??ST);
 if(kind==='wide'){ex(true);const v=u/D;if(args[0]==='air')look2(0,lerp(20,16,v),lerp(16,12,v),2,0,z-8);else look2(lerp(-4,-2,v),lerp(8,6,v),lerp(18,14,v),3,1.6,z+1)}
 else if(kind==='solo'){const p=ACT[args[0]];p.position.set(6.4,SW*2,z);p.rotation.y=args[0]==='hero'?-0.4:-0.5;act(p,args[1],t,u,D,{...opt,z});if(args[1]==='walk'||opt.move){p.rotation.y=0}
  if(opt.extras)ex(true);const cz=p.position.z;const cm=args[2]||'med';
  if(cm==='close')look2(3.6,5,cz+4.6,6.2,4.5,cz);else if(cm==='low')look2(3.2,2,cz+4.2,6.3,4.2,cz);else look2(1.2,4.4,cz+7.6,6.3,2.9,cz)}
 else if(kind==='duo'){const a=ACT[args[0]],b=ACT[args[1]];a.position.set(6.4,SW*2,z-1.15);b.position.set(6.4,SW*2,z+1.15);a.rotation.y=0;b.rotation.y=Math.PI;act(a,args[2]||'talk',t,u,D,opt);act(b,args[3]||'stand',t+1,u,D,{});a.rotation.y=0;b.rotation.y=Math.PI;
  if(args[2]==='handshake'||args[3]==='handshake'){[a,b].forEach(p=>{p.userData.armR.rotation.x=-1.4;p.userData.mood='s'})}look2(-2.6,4.4,z+1.5,6.4,3.1,z)}
 else if(kind==='hero'){const p=hero;p.position.set(3.2,SW*2,3.6);p.rotation.y=-0.35;const m=args[0]||'talk';
  if(m==='wave'){act(p,'wave',t,u,D,{});[yusuf,bilal].forEach((n,i)=>{n.visible=true;n.position.set(i?6.6:-0.6,SW*2,0.5-i);idle(n,t+i);n.userData.mood='s';n.userData.armR.rotation.z=2.4+Math.sin(t*9+i)*0.3});if(EP.withMom){mom.visible=true;mom.position.set(1.2,SW*2,0.2);idle(mom,t);mom.userData.mood='s'}look2(2.6,5,lerp(13,10.5,ease(u/3)),3.2,3.4,2.4)}
  else{p.visible=true;idle(p,t);p.userData.head.position.y=4+Math.abs(Math.sin(t*11))*0.07;if(m==='calm')act(p,'calm',t,u,D,{});else if(m==='confused')act(p,'confused',t,u,D,{});else talk(p,t,m==='talk'?1.3:0.8);if(m==='calm'){glow.intensity=50*ease(u/0.8);glow.position.set(3.2,5,6);sparkle(3.2,3.6,u)}
   const z0=m==='talk'?7.6:8.2;look2(2.1,5.1,lerp(z0,z0-0.9,ease(u/D)),3.2,4.65,3.6)}}
 else if(kind==='stare'){hero.visible=true;hero.position.set(7.4,SW*2,2);hero.rotation.y=-Math.PI/2;idle(hero,t);hero.userData.mood='s';if(args[0])act(hero,args[0],t,u,D,{});hero.rotation.y=-Math.PI/2;
  [yusuf,bilal,args[1]?ACT[args[1]]:shopK].forEach((n,i)=>{n.visible=true;n.position.set(2.4+i*0.2,0,-0.6+i*2);n.rotation.y=Math.PI/2;idle(n,t+i);n.userData.mood='c';n.userData.head.rotation.z=(i-1)*0.14});look2(-3,6,11,5,2.6,1.5)}
 else if(kind==='sky'){ex(true);const v=ease(u/D);if(args[0]==='2'){look2(lerp(-14,14,v),26,-40,0,10,-125);glow.intensity=40*v;glow.position.set(0,30,-80)}else look2(0,lerp(3,20,v),lerp(16,6,v),0,lerp(4,16,v),-125)}
 else if(kind==='group'){const names=args[0].split(',');names.forEach((nm,i)=>{const p=ACT[nm];p.position.set(6.2+(i%2)*0.8,SW*2,z-1.6+i*1.6);p.rotation.y=-0.5;act(p,args[1]||'happy',t+i*0.4,u,D,{});p.rotation.y=-0.5});if(opt.extras)ex(true);look2(0.6,4.6,z+9.5,6.4,2.8,z)}
 declutter(LT[0],LT[2]);
 if(cover){const c=EP.cover;ALL.forEach(p=>p.visible=false);c.actors.forEach(([nm,x,z2,ry,mood,action])=>{const p=ACT[nm];p.visible=true;p.position.set(x,0,z2);p.rotation.y=ry;idle(p,0);if(action)act(p,action,0.3,0.3,1,{});p.userData.mood=mood});look2(...c.cam);declutter(LT[0],LT[2])}
