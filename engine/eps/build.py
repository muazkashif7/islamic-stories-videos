import json,os,sys,subprocess,re
ep=sys.argv[1];D=f'/home/claude/eps/{ep}';cfg=json.load(open(f'{D}/ep.json'))
s=open('/home/claude/v5/index.html').read()
a=s.index('// ===== TOWN =====');b=s.index('// ===== DESERT =====')
th=open('/home/claude/themes/common.js').read()+open(f"/home/claude/themes/{cfg['theme']}.js").read()
if cfg.get('override'):th+=f"\nObject.assign(THEME,{json.dumps(cfg['override'])});\n"
s=s[:a]+'// ===== TOWN =====\n'+th+'\n'+s[b:]
a=s.index('mud.visible=false;');b=s.index(' for(const p of ALL){const ud=p.userData;')
s=s[:a]+'const EP='+json.dumps(cfg)+';\n'+open('/home/claude/gen/scenes.js').read()+s[b:]
if cfg.get('round'):s=s.replace("const pbox=(w,h,d,m,x=0,y=0,z=0,p=S)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);","const pbox=(w,h,d,m,x=0,y=0,z=0,p=S)=>{const r=Math.min(w,h,d)*0.22;const b=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,r),m);")
s=s.replace("else if(hat==='kufi'){","else if(hat==='hijab'){const hm=M(0x2b2d42);pbox(1.44,1.44,1.34,hm,0,0.74,-0.05,head);pbox(1.44,0.26,1.44,hm,0,1.44,0,head);pbox(1.46,1.9,0.32,hm,0,0.1,-0.62,head);pbox(1.6,0.55,1.5,hm,0,-0.02,0,head)}\n else if(hat==='kufi'){",1)
a=s.index('<div id="cov"');b=s.index('</div></div>',a)+12;s=s[:a]+cfg['cover_html']+s[b:]
a=s.index('<div id="end"');b=s.index('</div>',s.rindex('<p class="s"'))+6;s=s[:a]+cfg['end_html']+s[b:]
open(f'{D}/index.html','w').write(s)
rec=open('/home/claude/v5/rec.mjs').read().replace('8769',str(cfg['port']));open(f'{D}/rec.mjs','w').write(rec)
if not os.path.exists(f'{D}/node_modules'):os.symlink('/home/claude/v/node_modules',f'{D}/node_modules')
beats=[];t=0.4;caps=[]
for line in open(f'{D}/dur.txt'):
    sc,du,txt=line.rstrip('\n').split('\t')[:3];du=float(du)
    beats.append([sc,round(t,3),round(t+du,3)])
    words=txt.split();sp=du-0.3;w=[len(x)+2 for x in words];T=sum(w);c=t
    for x,ww in zip(words,w):
        e=c+sp*ww/T;caps.append([round(c,3),round(e,3),x]);c=e
    t+=du
endl=max(5.0,61.0-t)
beats.append(['end',round(t,3),round(t+endl,3)])
json.dump({'beats':beats,'caps':caps},open(f'{D}/timeline.json','w'))
print(ep,'narr',round(t,1),'total',round(t+endl,1),'end',round(endl,1))
