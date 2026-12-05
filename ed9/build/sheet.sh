#!/bin/bash
# usage: sheet.sh <section> <step> -> /tmp/claude-0/s/068589382635/scratchpad/sheet-<section>.jpg (stills every <step> s, 4 across)
sec=$1; step=${2:-3}; S=/tmp/claude-0/s/068589382635/scratchpad/snap-$sec; rm -rf $S; mkdir -p $S
dur=$(python3 -c "import re;s=open('hf/$sec/index.html').read();m=re.search(r'data-duration=\"([0-9.]+)\"',s);print(m.group(1))")
ts=$(python3 -c "d=$dur;st=$step;print(' '.join(f'{t:.1f}' for t in [x*st+st*0.9 for x in range(int(d/st))] if t<d-0.1))")
node snap.cjs $sec $S/s.png $ts >/dev/null 2>&1
ls $S/*.png | sort -t- -k2 -n > $S/list.txt
i=0; for f in $(cat $S/list.txt); do t=$(basename $f .png | sed 's/s-//'); ffmpeg -v error -y -i $f -vf "scale=640:-1,drawtext=text='$t':x=8:y=8:fontsize=28:fontcolor=white:box=1:boxcolor=black" $S/l_$(printf %03d $i).jpg; i=$((i+1)); done
ffmpeg -v error -y -pattern_type glob -i "$S/l_*.jpg" -vf "tile=4x$(( (i+3)/4 ))" -frames:v 1 /tmp/claude-0/s/068589382635/scratchpad/sheet-$sec.jpg
echo "$i stills"
