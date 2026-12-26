import sys;from kokoro_onnx import Kokoro;import soundfile as sf,subprocess
src,outdir=sys.argv[1],sys.argv[2]
k=Kokoro('/home/claude/v/kk/kokoro-v1.0.onnx','/home/claude/v/kk/voices-v1.0.bin')
mix=k.get_voice_style('am_michael')*0.5+k.get_voice_style('am_puck')*0.5
A=k.tokenizer.phonemize('Allah','en-us').strip()
ST={'normal':(1.04,1.47,1.1),'hype':(1.08,1.51,1.1),'story':(1.0,1.44,1.1),'drama':(0.95,1.42,1.1)}
out=open(f'{outdir}/dur.txt','w')
for i,l in enumerate(open(src),1):
    sc,sty,txt=l.rstrip('\n').split('\t');sp,pi,te=ST[sty]
    o=f'{outdir}/l{i:02d}.wav';parts=[];n=0;CURVE=[0,0.03,-0.02,0.04,-0.01,0.02]
    segs=txt.split(' || ')
    for j,sg in enumerate(segs):
        big=sg.startswith('!');sg=sg.lstrip('!');phr=sg.split(' / ')
        for q,ph_t in enumerate(phr):
            emp=big or ph_t.startswith('^');ph_t=ph_t.lstrip('^')
            ph=k.tokenizer.phonemize(ph_t,'en-us').replace(A,'əlˈɑːh')
            a,sr=k.create(ph,voice=mix,speed=sp*(0.88 if big else 0.95 if emp else 1),is_phonemes=True);sf.write('/tmp/raw.wav',a,sr)
            last=(j==len(segs)-1 and q==len(phr)-1)
            pad=0.3 if last else (0.42 if ph_t.endswith('...') and big else 0.22 if ph_t.endswith('...') else 0.07)
            p2=pi+CURVE[n%len(CURVE)]+(0.07 if emp else 0);vol='4dB' if big else '2.5dB' if emp else '0dB'
            f=f'/tmp/sg{n}.wav';parts.append(f);n+=1
            subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/raw.wav','-af',f'asetrate=24000*{p2},aresample=44100,atempo={te},volume={vol},silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur={pad}','-ac','1',f],stdin=subprocess.DEVNULL,check=True)
    subprocess.run(['ffmpeg','-v','error','-y']+sum([['-i',p] for p in parts],[])+['-filter_complex',''.join(f'[{x}]' for x in range(n))+f'concat=n={n}:v=0:a=1','-ac','1',o],stdin=subprocess.DEVNULL,check=True)
    txt=txt.replace(' || ',' ').replace(' / ',' ').replace('^','').replace('!','',1) if txt.startswith('!') else txt.replace(' || ',' ').replace(' / ',' ').replace('^','')
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o],capture_output=True,text=True).stdout)
    out.write(f'{sc}\t{d}\t{txt}\n')
