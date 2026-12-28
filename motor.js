const trNum = n => n.toLocaleString('tr-TR',{maximumFractionDigits:2});
const kentDeger = (i,n) => i===7 ? (n?'Denize kıyısı var':'İç kesimde') : trNum(n)+SEHIR_SORU[i][3];
function hazirla(t){
 const city=t.id==='sehir',qs=[],results={},axes=[];
 if(city){
  SEHIR_SORU.forEach(([label,q,nums],axis)=>{
   axes.push(label);
   const o=nums.map(n=>[kentDeger(axis,n),n]);
   if(axis===7)o.push(['Fark etmez',null]);
   qs.push({axis,q,o});
  });
  YASAM_OLCUT.forEach(([label,q,limits,choices],j)=>{
   axes.push(label);
   qs.push({axis:8+j,q,o:j===4?[[choices[1],1],['Fark etmez',null]]:[...choices.map((s,i)=>[s,i]),['Fark etmez',null]]});
  });
 }else{
  const groups=GRUP[t.id].trim().split('\n').map(line=>line.split('|'));
  for(let j=1;j<=6;j+=5)groups.forEach((a,axis)=>{
   axes[axis]=a[0];
   qs.push({axis,q:a[j],o:a.slice(j+1,j+5).map((x,v)=>[x,v])});
  });
  TUR[t.id].split('\n').forEach((line,axis)=>{
   const [q,...opts]=line.split('|');
   qs.push({axis,q,o:opts.map((x,v)=>[x,v])});
  });
 }
 qs.push({q:'Hangi ölçütün puandaki ağırlığını iki katına çıkaralım?',axis:-1,o:[...axes.map((x,i)=>[x,i]),['Hepsi eşit',-1]]});
 const profiles=city?Object.entries(ILLER).map(([n,v])=>[n,v.slice(0,8).concat(yasamDeger(n).map((v,j)=>bant(j,v))),'']):
 PROFIL[t.id].trim().split('\n').map(line=>{
  const [,n,v,info]=line.match(/^(.+?) ([0-3]{6})(.*)$/);
  return [n,[...v].map(Number),info.trim()];
 });
 profiles.forEach(([n,v,info],i)=>{
  const key=Object.keys(t.results).find(k=>t.results[k].t===n);
  results[key||'p'+i]={t:n,em:t.results[key]?.em||t.em,v,info};
 });
 return {...t,city,axes,results,qs};
}
function uzak(i,x,y){
 if(i===12)return Math.abs(x-y);
 if(i>=8)return Math.abs(x-y)/4;
 if(i===0)return Math.abs(Math.log(x/y))/Math.log(16000000/80000);
 return Math.abs(x-y)/[1,22,15.5,14,13,13.1,15.4,1][i];
}
function sirala(t,answers){
 const a=t.qs.map((q,i)=>q.o[answers[i]][1]),fav=a.pop();
 const order=Object.entries(t.results).map(([key,r])=>{
  let sum=0,w=0;
  const reasons=[];
  r.v.forEach((y,i)=>{
   const x=t.city?a[i]:(a[i]+a[i+6]+a[i+12])/3;
   if(x==null)return;
   const weight=(fav===i?2:1)*(t.city?[3,1.5,1.5,1,1,.5,.5,2,1,1,1,1,1,1][i]:1);
   const d=t.city?uzak(i,x,y):Math.abs(x-y)/3;
   sum+=d*weight;w+=weight;
   const q=t.qs[i],target=i===12?(y?'Hat var':'Hat yok'):i>=8?trNum(yasamDeger(r.t)[i-8])+YASAM_OLCUT[i-8][4]:t.city?kentDeger(i,y):q.o[y][0];
   const choice=i===12?'Hat olsun':i>=8?q.o[x][0]:t.city?kentDeger(i,x):[...new Set([q.o[a[i]][0],t.qs[i+6].o[a[i+6]][0],t.qs[i+12].o[a[i+12]][0]])].join(' / ');
   reasons.push({d,i,weight,choice,target});
  });
  reasons.sort((a,b)=>a.d-b.d||b.weight-a.weight);
  return {key,r,score:Math.round((1-sum/w)*10000)/100,reasons};
 });
 return order.sort((a,b)=>b.score-a.score||a.r.t.localeCompare(b.r.t,'tr'));
}
