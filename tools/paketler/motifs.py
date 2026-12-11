"""Original geometric ink-and-paper pieces. The stage assembles them into scenes."""
from math import sin,cos,pi
def P(d,f='a',s=None,w=2.2):return f'<path d="{d}" fill="{C[f]}"'+(f' stroke="{C[s]}" stroke-width="{w}"' if s else '')+'/>'
def R(x,y,w,h,r=6,f='a'):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{C[f]}"/>'
def E(x,y,rx,ry,f='a'):return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{C[f]}"/>'
def L(d,s='i',w=2.5):return f'<path d="{d}" fill="none" stroke="{C[s]}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def A(g,t):return f'<g transform="{t}">{g}</g>'
def S(x,y,r,f='p'):return P(f'M{x} {y-r}q2 {r-2} {r} {r}q{-r+2} 2 {-r} {r}q-2 {-r+2} {-r} {-r}q{r-2} -2 {r} {-r}Z',f)
def motif(k,col):
 global C
 C=dict(zip('abcpiwdn',col)); a,b,c,p,i,w,d,n=[C[x] for x in 'abcpiwdn']
 circ=lambda x,y,r,f='p':E(x,y,r,r,f)
 star=lambda x,y,r,f='p':P('M'+'L'.join(f'{x+cos(j*pi/5-pi/2)*r*(.44 if j%2 else 1):.1f} {y+sin(j*pi/5-pi/2)*r*(.44 if j%2 else 1):.1f}' for j in range(10))+'Z',f)
 def person(x,y,sz,f='a',hair='i'):
  return A(P('M-20 20q0-23 20-22t20 22z',f)+E(0,-6,9,10,'w')+P('M-9 -7q-2-14 10-11q9 1 8 11q-7-5-11-5q-3 4-7 5',hair),f'translate({x} {y}) scale({sz})')
 def book(f='a',open=False):
  if open:return P('M17 25q15-8 33 2q18-10 33-2v45q-13-4-33 4q-20-8-33-4z','w','i')+L('M50 29v44M23 36q13-4 22 2M23 43q13-4 22 2M55 38q12-8 22-3M55 45q12-8 22-3','b')
  return A(R(22,16,57,68,5,'i')+R(22,14,53,62,5,f)+R(26,72,47,8,2,'w')+R(28,21,4,44,2,'p')+R(37,34,27,5,2,'w')+R(37,43,20,3,1,'p'),'rotate(-12 50 49)')
 def liquid(f='b'):return P('M27 31h46l-6 46H33z','w','i')+P('M30 46q15-9 27-4q7 3 13 0l-5 32H35z',f)+L('M38 51v15','w')
 def cup(f='a',steam=True):return E(49,79,34,6,'i')+E(49,75,32,4,'p')+P('M25 40h43v18q-1 19-22 19T25 58z',f,'i')+E(46.5,40,21,5,'w')+E(46.5,41,17,3,'i')+L('M69 44q18-4 15 8q-2 9-16 10','p',4)+ (L('M38 31q-7-7 1-13M52 31q-7-7 1-13','w') if steam else '')
 def device(f='a',phone=False):
  if phone:return R(28,10,44,80,8,'i')+R(32,16,36,67,5,f)+R(43,13,14,2,1,'w')+R(45,85,10,1,1,'w')+R(37,34,25,10,3,'w')+R(43,53,20,9,3,'c')
  return R(12,17,76,51,7,'i')+R(17,21,66,42,4,f)+P('M46 66h8v12h14v6H32v-6h14z','w')+P('M43 31l17 10l-17 11z','p')
 def lens(f='a'):return R(12,35,76,42,7,'i')+R(21,29,26,11,4,f)+R(15,39,70,18,3,f)+circ(53,55,18,'w')+circ(53,55,14,'b')+circ(53,55,9,'i')+E(49,52,4,3,'w')+R(69,42,10,6,2,'w')
 def clock(f='a'):return circ(50,50,30,'i')+circ(50,50,26,f)+circ(50,50,22,'w')+L('M50 35v15l12 6')+circ(50,50,3,'c')
 def box(f='a'):return R(16,35,68,46,6,'i')+R(20,39,60,38,3,f)+R(20,45,60,4,2,'w')+R(38,64,24,7,3,'p')
 def landscape(f='a'):return circ(68,26,13,'p')+P('M6 75l29-46l18 23l10-15l31 38z',f,'i')+P('M29 39l6-10l15 20l-10-5l-5 5z','w')+P('M6 76q26-13 49-3q23 10 39-3v11H6z','b')
 def leaf(x,y,angle,f='a',sc=1):return A(P('M0 17q-28-19 2-36q28 16-2 36z',f,'i',1.6)+L('M2-12L0 14','w',1.2),f'translate({x} {y}) rotate({angle}) scale({sc})')
 def blossom(x=50,y=46,f='c',sc=1):
  return A(''.join(E(10*cos(j*2*pi/6),10*sin(j*2*pi/6),9,9,f) for j in range(6))+circ(0,0,6,'p'),f'translate({x} {y}) scale({sc})')
 def fruit(f='c'):
  return P('M50 32q-20-15-28 4q-7 20 14 43q6 5 14-1q9 6 14 1q20-23 14-43q-8-19-28-4z',f,'i')+L('M50 36q1-13-4-20')+leaf(59,22,60,'a',.45)+L('M29 43q0-9 6-9','w')
 def food(f='c'):return E(50,61,36,20,'i')+E(50,58,33,18,'w')+E(50,58,26,12,'b')+P('M30 56q4-17 17-12q21-7 27 10q-5 12-21 13q-18 1-23-11z',f)+L('M41 47l8 4m5-2l8 6m-22 4l10 2','p')
 def cat(dog=False):
  if dog:return E(50,52,24,24,'p')+P('M30 35Q13 23 16 49q2 18 13 14zm40 0q17-12 14 14q-2 18-13 14z','i')+E(49,62,15,10,'w')+E(50,58,5,3,'i')+circ(40,48,2,'i')+circ(60,48,2,'i')+L('M47 64q3 3 6 0','i')
  return P('M24 57l2-35l17 11q7-3 14 0l17-11l2 35q0 19-26 20T24 57Z','p','i')+P('M28 31l10 8l-10 4zm44 0l-10 8l10 4z','c')+circ(41,51,2,'i')+circ(59,51,2,'i')+P('M46 57h8l-4 5z','c')+L('M40 60l-17-4m17 9l-16 3m36-8l17-4m-17 9l16 3','i',1.5)
 def car(f='a',shape='car'):
  truck=shape in ('bus','camper','train')
  return P('M11 63v-16l8-17h48l15 19l8 4v12H11z' if not truck else 'M11 34q1-8 7-8h62q7 0 7 9v30H11z',f,'i')+(P('M28 35h37l12 14H21z','w','i',1.7) if not truck else ''.join(R(x,34,16,12,2,'w') for x in [19,42,65]))+circ(28,66,9,'i')+circ(72,66,9,'i')+circ(28,66,3,'w')+circ(72,66,3,'w')+R(81,53,7,5,2,'p')
 def plane():return P('M49 11q5 0 6 10l4 21l29 20v8l-29-8l-3 12l10 8v4l-16-4l-16 4v-4l10-8l-3-12l-29 8v-8l29-20l4-21q1-10 4-10z','w','i')
 def gift(f='a'):return R(20,39,60,40,3,f)+R(15,30,70,15,4,'i')+R(44,30,12,49,2,'p')+L('M49 31q-27-23-28-14q-3 10 28 14q27-23 28-14q3 10-28 14','c',4)
 def house(f='a'):return P('M21 47l29-24l28 24v32H21z',f,'i')+P('M14 48l36-31l36 31l-8 6l-28-24l-28 24z','c','i')+R(43,58,13,21,2,'i')+R(60,54,11,12,1,'w')
 def people(n=3):
  if n==2:return person(31,51,1,'a')+person(67,53,1.1,'c','d')
  return person(27,53,.78,'b')+person(72,55,.82,'c','d')+person(48,48,1.1,'a')
 if k in {'swatch','rainbow'}:return ''.join(A(R(46,22,15,52,5,f)+R(50,29,6,8,1,'w')+circ(53,65,2,'p'),f'rotate({-44+j*24} 53 66)') for j,f in enumerate('bcap'))
 if k in {'cat','dog','animal'}:return cat(k=='dog')
 if k in {'family','group','datepair','picturedfamily','faces','audience','child'}:
  z=people(2 if k in ('datepair','faces') else 3) if k!='child' else person(50,46,1.35,'a')
  return R(14,22,72,54,7,'i')+R(18,26,64,46,5,'b')+z if k=='picturedfamily' else z
 if k in {'apple','fruit','strawberry','berry','tomato','lemon','melon','nuts','mushroom','aubergine','broccoli','chili','honey'}:
  if k=='melon':return P('M18 33h66a33 33 0 01-66 0z','a','i')+P('M23 35h56a28 28 0 01-56 0z','c')+''.join(E(x,y,1.5,2.3,'i') for x,y in [(34,40),(47,47),(62,39),(56,53),(45,57)])
  if k in ('chili','aubergine'):return A(P('M56 25q20 1 21 19q1 29-52 35q-9-1-8-8q21-4 20-22q4-19 19-24z','c' if k=='chili' else 'b','i')+leaf(67,24,65,'a',.58)+L('M53 36q-8 7-9 15','w'),'rotate(-13 48 52)')
  if k=='broccoli':return P('M38 72l10-25h7l8 25z','a','i')+''.join(circ(x,y,r,'b') for x,y,r in [(35,43,13),(63,44,14),(51,31,15),(47,44,14),(57,49,12)])+L('M46 67l6-14l7 14','w',1)
  if k=='mushroom':return P('M45 49h11l4 19q-10 9-20 0z','w','i')+P('M20 51q3-25 31-25q27 0 30 25q-30 12-61 0z','c','i')+circ(37,43,4,'p')+circ(60,37,5,'p')
  if k in ('strawberry','berry'):return P('M51 75q-26-15-27-36q-1-14 26-9q24-6 26 6q2 18-25 39z','c','i')+P('M50 37l-21-13l19 4l4-10l5 11l15-5z','a')+''.join(E(x,y,1.4,2.2,'p') for x,y in [(33,40),(47,47),(61,39),(56,54),(45,59)])
  if k=='lemon':return A(P('M14 50q9-2 15-11q18-23 40-8q8 5 17 11q-2 10-11 12q-19 24-42 10q-8-5-19-14z','p','i'),'rotate(-20 50 50)')+leaf(62,22,23,'a',.43)
  if k=='nuts':return E(33,47,17,9,'p')+E(63,56,19,9,'c')+L('M23 47l19 1m11 7l20 2','i',2)
  if k=='honey':return R(26,33,46,44,8,'i')+R(28,38,42,35,6,'p')+R(25,30,48,10,3,'c')+A(R(61,46,29,4,2,'i')+E(64,48,8,5,'p'),'rotate(-35 70 50)')
  return fruit('c')+ (leaf(48,29,70,'a',.51)+leaf(54,30,-65,'a',.5) if k=='tomato' else '')
 if k in {'plate','pasta','kebab','fish','pizza','salad','egg','breakfast','soup','simit','bread','pie','rolling','burger','sandwich','wrap','pan','whisk','grill','cart','popcorn','cake','ice','chocolate','cheese','candy','sugar','holidaytable','picnic','tissue','bowl','spoon'}:
  if k in {'pizza','plate','pasta','salad','egg','breakfast','soup','pie','bowl','holidaytable','picnic'}:
   if k=='pizza':return circ(50,53,31,'p')+circ(50,53,27,'c')+''.join(circ(x,y,4,'i') for x,y in [(42,40),(60,47),(53,61),(35,56),(64,65)])+L('M50 23v58M27 38l45 29M26 68l48-31','w',1.4)
   if k=='pasta':return food('p')+''.join(L(f'M{28+j*3} {51+j%3*6}q14-12 19 0q9 10 26-1','c',1.6) for j in range(7))
   if k=='egg':return P('M50 18q16 0 23 25q17 25-5 32q-35 15-49-8q-10-16 6-22q12-7 14-18q2-9 11-9z','w','i')+circ(50,51,12,'p')+E(46,47,4,3,'w')
   if k in ('holidaytable','picnic','breakfast'):
    return R(12,49,76,28,4,'p')+R(17,73,5,11,1,'i')+R(77,73,5,11,1,'i')+A(food('c'),'translate(15 22) scale(.72)')+A(cup('b',False),'translate(3 8) scale(.54)')+A(cup('a',False),'translate(46 9) scale(.58)')
   if k=='soup' or k=='bowl':return P('M17 53h66q-4 27-33 27T17 53z','a','i')+E(50,52,33,8,'w')+E(50,52,27,5,'p')+L('M41 41q-8-9-1-16m15 16q-7-9-1-16','w')
   if k=='salad':return food('a')+''.join(leaf(37+j*7,48+j%2*8,j*59,'a' if j%2 else 'b',.38) for j in range(5))+circ(43,54,3,'c')+circ(59,52,3,'c')
   return food('c')
  if k in ('fish','kebab'):
   if k=='fish':return P('M20 52q25-40 52-12l15-10v40l-15-12q-25 28-52-6z','b','i')+circ(31,50,3,'i')+L('M43 45q12 4 0 14m12-17q12 7 1 18','w')
   return A(''.join(E(50,29+j*13,15+2*(j%2),9,'c') for j in range(4))+L('M50 16v70','p',2),'rotate(50 50 50)')
  if k in ('cake','ice','chocolate','cheese','candy','sugar'):
   if k=='ice':return P('M30 49h40L50 83z','p','i')+L('M42 61l16 9m-14 7l11-12','i',1.3)+circ(50,37,18,'c')+E(43,33,7,3,'w')
   if k=='cake':return R(22,43,57,32,4,'c')+R(22,57,57,5,2,'p')+E(50,44,29,7,'w')+R(48,23,5,20,2,'p')+P('M49 26q-10-5 2-17q10 13-2 17z','c')
   if k=='candy':return P('M34 50l-20-12v24l20-12h32l20-12v24L66 50z','a','i')+circ(50,50,16,'c')+L('M40 39q19 7 13 24','w')
   if k=='cheese':return P('M18 65v-15l39-22l25 22v15z','p','i')+P('M18 50h64v15H18z','c')+circ(42,56,3,'i')+circ(63,59,3,'i')+circ(62,46,4,'c')
   return A(R(26,26,47,51,5,'i')+''.join(R(31+j%2*18,31+j//2*14,15,10,2,'c' if k=='chocolate' else 'w') for j in range(6)),'rotate(-17 50 50)')
  if k in ('bread','rolling','simit'):return (circ(50,51,25,'c')+circ(50,51,11,'d')+''.join(E(50+cos(j/20*2*pi)*18,51+sin(j/20*2*pi)*18,1.2,2.4,'p') for j in range(20)) if k=='simit' else P('M20 58q-1-27 29-27t31 27v12H20z','p','i')+L('M32 42l8 10m6-14l8 10m6-9l8 10','w',4))
  if k in ('burger','sandwich','wrap'):return P('M19 49q4-22 31-25q26 3 31 25z','p','i')+P('M19 53l9 5l9-5l10 4l13-4l10 4l11-4v8H19z','a')+R(20,61,60,14,6,'c')+L('M29 37l3 1m8-5l3 1m10 0l3 1m10 4l3 1','w',2)
  if k=='cart':return L('M12 28h12l10 40h40l10-33H28','i',6)+P('M28 36h54l-7 25H35z','a')+L('M42 37l5 23m10-23v23m12-23l-3 23','w',2)+circ(42,76,5,'p')+circ(70,76,5,'p')
  if k in ('pan','grill','whisk'):return L('M66 57l24-15','p',7)+E(46,55,28,15,'i')+E(46,53,23,10,'b')+L('M32 43q-6-10 0-13m12 11q-6-10 0-13','w')+E(46,53,10,6,'c')
  if k=='popcorn':return P('M28 40h44L63 80H37z','p','i')+P('M39 42h6l3 36h-6zm16 0h6l-3 36h-6z','c')+''.join(circ(x,y,r,'w') for x,y,r in [(31,37,6),(44,35,8),(53,30,9),(65,36,9)])
  if k=='spoon':return A(L('M50 46v43','i',6)+E(50,32,11,16,'p'),'rotate(25 50 50)')
  if k=='tissue':return R(16,49,68,26,5,'a')+P('M35 50l1-17l16 8l12-9l-3 18z','w','i')
 if k in {'cup','mug','tea','teaglass','coffee','water','coffeepot','kettle','cable','battery','phone','battery','screen','tv','laptop','subtitle','remote'}:
  if k in ('phone','laptop','screen','tv','subtitle','remote'):
   if k=='remote':return A(R(36,14,28,72,7,'i')+circ(50,29,5,'c')+''.join(R(42+x*10,41+y*10,6,5,2,'w') for x in range(2) for y in range(3)),'rotate(35 50 49)')
   return device('b',k=='phone')+(R(29,52,44,6,2,'w') if k=='subtitle' else '')
  if k=='battery':return R(17,31,63,38,5,'i')+R(21,35,55,30,3,'w')+R(80,43,7,14,2,'i')+R(25,40,25,20,3,'a')+P('M57 40l-8 13h6l-3 9l11-13h-7z','c')
  if k=='cable':return L('M24 65q18 22 33-7l15-22','w',8)+R(66,23,14,20,4,'a')
  if k in ('teaglass','water'):
   if k=='water':return liquid('b')
   return E(50,76,26,5,'i')+E(50,72,26,5,'w')+P('M31 34h38q-2 17-7 21q-5 14 0 17H38q5-3 0-17q-5-4-7-21z','p','i')+P('M35 43h30q-2 8-6 11q-5 12-3 15H44q2-3-3-15q-4-3-6-11z','c')+E(50,34,19,4,'w')+L('M44 61l2 6','w',1.5)
  if k in ('coffeepot','kettle'):return P('M22 58q8 16 28 16h12q12 0 14-15l-7-23H40l-5 11l-20-14z','b','i')+L('M71 45q17-10 16 5q-2 10-12 9','w',5)+R(44,29,24,8,4,'p')
  return cup('b' if k in ('tea','mug') else 'c')
 if k in {'book','storybook','schoolbook','album','checklist','reportcard','passport','pen','pencil','letter','ticket','tickets','calendar','brush','brushes','scissors','ruler'}:
  if k in ('book','storybook','schoolbook','album','passport'):return book('b' if k in ('album','passport') else 'a',k in ('storybook','schoolbook'))
  if k in ('calendar','checklist','reportcard'):
   return R(20,20,60,60,6,'i')+R(24,24,52,52,3,'w')+R(24,24,52,16,3,'b')+R(34,16,6,15,2,'p')+R(60,16,6,15,2,'p')+ ''.join(circ(35+j%3*14,50+j//3*12,2+int(j==4),'a' if j!=4 else 'c') for j in range(6))
  if k=='letter':return R(15,29,70,46,6,'w')+L('M16 32l34 26l34-26M16 72l22-20m46 20L62 52','b')
  if k in ('ticket','tickets'):return A(P('M17 33h66v10q-10 6 0 13v10H17V56q10-7 0-13z','c','i')+L('M65 37v23m-4-19v15','w',1.6)+star(42,50,8,'p'),'rotate(-16 50 50)')
  if k in ('brush','brushes'):return A(P('M42 65q-9 3-10 14q13 4 18-8z','c','i')+L('M47 65l28-38','p',7)+L('M47 65l9-12','i',5),'rotate(-13 54 50)')+E(25,47,12,6,'a')
  if k=='scissors':return L('M27 64l43-34m-8 22l-39-22','i',4)+circ(26,65,10,'p')+circ(69,55,10,'p')
  return A(R(45,19,10,55,4,'p')+P('M45 72h10l-5 15z','w')+R(45,21,10,8,2,'c'),'rotate(32 50 50)')
 if k in {'planet','globe','compass','map','plaza','city','coast','bridge','mosque','pyramid','eiffel','museum','castle','arch','banner'}:
  if k in ('globe','planet'):return circ(50,49,31,'i')+circ(50,49,28,'b')+P('M33 24q5 5 14 6l-1 12l-15 4l3 7l10-2l6 8l-6 16l-19-13q-13-23 8-38zm30 10l13 6v15l-14-4l-7-13z','a')+L('M26 61q34 10 49-14','w',1.2)
  if k in ('map','compass'):
   return circ(50,50,29,'i')+circ(50,50,24,'w')+P('M59 31l-5 23l-16 10l7-23z','c','i') if k=='compass' else P('M14 29l24-8l24 8l24-8v51l-24 8l-24-8l-24 8z','w','i')+L('M38 22v48m24-40v48','b')+L('M24 57l12-12l16 10l14-12l10 5','c',3)
  if k=='bridge':return P('M13 66h74v8H13z','w')+L('M29 70V29m42 41V29','c',6)+L('M12 58q7-4 17-22Q50 74 71 36q10 18 17 22','p',3)+L('M24 58v9m14-20v21m12-12v12m12-21v21m14-10v9','w',2)
  if k=='pyramid':return P('M12 76l35-52l40 52z','p','i')+P('M47 24l-4 52h44z','c')+L('M31 47h34M22 62h56','w',1.3)
  if k=='eiffel':return L('M50 13v6M31 77q15-25 19-57q4 32 19 57M39 54h22M32 76h36M42 45l14 9m-12 8l15 8','w',4)
  if k in ('castle','mosque','museum','arch'):
   return R(20,47,60,29,3,'p')+P('M25 46q7-21 25-21q18 1 25 21z','b')+R(45,50,10,26,4,'i')+R(23,49,7,23,1,'c')+R(70,49,7,23,1,'c') if k=='mosque' else P('M14 39l36-18l36 18z','p','i')+R(17,40,66,5,1,'w')+''.join(R(x,46,8,29,2,'a') for x in [24,39,53,68])+R(16,75,68,6,2,'w')
  return (landscape() if k=='coast' else ''.join(R(x,72-h,14,h,1,f) for x,h,f in [(14,24,'a'),(31,48,'b'),(48,34,'c'),(65,52,'a'),(81,25,'p')])+L('M12 73h81','w',2))
 if k in {'car','bus','camper','train','toycar','plane','bicycle','flippers','seat','suitcase','briefcase','bag','bags','hanger','shirt','shoe','shoes','slippers','sock','wallet','coin','piggy','jar'}:
  if k in ('car','bus','camper','train','toycar'):return car('a',k)
  if k=='plane':return plane()
  if k=='bicycle':return L('M28 65l18-29l15 29H28l24-26h16l9 26M57 31l9-1l2 9','p',4)+E(28,65,14,14,'i')+E(76,65,14,14,'i')+E(28,65,12,12,'b')+E(76,65,12,12,'b')
  if k in ('suitcase','briefcase','bag','bags'):return box('a')+L('M40 35v-6q0-8 10-8t10 8v6','p',5)+L('M31 40v26m36-26v26','i',1.5)
  if k in ('shoe','shoes','slippers','flippers','sock'):
   return A(P('M24 63q10-5 15-32l13 3l1 17q11 9 22 9q8 5 5 13H21z','a','i')+P('M21 68q24 3 59-1v7H21z','w')+L('M39 43l9 1m-11 7l10 1','p'),'rotate(-14 50 50)')
  if k in ('hanger','shirt'):return (L('M15 68l35-26l35 26H15zm35-26v-7q13-6 5-12q-7-3-10 4','p',4) if k=='hanger' else P('M16 41l19-16l10 6h10l10-6l19 16l-12 12l-7-6v29H35V47l-7 6z','a','i')+L('M43 31q7 8 14 0','w'))
  if k in ('wallet','coin','piggy','jar'):
   if k=='coin':return circ(50,50,26,'i')+circ(50,49,22,'p')+circ(50,49,16,'c')+star(50,49,10,'w')
   if k=='piggy':return E(49,53,27,19,'c')+E(74,55,12,10,'p')+P('M57 38l6-13l7 15z','c')+R(33,67,7,9,2,'c')+R(56,67,7,9,2,'c')+circ(63,49,2,'i')+L('M43 41l10-1M22 49q-10-9-10-2','i')
   return box('c')+R(57,48,25,15,4,'p')+circ(64,55,2,'i')
  return R(30,30,28,45,7,'a')+L('M57 48q22 0 22 26H47','i',6)+L('M80 75L86 84','p',4)
 if k in {'peak','mountain','beach','island','wave','path','cloud','rain','snow','sun','moon','stars','star','spark','lightning','aurora','eclipse','snowman','umbrella','fireworks','nightdoor'}:
  if k in ('mountain','peak','path'):return landscape()+(L('M50 79q20-4 11-9q-7-6 7-10','w',2) if k=='path' else '')
  if k in ('beach','island','wave','coast'):return circ(72,32,12,'p')+P('M9 66q14-14 29-6q14 11 26 0q14-12 27-6v20H9z','b')+L('M8 64q16-13 32-4t24 1t27-6','w')+(P('M12 75q29-13 58 0z','p')+L('M29 69q-2-15 4-26','i',3)+leaf(29,42,50,'a',.55)+leaf(37,40,-64,'a',.55) if k!='wave' else '')
  if k=='sun':return circ(50,51,17,'p')+''.join(L(f'M{50+cos(j*pi/4)*23:.1f} {51+sin(j*pi/4)*23:.1f}l{cos(j*pi/4)*8:.1f} {sin(j*pi/4)*8:.1f}','w',2.7) for j in range(8))
  if k in ('moon','eclipse'):return P('M62 26q-17 8-14 22q6 16 24 16q-12 18-31 8q-20-9-14-30q6-18 35-16z','p','i')+S(72,31,7)+S(81,49,4,'w')
  if k in ('star','stars','spark'):return star(50,45,23,'p')+S(22,63,8,'a')+S(78,59,7,'w')
  if k in ('lightning','fireworks'):return (P('M55 19l-23 35h19l-5 26l24-40H53z','p','i') if k=='lightning' else ''.join(L(f'M50 50l{cos(j*pi/6)*26:.1f} {sin(j*pi/6)*26:.1f}','p' if j%2 else 'c',3) for j in range(12))+S(50,50,11,'w'))
  if k=='snowman':return circ(50,60,18,'w')+circ(50,38,12,'w')+R(39,25,23,5,2,'i')+R(44,17,13,12,2,'i')+P('M52 38l13 4l-13 1z','c')+L('M38 53l-16-10m19 8l20 7','p',3)
  if k=='snow':return ''.join(L(f'M50 50l{cos(j*pi/3)*30:.1f} {sin(j*pi/3)*30:.1f}','w',3) for j in range(6))+S(50,50,14,'b')
  if k=='aurora':return landscape('b')+L('M15 39q19-10 33-14q20-5 37-6M16 31q30-13 63-19','a',5)+S(72,41,5)
  if k=='umbrella':return P('M17 48q10-31 33-31t33 31q-10-9-21 0q-12-9-24 0q-7-8-21 0z','c','i')+L('M50 47v27q0 13 11 5','w',3)
  return E(44,46,25,12,'w')+circ(48,40,14,'w')+E(62,46,18,10,'w')+(L('M30 62l-4 8m18-8l-4 8m18-8l-4 8m18-8l-4 8','b',3) if k=='rain' else '')
 if k in {'clock','alarm','hourglass','candle','candles','lamp','window','door','bed','seat','desk','desks','sofa','pillow','blanket','mirror','broom','house','garden','swing','bookshelf','fridge','switch','brokenvase'}:
  if k in ('clock','alarm'):return clock()+ (L('M36 26l-8-7m36 7l8-7m-34 50l-7 10m32-10l7 10','p',5) if k=='alarm' else '')
  if k=='hourglass':return R(24,20,52,8,3,'p')+R(24,72,52,8,3,'p')+P('M33 28h34q0 10-14 22q14 11 14 22H33q0-11 14-22q-14-12-14-22z','w','i')+P('M38 69q12-16 24 0zm4-28h16l-8 10z','c')
  if k in ('candle','candles','lamp'):return (R(43,45,14,37,3,'w')+P('M50 48q-12-7 1-22q12 12-1 22z','p') if k!='lamp' else P('M33 23h34l12 30H21z','p','i')+L('M50 53v23m-19 1h38','w',4))
  if k=='window':return R(20,18,60,64,5,'i')+R(24,22,52,56,3,'b')+A(landscape('a'),'translate(21 17) scale(.58 .65)')+L('M50 23v52M26 52h48','w',3)
  if k=='mirror':return E(50,46,21,33,'a')+E(50,46,16,28,'b')+L('M41 42l13-12m-10 23l13-12M46 79h8','w',3)
  if k=='door' or k=='nightdoor':return R(24,20,51,61,3,'i')+R(29,24,41,57,2,'a')+P('M32 26l28 5v46l-28 4z','c')+circ(52,53,2,'p')
  if k in ('bed','sofa','pillow','blanket','desk','desks'):
   if k=='pillow':return A(R(23,31,54,39,11,'w')+R(28,37,44,27,9,'b')+L('M37 44q8-6 22-2','w',1.5),'rotate(-14 50 50)')
   if k=='blanket':return A(R(26,25,48,51,6,'a')+L('M32 39h36m-36 14h36m-24-23v40m13-40v40','w',2),'rotate(-13 50 50)')
   if k in ('desk','desks'):return R(18,41,63,11,3,'p')+R(25,53,5,24,2,'i')+R(68,53,5,24,2,'i')+A(book('a',True),'translate(26 -2) scale(.56)')
   if k=='sofa':return R(18,33,64,29,11,'a')+R(14,49,72,24,6,'c')+R(18,49,10,20,6,'p')+R(72,49,10,20,6,'p')+L('M33 51h34m-18 0v13m-27 9v5m54-5v5','i',3)
   return R(15,42,7,34,3,'i')+R(18,52,67,17,4,'a')+R(22,46,24,11,4,'w')+R(40,49,43,17,6,'b')+R(78,63,6,14,3,'i')
  if k in ('house','garden','swing'):
   if k=='garden':return P('M11 60q35-3 78 0l-13 19H22z','c')+L('M29 61V38m20 23V32m18 31V39','w')+leaf(24,41,-36,'a',.48)+leaf(35,35,55,'a',.5)+blossom(49,30,'p',.6)+leaf(68,39,21,'a',.66)
   if k=='swing':return L('M22 77l17-48h22l17 48M45 31v30m10-30v30','p',4)+R(40,60,20,6,3,'c')
   return house()
  if k=='bookshelf' or k=='fridge':return R(24,18,52,63,3,'i')+R(29,22,42,55,3,'b')+(L('M31 46h38m-34 0V27m8 19V25m12 21V30m10 16V27m-27 46V53m15 20V54m10 19V52','p',3) if k=='bookshelf' else L('M30 44h40m-8-15v8m0 15v9','w',3))
  if k=='broom':return A(L('M49 18v40','w',6)+P('M40 53h18l10 24H30z','p','i')+L('M44 58l-3 16m12-16l4 16','c',2),'rotate(26 51 51)')
  if k=='switch':return R(30,23,40,55,7,'w')+R(38,34,24,34,5,'i')+R(42,38,16,15,3,'p')
  return P('M36 29h28q-15 17 2 25q15 22-16 25q-30-4-20-28l13-6z','c','i')+L('M43 45l6 8l-5 7l7 13','w',2)
 if k in {'butterfly','bird','snake','spider','bear','elephant','whale','paw','fishbowl','ear','tree','pine','palm','plant','cactus','flower','bouquet','leaf','watering'}:
  if k=='butterfly':return P('M50 49q-16-29-28-18q-5 11 15 21q-20 5-13 15q10 8 26-11q16 19 26 11q7-10-13-15q20-10 15-21q-12-11-28 18z','c','i')+L('M45 39l5 12l5-12m-5 14v13','p',2.5)+circ(31,42,4,'p')+circ(69,42,4,'p')
  if k=='bird':return P('M15 55q26 4 36-18q17-24 29 2q8 26-21 36q-27 7-44-20z','b','i')+P('M76 42l16 4l-14 7z','p')+P('M42 53q20-11 25-7q-5 19-25 7z','w')+circ(70,40,2,'i')
  if k=='snake':return L('M21 65q27 22 40-2q5-9-15-10q-22 0-12-14q13-16 38 0','a',10)+E(72,39,11,7,'b')+circ(75,36,2,'p')+L('M83 39l9-2m-4 0l3-4','c',1.5)
  if k=='spider':return L('M50 5v23','w',1)+L('M42 45l-13-11l-12 7m25 10l-18-1l-8 9m26-1l-17 8l-2 8m35-29l13-11l12 7M58 51l18-1l8 9m-26-1l17 8l2 8','p',2.7)+E(50,58,12,13,'i')+E(50,44,8,8,'i')+circ(47,42,1.6,'w')+circ(53,42,1.6,'w')
  if k=='bear':return circ(29,32,10,'b')+circ(71,32,10,'b')+E(50,49,25,23,'p')+E(50,62,11,8,'w')+circ(40,46,2,'i')+circ(60,46,2,'i')+E(50,58,4,3,'i')
  if k=='elephant':return E(42,47,25,17,'b')+E(64,45,16,19,'a')+L('M74 43q15 11 5 29','b',9)+R(28,56,8,15,2,'b')+R(48,56,8,15,2,'b')+circ(74,41,2,'i')+P('M75 49l12 3l-11 5z','w')
  if k=='whale':return P('M16 43q22 32 53 4l16-11l-3 12l10 4l-23 8q-39 31-53-17z','b','i')+circ(31,55,2,'i')+L('M38 44q4-15 12-11m-10 11q-5-11-12-8','w',2)
  if k=='paw':return E(50,58,16,13,'w')+''.join(E(x,y,4.4,6.2,'p') for x,y in [(32,50),(41,38),(59,38),(68,50)])
  if k=='fishbowl':return E(50,52,30,24,'w')+E(50,54,26,20,'b')+P('M31 55q16-17 28-6l10-5v20l-10-6q-14 13-28-3z','p','i')+E(50,31,18,3,'i')+circ(37,54,2,'i')
  if k=='ear':return P('M36 61q-15-24 0-36q16-12 31 2q12 17-3 33q-5 4-6 12q-2 10-12 9q-10-4-10-20z','p','i')+L('M38 41q12-17 21-5q6 8-7 19q-5 4-4 14','c',3)
  if k=='pine':return R(47,69,6,13,1,'i')+P('M50 16L29 51h12L24 71h52L59 51h12z','a','i')
  if k=='tree' or k=='palm':return L('M50 77q3-23-2-39m2 22l16-18M49 58L30 45','i',5)+''.join(leaf(x,y,ang,'a' if j%2 else 'b',sc) for j,(x,y,ang,sc) in enumerate([(33,38,-51,.68),(47,31,-7,.69),(64,34,48,.76),(57,50,62,.54),(28,50,-82,.54)]))
  if k=='leaf':return leaf(50,50,42,'a',1.45)
  if k in ('plant','cactus','watering'):
   if k=='watering':return R(32,41,38,31,7,'b')+P('M35 54L19 42l-6 7l21 18z','a')+L('M69 45q25-6 20 8q-2 9-18 9','p',4)
   if k=='cactus':return L('M49 59V29q2-9 7 0v14M48 44q-13 0-13-12m22 13q13 1 13-10','a',8)+P('M30 54h40l-6 23H36z','c','i')
   return P('M29 55h42l-7 23H36z','c','i')+L('M50 55V24','w')+leaf(35,41,-54,'b',.67)+leaf(60,39,47,'a',.7)+leaf(52,27,20,'p',.48)
  if k=='bouquet':return L('M50 76l-14-40m14 40l13-36m-13 36V30','w',3)+blossom(35,36,'c',.87)+blossom(50,28,'p',.82)+blossom(65,40,'a',.76)+P('M35 60l29 0l-14 19z','b','i')
  return L('M50 49v32','a',4)+leaf(60,69,49,'a',.53)+blossom(50,42,'c',1.3)
 if k in {'guitar','keyboard','cymbal','cassette','vinyl','headphones','radio','microphone','loudspeaker','music','cable','ball','dumbbell','racket','medal','trophy','controller','dice','cards','boardgame','chess','puzzle','blocks','brick','toycar','remote','stethoscope'}:
  if k=='guitar':return A(E(50,68,16,19,'c')+E(50,55,12,13,'c')+R(47,19,6,45,2,'w')+circ(50,61,5,'i')+R(44,14,12,10,3,'p')+L('M50 25v54','i',1.3),'rotate(35 50 50)')
  if k=='headphones':return L('M27 56V45q0-24 23-24t23 24v11','p',7)+R(21,51,15,22,6,'a')+R(64,51,15,22,6,'a')+R(31,54,6,15,2,'i')+R(63,54,6,15,2,'i')
  if k=='keyboard':return R(14,34,72,35,4,'i')+R(18,38,64,26,2,'w')+''.join(L(f'M{23+j*9} 40v21','b',1.4) for j in range(7))+''.join(R(24+j*9,37,5,15,1,'i') for j in [0,1,3,4,5])
  if k in ('microphone','loudspeaker','stethoscope'):return A(R(39,19,22,35,10,'a')+L('M41 28h17m-17 6h17m-17 6h17','w',1.6)+R(46,50,8,26,3,'i')+L('M50 74q1 14 14 8','p',2),'rotate(28 50 50)')
  if k in ('vinyl','cymbal'):return circ(50,50,30,'i')+circ(50,50,25,'b')+circ(50,50,23,'i')+circ(50,50,12,'c')+circ(50,50,3,'w')+L('M35 38a20 20 0 0119-6M61 65a17 17 0 01-14 3','w',1.3)
  if k=='radio' or k=='cassette':return box('b')+L('M30 35l36-15','w',2)+R(33,44,35,11,3,'p')+circ(67,65,6,'i')+L('M26 63h25m-25 5h25','w',1.5)
  if k=='dumbbell':return A(L('M24 52h53','w',6)+R(21,35,11,34,4,'b')+R(69,35,11,34,4,'b')+R(30,29,9,46,4,'a')+R(61,29,9,46,4,'a'),'rotate(-26 50 50)')
  if k=='racket':return A(E(51,35,17,20,'b')+L('M51 53v30','p',5)+L('M41 30h20m-20 7h20m-17 7h14m-13-19v25m8-25v25','w',1.2),'rotate(28 50 50)')
  if k=='ball':return circ(50,50,25,'w')+P('M50 40l10 8l-4 11H44l-4-11zM38 27l2 7l-11 7l-4-4zm37 10l-4 5l-10-8l2-7zm-3 27l-11-3l-3 12l6 1zm-43 0l11-3l3 12l-6 1z','i')+L('M49 40l-9-8m20 16l11-6M56 59l7 8m-19-8l-7 8m3-19l-10-6','i',1.4)
  if k in ('medal','trophy'):return P('M32 25h36l-3 18q-3 13-15 16q-12-3-15-16z','p','i')+L('M34 31H22q1 17 17 17m27-17h12q-1 17-17 17m-11 11v12m-14 1h28','w',3)+star(50,41,7,'c')
  if k=='controller':return P('M33 36h34q13-3 21 23q4 22-13 14L65 63H35L25 73q-17 8-13-14q8-26 21-23z','b','i')+L('M34 45v14m-7-7h14','w',3)+circ(65,51,4,'p')+circ(74,56,4,'c')
  if k in ('boardgame','chess'):return A(R(12,24,76,52,5,'i')+''.join(R(17+(j%6)*11,29+(j//6)*10,11,10,0,'p' if (j%6+j//6)%2 else 'b') for j in range(24))+P('M48 61h10l-2-7l-2-5q7-12-1-13q-8 1-1 13l-2 5z','i')+circ(34,43,5,'c'),'rotate(-13 50 50)')
  if k in ('dice','cards'):
   if k=='cards':return A(R(28,26,34,47,4,'w')+P('M44 42l8 9l-8 9l-8-9z','c'),'rotate(-20 45 50)')+A(R(47,24,33,47,4,'b')+star(64,48,9,'p'),'rotate(17 63 50)')
   return A(R(24,28,51,46,7,'w')+''.join(circ(x,y,3,'i') for x,y in [(34,38),(34,64),(64,38),(64,64),(49,51)]),'rotate(-20 50 50)')
  if k=='music':return L('M40 62V34l25-7v29','p',4)+E(35,64,9,5,'c')+E(60,59,9,5,'a')
  return R(22,53,26,24,4,'c')+R(49,43,27,35,4,'a')+P('M25 49l14-17l15 17z','p')+L('M26 59h16m13-10h15','w',1.7)
 if k in {'camera','picture','art','animation','film','clap','cinema','mask','lights','stage','tissue','photo','heart','hands','dancing','speech','lock','key','keys','magnifier','gift','perfume','scent','yarn','hammer','apron','beaker','ladder','cap','cape','torch','tent','fire','campfire','parachute','ruler','rope','kite','balloon','balloons','hats','flag','rings','magnet','scissors','snow','fork','stethoscope','banner','banner','apron','ear','snowcap'}:
  if k=='camera':return lens()
  if k in ('picture','art'):return R(13,19,74,62,4,'w')+A(landscape(),'translate(19 17) scale(.70 .67)')
  if k=='animation':return A(R(18,26,51,58,4,'b')+R(22,30,43,48,4,'a')+P('M35 62l10-22l13 22z','p'),'rotate(-17 50 50)')+A(R(39,23,44,55,4,'i')+R(42,27,37,45,2,'w')+circ(58,47,11,'c')+L('M55 66h15','b'),'rotate(13 65 49)')
  if k=='clap' or k=='film':return A(R(16,40,68,43,5,'i')+R(20,46,60,33,3,'b')+R(16,33,68,13,3,'w')+P('M22 33h12l-7 13H17zm22 0h12l-8 13H36zm22 0h12l-8 13H58z','i')+L('M31 57h39m-39 8h21','w',2),'rotate(-12 50 50)')
  if k=='cinema' or k=='stage' or k=='lights':return R(13,16,74,60,4,'i')+R(18,21,64,47,2,'w')+P('M18 21h15q-2 31-15 46zm64 0H67q2 31 15 46z','c')+''.join(R(20+j*14,66,11,10,3,'a') for j in range(5))
  if k=='mask':return P('M18 29l45-8q6 39-12 44q-21 9-33-36z','p','i')+P('M48 45l36 1q-4 32-22 30q-13-1-14-31z','b','i')+E(34,36,5,2,'i')+E(51,32,5,2,'i')+L('M34 46q9 9 17-4m8 26q7-6 13 0','i',2)
  if k=='heart':return P('M50 75q-35-23-30-42q5-16 20-10q6 2 10 9q4-7 10-9q15-6 20 10q5 19-30 42z','c','i')+L('M27 41q0-10 9-10','w',2)
  if k in ('hands','dancing'):return P('M14 58l20-22l15 2l10 17l-14 6L29 75z','p','i')+P('M85 58L64 36l-15 3l-10 14l11 8l18 12z','a','i')+L('M44 60l9 6m-5-12l13 9','i',2)
  if k=='speech':return P('M16 40q0-16 21-16h17q21 0 21 16t-21 16H30l-10 8v-14z','w','i')+P('M48 55q0-11 15-11h7q16 0 16 11t-12 12v10l-10-8q-16 0-16-14z','b','i')+circ(36,39,2,'a')+circ(46,39,2,'a')+circ(56,39,2,'a')
  if k in ('lock','key','keys'):
   return L('M37 47V35q0-14 13-14t13 14v12','w',7)+R(31,43,38,32,6,'p')+circ(50,55,4,'i')+R(48,55,4,9,1,'i') if k=='lock' else A(circ(38,33,12,'p')+circ(38,33,5,'i')+R(35,42,7,35,3,'p')+R(39,62,10,5,2,'p'),'rotate(-42 50 50)')
  if k=='magnifier':return circ(43,40,21,'i')+circ(43,40,16,'b')+L('M32 37q2-8 11-8','w',2.4)+L('M60 58l21 21','p',8)
  if k=='gift':return gift()
  if k=='perfume':return R(30,38,40,43,10,'b')+R(34,44,32,31,8,'c')+R(42,30,16,10,3,'w')+R(39,21,22,9,3,'p')+R(40,51,20,14,4,'w')
  if k=='yarn' or k=='rope':return E(50,48,25,22,'c')+L('M30 44q21-15 43-2m-46 12q19-17 49-4m-40 16q9-13 37-12m-6 8q7 17 19 8','p',2.4)
  if k=='hammer':return A(R(46,29,8,52,3,'p')+P('M24 28h50v17H29l-8 7V33z','b','i'),'rotate(21 50 50)')
  if k=='apron':return P('M39 30h22l3 11l11 7l7 34H18l7-34l12-7z','b','i')+L('M41 30V18m18 12V18M16 61l11-5m57 5l-11-5','p',2.7)+R(40,59,20,13,3,'w')
  if k=='beaker':return P('M40 19h20v24l16 28q5 10-8 10H32q-13 0-8-10l16-28z','w','i')+P('M32 62h36l8 11H24z','a')+circ(52,60,3,'p')+circ(41,53,3,'c')
  if k=='ladder':return A(L('M39 18v64m22-64v64M39 27h22m-22 12h22m-22 12h22m-22 12h22m-22 12h22','p',4),'rotate(15 50 50)')
  if k=='cap' or k=='cape' or k=='hats':return (P('M20 70q18-20 18-46h24q3 26 18 46q-20-8-30 9q-10-17-30-9z','c','i')+star(51,49,10,'p') if k=='cape' else P('M20 41l30-15l30 15l-30 16z','i')+P('M36 50h28v10q-12 9-28 0z','a')+L('M51 42l18 10v12','p',2))
  if k in ('fire','campfire','torch'):return (L('M30 77l40-14m-40 0l40 14','p',5) if k=='campfire' else '')+P('M50 71q-23 1-23-18q0-12 15-22q-2 15 6 16q16-16 8-32q21 15 19 35q-2 20-25 21z','c','i')+P('M51 66q-10-2-10-10l10-11q16 15 0 21z','p')
  if k=='tent':return P('M17 71l30-42l33 42H17z','c','i')+P('M51 31l31 40h8L61 29z','a')+P('M39 71l10-24l9 24z','i')+L('M17 74h70','w',2)
  if k in ('parachute','balloon','balloons','kite'):
   if k=='kite':return P('M38 34l22-14l17 18L54 64z','c','i')+P('M60 20L54 64l-16-30z','p')+L('M54 64q-1 9-12 12q-10 3-9 11','w',2)
   if k=='parachute':return P('M19 43q1-19 31-21q30 2 31 21q-11-6-19 0q-12-7-24 0q-9-6-19 0z','a','i')+L('M19 43l31 29l31-29m-43 0l12 29l12-29','w',1.7)+person(50,77,.34,'c')
   if k=='balloons':return ''.join(E(x,y,12,15,f)+L(f'M{x} {y+14}q-7 15 {50-x} {76-y-14}','w',1.1) for x,y,f in [(36,43,'a'),(50,32,'p'),(65,42,'c')])
   return E(50,40,21,19,'c')+E(50,39,11,18,'p')+L('M36 50l9 14m19-14l-9 14','w',2)+R(43,64,14,10,3,'a')
  if k=='flag' or k=='banner':return L('M34 22v58','w',4)+P('M35 24q24-9 39 0v26q-22-9-39 0z','c','i')
  if k=='rings':return L('M45 39a16 16 0 11-1 0m15 12a16 16 0 11-1 0','p',4)+S(44,38,7,'w')
  if k=='magnet':return A(L('M30 40v13q0 17 20 17t20-17V40','c',12)+L('M30 36v12m40-12v12','w',9),'rotate(-25 50 50)')
 raise ValueError(k)
