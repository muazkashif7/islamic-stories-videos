# usage: sh render.sh epdir name
cd /home/claude/eps/$1; P=$(python3 -c "import json;print(json.load(open('ep.json'))['port'])")
pgrep -f "http.server $P" >/dev/null || (nohup python3 -m http.server $P >/dev/null 2>&1 &); sleep 1
N=$(python3 -c "import json;print(int(json.load(open('timeline.json'))['beats'][-1][2]*30))"); H=$((N/2)); rm -rf fr*/ c_*.mp4
node rec.mjs frames 0 $H & node rec.mjs frames $H $N & wait
for c in 0 $H; do ffmpeg -v error -y -framerate 30 -i fr$c/%05d.jpg -c:v libx264 -preset veryfast -crf 24 -maxrate 3M -bufsize 6M -pix_fmt yuv420p tmp_$c.mp4 </dev/null && mv tmp_$c.mp4 c_$c.mp4; done
printf "file c_0.mp4\nfile c_$H.mp4\n" > cl.txt; ffmpeg -v error -y -f concat -i cl.txt -c copy vid.mp4 </dev/null
ls l*.wav | sort | sed "s/.*/file '&'/" > al.txt; ffmpeg -v error -y -f lavfi -t 0.4 -i anullsrc=r=44100:cl=mono -f concat -i al.txt -filter_complex "[0][1]concat=n=2:v=0:a=1,loudnorm=I=-14:LRA=20:TP=-1" -ar 44100 narr.wav </dev/null
ffmpeg -v error -y -i vid.mp4 -i narr.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -movflags +faststart "$2.mp4" </dev/null; cp fr0/00000.jpg "Cover - $2.jpg"; rm -rf fr*/
echo "$1 done $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$2.mp4")"
