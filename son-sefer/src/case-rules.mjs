export const NEW_CASE=()=>({seen:[],closed:false,reports:0});
export const OBJECTS={
  receipt:{title:'Gişe fişi',body:'Gişe nüshasında 27 yazıyor. Teslim alan imza kısmı boş.'},
  ticket:{title:'Yırtık bagaj bileti',body:'Bankın altındaki 27 numaralı biletin köşesi çapraz yırtık. Arka yüzde beyaz bir martı damgası var.'},
  decoy:{title:'Benzer çanta',body:'Sapında mavi ip var. Ama toka yuvarlak; üzerinde beyaz martı yok.'},
  ledger:{title:'Emanet defteri',body:'27 ve 72 numaralı iki siyah çanta da mavi ipli. Görevli birini martı, diğerini halka işaretiyle kaydetmiş.'},
  bag:{title:'Güvertedeki çanta',body:'Sapta mavi dikiş, tokada beyaz martı. Numara etiketi koparılmış.'},
  sailor:{title:'İskele görevlisi',body:'Çantayı bir kadın bıraktı. Biniş köprüsünün iskele tarafındaki ahşap bankın orada bekliyor. Elindeki biletin yarısına bak; numarası görünmeyebilir.'},
  witness:{title:'Topuzlu yolcu',body:'Kadının verdiği parçada çapraz yırtık ve martı var. Güvertedeki çantayı işaret ediyor.'},
  stranger:{title:'Biletli yolcu',body:'Güvertedeki çantayı kendi çantası sanıyor. Gösterdiği bilette 72 yazıyor.'}
};
export function record(s,id){
  if(!Object.hasOwn(OBJECTS,id)||s.closed||s.seen.includes(id)) return s;
  return {...s,seen:[...s.seen,id]};
}
const needed=['receipt','ticket','ledger','bag','witness'];
export const isWitnessHandoff=s=>s.seen.includes('bag');
export function verdict(s,id){
  if(s.closed) return {state:s,result:'already'};
  const n={...s,reports:s.reports+1};
  if(id!=='witness') return {state:n,result:'wrong'};
  if(needed.some(k=>!s.seen.includes(k))) return {state:n,result:'missing'};
  return {state:{...n,closed:true},result:'solved'};
}
export function objective(s){
  if(s.closed) return ['TESLİM TAMAMLANDI','27 numaralı çanta sahibine ulaştı.'];
  const steps=[['receipt','01 · GİŞE','Gişedeki bagaj fişini incele.'],['ticket','02 · KAYIP BİLET','Gişenin berisindeki bankın çevresine bak.'],['ledger','03 · BEKLEME SALONU','Salondaki emanet defterinden iki kaydı karşılaştır.'],['bag','04 · BAGAJ','Güvertedeki çantanın tokasını kontrol et.'],['witness','05 · KALABALIK','Köprüden iskeleye dön. Karşıdaki ahşap bankın yanında biletin diğer yarısını ara.']];
  const step=steps.find(([id])=>!s.seen.includes(id));
  return step?step.slice(1):['06 · TESLİM','Ahşap bankın yanındaki yolcunun biletiyle çantayı karşılaştır ve teslim et.'];
}
