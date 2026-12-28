/* Küfür süzgeci. Ad, not ve kişinin yazdığı sorularda kullanılır. Aynı işlev tools/tani-sunucu/worker.js içinde de durur (sunucu son sözü söyler);
   liste değişince ikisi birlikte değişmeli. Sözcük sözcük bakar: "klasik", "sıkıldım", "götür", "piknik" gibi masum sözcüklere takılmaz. */
/*SUZGEC*/
function kabaMi(metin) {
  const KOK = /^(am(k|q|ina|ını|ına|cık|cik|cığ|cig|ınako\S*|inako\S*|salak)\S*|a(q|mq)|sik|sik(tir|tiğ|tig|tim|tik|er|ey|eyim|im|imde|imi|ik|iş|ec|me)\S*|ya(rr|r)a[kğ]\S*|dalyara\S*|göt(ü|üm|ün|üne|ünü|üme|ümü|e|ten|lü|veren\S*|le[kğ]\S*|oş\S*)?|or[ou]s[pb]u\S*|piç(ler|lik|i|in|e|sin|siniz)?|kahpe\S*|pezeven[kg]\S*|ibne\S*|puşt\S*|gavat\S*|kaltak\S*|sürtük\S*|yavşa[kğ]\S*|fahişe\S*|taşş?a[kğ]\S*|şerefsiz\S*|gotveren\S*|orosp\S*|fuck\S*|bitch\S*|porno\S*)$/;
  const MASUM = /^(taşak|sikke\S*|yarak(ı|lı)?ş\S*|yarat\S*)$/;
  let s = String(metin || "").replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().normalize("NFC").replace(/[\u200b-\u200f]/g, "");
  s = s.replace(/[^\s]+/g, w => /[a-zçğıöşü]/.test(w) && /[0-9@$!]/.test(w) ? w.replace(/[@4]/g, "a").replace(/3/g, "e").replace(/0/g, "o").replace(/[1!](?=.)/g, "i").replace(/[$5]/g, "s") : w);
  s = s.replace(/([a-zçğıöşü])[.\-_*'’]+(?=[a-zçğıöşü](?:[.\-_*'’]|\b|$))/g, "$1"); // a.q, s-i-k
  s = s.replace(/(?:^|\s)((?:[a-zçğıöşü]\s+){2,}[a-zçğıöşü])(?=\s|$)/g, (m, g) => " " + g.replace(/\s+/g, "")); // s i k t i r
  return (s.match(/[a-zçğıöşü]+/g) || []).some(w => { const t = w.replace(/(.)\1{2,}/g, "$1"), k = w.replace(/(.)\1+/g, "$1"); return !MASUM.test(w) && (KOK.test(w) || KOK.test(t) || KOK.test(k)); });
}
/*SUZGEC-SON*/
