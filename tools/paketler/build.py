"""Build original YZEAnket conversation-preset illustrations and an exact-source manifest.

Run from any directory: python tools/paketler/build.py
No network calls, external image sources, or generated-image service needed.
"""
import json,random,re,subprocess
from pathlib import Path
from motifs import motif
ROOT=Path(__file__).resolve().parents[2]
SOURCE=Path(__file__).with_name('scenes.json')
START='/* BEGIN GENERATED: original pack editorial illustrations */'
END='/* END GENERATED: original pack editorial illustrations */'
COLORS={
 'genel': ['#1b2547','#293d54','#6fe2c1','#87b3f1','#ee9b82','#f5d481'],
 'sofra': ['#562d38','#6d4734','#91ba81','#82bcd0','#e98968','#f3cd7e'],
 'ekran': ['#2c2046','#45385f','#7fbccf','#ac9de0','#f39a83','#f3d096'],
 'doga': ['#193e3b','#355745','#a0c785','#8cc7c2','#e38773','#f3ce82'],
 'gezi': ['#1b3b55','#2e6062','#86bba5','#83c9d9','#ec9b77','#f3d482'],
 'biz': ['#482a49','#67415e','#bcb5ea','#96bed2','#f297a5','#f3cf9c'],
 'gunluk': ['#23354f','#3b5263','#92c8af','#83b8de','#e6a786','#ebce8d'],
 'hayal': ['#26264c','#48476d','#a9be9e','#a5b5f2','#e99cae','#f9d997'],
 'cocukluk': ['#3e3154','#62495b','#b4c982','#8bc2dd','#f09785','#f5d38c'],
 'ailekarar': ['#35324a','#5c4c50','#acbf90','#8ebed1','#eb9e7f','#f1d39a'],
 'ailekim': ['#392f49','#594856','#aabf98','#96b8d5','#f6a59b','#f2d094'],
}
PRE_PHOTO={("genel",title) for title in ("Türkiye'de en çok gitmek istediğin şehir","En sevdiğin tatlı","En sevdiğin içecek","En sevdiğin meyve")}

def shade(hexv,m):
 return '#'+''.join(f'{max(0,min(255,round(int(hexv[i:i+2],16)*m))):02x}' for i in (1,3,5))

def scene(pid,i,icons,code):
 seed=int(code,16)
 rng=random.Random(seed)
 d,n,a,b,c,p=COLORS[pid]
 palette=[a,b,c,p,'#172337','#fcf2d8',d,n]
 tilt=[-9,8,-7,10][i%4]
 x0=450+((i*19)%25)-12
 cx0,cx1=x0-175-i%7*4,x0+183+i%6*5
 vy=149-7*(i%3)
 layout=i%5
 # Asymmetric etched surroundings and a paper-cut stage add depth at mobile sizes.
 grain=[]
 for j in range(58):
  x,y,r=rng.randrange(20,882),rng.randrange(14,269),rng.choice([.7,1,1.7])
  grain.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f1d7aa" opacity="{rng.uniform(.07,.22):.2f}"/>')
 arcTilt=[-9,11,-11,7,0][layout]
 dark=shade(d,.69)
 skyline=(f'<path d="M0 209Q170 138 {x0} 203t460-14v91H0z" fill="{dark}" opacity=".45"/>'
  f'<path d="M0 251Q166 183 370 237t530-15v58H0z" fill="{dark}" opacity=".76"/>'
  f'<path d="M0 214Q170 143 {x0} 208t460-14M0 254Q166 187 370 240t530-14" fill="none" stroke="{p}" opacity=".14" stroke-width="1.2"/>')
 metal=(f'<g transform="rotate({arcTilt} {x0} 138)" fill="none" stroke="{b}">'
  f'<ellipse cx="{x0}" cy="138" rx="331" ry="83" opacity=".18"/>'
  f'<ellipse cx="{x0}" cy="138" rx="354" ry="95" opacity=".12"/>'
  f'<path d="M115 148q77-59 167-73m358 113q79-8 133-53" stroke="{p}" opacity=".32" stroke-dasharray="2 6"/></g>')
 accents=[]
 for j,(xx,yy) in enumerate([(191,59),(735,76),(119,177),(779,197),(356,54),(548,222)]):
  xx+=rng.randint(-36,36);yy+=rng.randint(-18,18);sz=rng.randint(3,9)
  accents.append(f'<path d="M{xx-sz} {yy}h{sz*2}m{-sz} {-sz}v{sz*2}" stroke="{p}" stroke-width="1.3" opacity="{.35+j*.07:.2f}"/>')
 foreground=[]
 for j,(name,x,y,s,r) in enumerate([
  (icons[1],cx0,vy+14,1.29,-tilt-7),
  (icons[2],cx1,vy+12,1.35,tilt+4),
  (icons[0],x0,vy-9,2.37,tilt*.28),
 ]):
  raw=motif(name,palette)
  foreground.append(f'<ellipse cx="{x}" cy="{y+86*s/2.4:.1f}" rx="{44*s:.1f}" ry="{6.5*s:.1f}" fill="{dark}" opacity=".7"/>')
  foreground.append(f'<g transform="translate({x} {y}) rotate({r:.1f}) scale({s}) translate(-50 -50)">{raw}</g>')
 return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 280" width="900" height="280">'
  f'<defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="{d}"/><stop offset="1" stop-color="{n}"/></linearGradient>'
  f'<radialGradient id="h"><stop stop-color="{p}" stop-opacity=".31"/><stop offset=".58" stop-color="{b}" stop-opacity=".17"/><stop offset="1" stop-color="{b}" stop-opacity="0"/></radialGradient>'
  f'<pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" fill="none" stroke="{p}" opacity=".07"/></pattern></defs>'
  f'<rect width="900" height="280" fill="url(#g)"/><rect width="900" height="280" fill="url(#grid)"/>'
  f'<ellipse cx="{x0}" cy="{vy}" rx="388" ry="177" fill="url(#h)"/>{skyline}{metal}' + ''.join(grain+accents+foreground) +
  '<rect x=".5" y=".5" width="899" height="279" fill="none" stroke="#fff" opacity=".13"/></svg>\n')

node = r'''
const fs=require("fs"),vm=require("vm");
const ctx={};vm.createContext(ctx);
for(const file of ["data-pair0.js","data-paketler.js"])vm.runInContext(fs.readFileSync(file,"utf8"),ctx);
const script=`JSON.stringify(PACKS.map(p => ({id:p.id,entries:p.raw.trim().split("\\n").map(line=>{
  const input=line+"\\u0000"+(line.includes("|")?"":p.opts);let n=0x811c9dc5;
  for(let i=0;i<input.length;i++)n=Math.imul(n^input.charCodeAt(i),0x01000193);
  return {line,key:(n>>>0).toString(16).padStart(8,"0")};
})})))`;
process.stdout.write(vm.runInContext(script,ctx));
'''
def run():
 packs=json.loads(subprocess.check_output(['node','-e',node],cwd=ROOT,text=True))
 manifest={};processed=[]
 art=ROOT/'images'/'paketler';art.mkdir(parents=True,exist_ok=True)
 map_src=json.loads(SOURCE.read_text())
 assert set(map_src)=={p['id'] for p in packs}
 for p in packs:
  pid=p['id'];manifest[pid]={};entries=p['entries'];prompts=map_src[pid]
  assert set(prompts)=={entry['key'] for entry in entries}, f'{pid}: curate changed prompts before rebuilding'
  for i,entry in enumerate(entries):
   key=entry['key'];assert re.fullmatch(r'[a-f0-9]{8}', key) and key not in manifest[pid]
   title,parts=prompts[key]
   assert title==entry['line'].split('|')[0], f'Wrong illustration: {pid}/{title}'
   processed.append((pid,i,key,title,parts))
   if (pid,title) in PRE_PHOTO: continue
   name=f'{pid}-{key}';manifest[pid][key]=name
   (art/f'{name}.svg').write_text(scene(pid,i,parts.split(),key))
 target=ROOT/'data-paketler.js'
 source=target.read_text()
 if START in source: source=source.split(START,1)[0].rstrip()+'\n'
 names='\n'.join('  '+json.dumps(k)+': '+json.dumps(v,ensure_ascii=False,separators=(',',':'))+',' for k,v in manifest.items())
 target.write_text(source+'\n'+START+'\nconst PACK_QUESTION_ART = {\n'+names+'\n};\n'+END+'\n')
 assets=sum(len(v) for v in manifest.values())
 assert assets==222
 print(f'{len(processed)} authored questions; {assets} bespoke illustrations; {len(PRE_PHOTO)} retain exact option photos.')
if __name__=='__main__':run()
